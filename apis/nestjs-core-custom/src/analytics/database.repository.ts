import { Inject, Injectable } from '@nestjs/common';
import { DISMISSIBLE_LOGGER, IDismissibleLogger } from '@dismissible/nestjs-logger';

export interface AnalyticsEvent {
  eventType: string;
  itemId: string;
  userId: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

@Injectable()
export class DatabaseRepository {
  constructor(@Inject(DISMISSIBLE_LOGGER) private readonly logger: IDismissibleLogger) {}

  async save(event: AnalyticsEvent): Promise<void> {
    // In a real implementation, this would save to a database
    this.logger.log(`[ANALYTICS] Saved event: ${JSON.stringify(event, null, 2)}`);
  }

  async saveMany(events: AnalyticsEvent[]): Promise<void> {
    for (const event of events) {
      await this.save(event);
    }
  }
}
