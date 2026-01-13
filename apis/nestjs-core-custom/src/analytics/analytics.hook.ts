import { Injectable } from '@nestjs/common';
import { IRequestContext } from '@dismissible/nestjs-request';
import { IDismissibleLifecycleHook } from '@dismissible/nestjs-hooks';
import { DismissibleItemDto } from '@dismissible/nestjs-item';
import { DatabaseRepository } from './database.repository';

@Injectable()
export class AnalyticsHook implements IDismissibleLifecycleHook {
  readonly priority = 100; // Run after other hooks

  constructor(private readonly databaseRepository: DatabaseRepository) {}

  async onAfterCreate(
    itemId: string,
    item: DismissibleItemDto,
    userId: string,
    context?: IRequestContext,
  ): Promise<void> {
    await this.databaseRepository.save({
      eventType: 'ITEM_CREATED',
      itemId,
      userId,
      timestamp: new Date().toISOString(),
      metadata: {
        createdAt: item.createdAt,
        requestId: context?.requestId,
      },
    });
  }

  async onAfterDismiss(
    itemId: string,
    item: DismissibleItemDto,
    userId: string,
    context?: IRequestContext,
  ): Promise<void> {
    await this.databaseRepository.save({
      eventType: 'ITEM_DISMISSED',
      itemId,
      userId,
      timestamp: new Date().toISOString(),
      metadata: {
        dismissedAt: item.dismissedAt,
        createdAt: item.createdAt,
        timeToAction: this.calculateTimeToAction(item),
        requestId: context?.requestId,
      },
    });
  }

  async onAfterRestore(
    itemId: string,
    item: DismissibleItemDto,
    userId: string,
    context?: IRequestContext,
  ): Promise<void> {
    await this.databaseRepository.save({
      eventType: 'ITEM_RESTORED',
      itemId,
      userId,
      timestamp: new Date().toISOString(),
      metadata: {
        requestId: context?.requestId,
      },
    });
  }

  async onAfterGet(
    itemId: string,
    item: DismissibleItemDto,
    userId: string,
    context?: IRequestContext,
  ): Promise<void> {
    await this.databaseRepository.save({
      eventType: 'ITEM_RETRIEVED',
      itemId,
      userId,
      timestamp: new Date().toISOString(),
      metadata: {
        isDismissed: !!item.dismissedAt,
        requestId: context?.requestId,
      },
    });
  }

  private calculateTimeToAction(item: DismissibleItemDto): number | null {
    if (!item.dismissedAt || !item.createdAt) return null;
    return new Date(item.dismissedAt).getTime() - new Date(item.createdAt).getTime();
  }
}
