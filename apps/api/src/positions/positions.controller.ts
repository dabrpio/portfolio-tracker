import { Controller, Get, Query, UseGuards } from '@nestjs/common';

import { AuthGuard, type AuthenticatedRequest } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { PositionsService } from './positions.service.js';
import type { PortfolioSummary } from '@portfolio-tracker/shared';

@Controller('positions')
@UseGuards(AuthGuard)
export class PositionsController {
  constructor(private readonly positionsService: PositionsService) {}

  @Get()
  getPositions(
    @CurrentUser() user: AuthenticatedRequest['user'],
    @Query('accountId') accountId?: string,
  ): Promise<PortfolioSummary> {
    return this.positionsService.getPortfolioSummary(user.uid, accountId);
  }
}
