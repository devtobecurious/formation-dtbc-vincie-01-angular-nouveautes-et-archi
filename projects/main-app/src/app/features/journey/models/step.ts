export interface Village {
  id: number;
  name: string;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  order: number;

  village: Village;

  journeyId: number;
}

export type CreateStep = Omit<Step, 'id'>;

export type UpdateStep = Partial<CreateStep> & Pick<Step, 'id'>;



export type Steps = Step[];
