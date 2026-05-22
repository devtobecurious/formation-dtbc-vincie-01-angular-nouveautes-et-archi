import { inject, Injectable } from '@angular/core';
import { GetOneJourneyFromApi } from '../infras/get-one-journey-from-api';

@Injectable()
export class GetOneJourney {
  private readonly getOneJourneyFromApi = inject(GetOneJourneyFromApi);
  private readonly getInfra$ = this.getOneJourneyFromApi.get();

  get() {
    return this.getInfra$;
  }
}
