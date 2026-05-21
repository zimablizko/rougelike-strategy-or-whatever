import type { RandomEventPresentation } from './random-events.models';
import type { CompletedResearchSummary } from './research-manager.models';
import type { ResourceType } from './resource.models';

export type TurnData = {
  turnNumber: number;
  focus: {
    current: number;
    max: number;
  };
};

export interface EndTurnIncomePulse {
  tileX: number;
  tileY: number;
  resourceType?: ResourceType;
  amount?: number;
  label?: string;
  colorHex?: string;
}

export interface MonthlyReport {
  month: string;
  year: number;
  upkeepPaid: boolean;
  foodPaid: number;
  goldPaid: number;
  newArrivals: number;
  deaths: number;
}

export interface EndTurnResult {
  passiveIncome: Partial<Record<ResourceType, number>>;
  passiveIncomePulses: EndTurnIncomePulse[];
  actionPulses: EndTurnIncomePulse[];
  completedResearch?: CompletedResearchSummary;
  pendingRandomEvent?: RandomEventPresentation;
  upkeepPaid: boolean;
  monthlyReport?: MonthlyReport;
}

export interface UpkeepBreakdown {
  rulerCount: number;
  nobleCount: number;
  peasantCount: number;
  rulerFood: number;
  nobleFood: number;
  nobleGold: number;
  peasantFood: number;
  totalFood: number;
  totalGold: number;
  totalFoodAvailable: number;
  totalPopulation: number;
  /** @deprecated use totalFood */
  baseGold: number;
  /** @deprecated use totalFood */
  populationFood: number;
}
