import { Component, computed, inject, isDevMode } from '@angular/core';
import { fakeService, GetListStepsOneJourneyFromApi } from '../../../services/infras/get-list-steps-one-journey-from-api';
import { GetOneJourney } from '../../../services/business/get-one-journey';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-display-steps-from-journey',
  imports: [],
  templateUrl: './display-steps-from-journey.html',
  styleUrl: './display-steps-from-journey.css',
  providers: [
    GetOneJourney,
    { provide: GetListStepsOneJourneyFromApi, useFactory: () => isDevMode() ? fakeService : new GetListStepsOneJourneyFromApi() },// transient et scope à la fois
  ]
})
export class DisplayStepsFromJourney {
  private readonly getOneJourney = inject(GetOneJourney);
  private readonly steps$ = this.getOneJourney.getSteps();
  protected readonly steps = toSignal(this.steps$);

  protected readonly firstSteps = computed(() => this.steps()?.slice(0, 2) ?? []);


}
