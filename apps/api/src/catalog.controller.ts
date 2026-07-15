import { Controller, Get, Param } from '@nestjs/common';
import type { BusinessArea } from '@incentive/plan-model';

const catalog = {
  RESTAURANT: {
    objectives: [
      'INCREASE_REVENUE_PER_CHECK',
      'INCREASE_REVENUE_PER_GUEST',
      'REWARD_INDIVIDUAL_PERFORMANCE',
      'CREATE_TEAM_INCENTIVE',
    ],
    kpis: ['REVENUE_PER_CHECK', 'REVENUE_PER_GUEST'],
  },
  FRONT_DESK: {
    objectives: [
      'REWARD_INCREMENTAL_REVENUE',
      'REWARD_PRODUCTS_OR_UPGRADES',
      'PAY_TIERED_COMMISSION',
      'ADD_PERFORMANCE_BONUS',
    ],
    kpis: ['INCREMENTAL_REVENUE', 'PRODUCT_REVENUE', 'CONFIGURED_KPI'],
  },
} as const;

@Controller('catalog')
export class CatalogController {
  @Get(':businessArea')
  getCatalog(@Param('businessArea') businessArea: BusinessArea) {
    return catalog[businessArea] ?? { objectives: [], kpis: [] };
  }
}
