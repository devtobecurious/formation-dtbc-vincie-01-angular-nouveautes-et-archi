import { Array } from "../../../chore/types/custom-types";

export interface VillagesStatistic {
  totalVillages: number;
  month: number;
  year: number;
}

export type VillagesStatistics = VillagesStatistic[] //Array<VillagesStatistic>;
