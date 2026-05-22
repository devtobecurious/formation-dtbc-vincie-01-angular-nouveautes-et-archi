import { computed, inject, Injectable, Signal } from '@angular/core';
import { GetOneJourneyFromApi } from '../infras/get-one-journey-from-api';
import { GetListStepsOneJourneyFromApi } from '../infras/get-list-steps-one-journey-from-api';
import { filter, Observable, switchMap } from 'rxjs';
import { Steps, Village } from '../../models/step';
import { IdJourneyStore } from '../store/id-journey.store';
import { toSignal } from '@angular/core/rxjs-interop';

@Injectable()
export class GetOneJourney {
  private readonly idStore = inject(IdJourneyStore);
  private readonly getOneJourneyFromApi = inject(GetOneJourneyFromApi);
  private readonly getListStepsOneJourneyFromApi = inject(GetListStepsOneJourneyFromApi);
  private readonly getInfra$ = this.getOneJourneyFromApi.get();

  private readonly steps$ = this.idStore.asObservable.pipe(
    filter( id => !!id ),
    switchMap( id => this.getListStepsOneJourneyFromApi.getAll(id!) )
  )

  private readonly steps = toSignal<Steps>(this.steps$);

  get() {
    return this.getInfra$;
  }

  getStepsAsSignal(): Signal<Steps | undefined> {
    return this.steps;
  }

  getVillages(): Signal<Village[]> {
    return computed(() => {
      const steps = this.steps();

      return [...new Set(steps?.map(step => step.village) ?? [])]
    });
  }

  // getSteps(journeyId: number): Observable<Steps> {
  //   return this.getListStepsOneJourneyFromApi.getAll(journeyId);
  // }

  getSteps(): Observable<Steps> {
    return this.steps$
    //return this.getListStepsOneJourneyFromApi.getAll(journeyId);
  }
}
