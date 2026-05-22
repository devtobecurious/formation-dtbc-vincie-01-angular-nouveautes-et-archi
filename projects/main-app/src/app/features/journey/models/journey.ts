export interface Journey {
  id: number;
  name: string;
  description: string | string[];
}

// const journeyBis = {
//   id: 1,
//   name: 'My Journey',
//   description: 'This is my journey',
// } satisfies Journey;

// function read(jr: Journey) {
//   console.log(jr.name);
// }
// read(journeyBis);


export type CreateJourney = Omit<Journey, 'id'>;
export type UpdateJourney = Partial<CreateJourney> & Pick<Journey, 'id'>;

const journeyBis: UpdateJourney = {
  id: 1,
};

const journey: CreateJourney = {
  name: 'My Journey',
  description: 'This is my journey',
};

export const createJourney = (params: Partial<Journey>): Journey => ({
  id: params.id ?? 0,
  name: params.name ?? '',
  description: params.description ?? '',
});

export const emptyJourney = createJourney({});
