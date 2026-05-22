export interface Step {
  id: string;
  title: string;
  description: string;
  order: number;

  journeyId: number;
}



export type Steps = Step[];
