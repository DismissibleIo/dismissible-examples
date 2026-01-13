import { Controller, Get, Post, Delete, Inject } from '@nestjs/common';
import {
  DISMISSIBLE_RESPONSE_SERVICE,
  DISMISSIBLE_SERVICE,
  DISMISSIBLE_ITEM_MAPPER,
  IDismissibleItemMapper,
  ItemId,
  IResponseService,
  UserId,
  GetOrCreateResponseDto,
  IDismissibleService,
  DISMISSIBLE_DEFAULT_ROUTE,
} from '@dismissible/nestjs-core';
import { RequestContext, IRequestContext } from '@dismissible/nestjs-request';

/**
 * A custom controller for the Dismissible API.
 */
@Controller(DISMISSIBLE_DEFAULT_ROUTE)
export class DismissibleController {
  constructor(
    @Inject(DISMISSIBLE_SERVICE)
    private dismissibleService: IDismissibleService,
    @Inject(DISMISSIBLE_RESPONSE_SERVICE)
    private responseService: IResponseService,
    @Inject(DISMISSIBLE_ITEM_MAPPER)
    private readonly mapper: IDismissibleItemMapper,
  ) {}

  @Get()
  async getOrCreate(
    @UserId() userId: string,
    @ItemId() itemId: string,
    @RequestContext() context: IRequestContext,
  ): Promise<GetOrCreateResponseDto> {
    const response = await this.dismissibleService.getOrCreate(itemId, userId, context);
    return this.responseService.success(this.mapper.toResponseDto(response.item));
  }

  @Post()
  async restore(
    @UserId() userId: string,
    @ItemId() itemId: string,
    @RequestContext() context: IRequestContext,
  ) {
    const response = await this.dismissibleService.restore(itemId, userId, context);
    return this.responseService.success(this.mapper.toResponseDto(response.item));
  }

  @Delete()
  async dismiss(
    @UserId() userId: string,
    @ItemId() itemId: string,
    @RequestContext() context: IRequestContext,
  ) {
    const response = await this.dismissibleService.dismiss(itemId, userId, context);
    return this.responseService.success(this.mapper.toResponseDto(response.item));
  }
}
