import { applyEach, min, required, schema, validate } from "@angular/forms/signals";

export interface NeighborHood {
  id: number;
  name: string;
}

export const hoodSchema = schema<NeighborHood>(context => {
  required(context.name);
})

export interface Village {
  id: number;
  name: string;
  nbPerson: number;
  hoods: NeighborHood[]
}

export const villageSchema = schema<Village>(context => {
  required(context.name, { message: 'Fais attention'});
  min(context.nbPerson, 25);
  applyEach(context.hoods, hoodSchema);
});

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
