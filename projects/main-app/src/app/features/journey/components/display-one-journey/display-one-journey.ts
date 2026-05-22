import { Component, computed, inject, isDevMode, Signal } from '@angular/core';
import { GetOneJourney } from '../../services/business/get-one-journey';
import { ResumeOneJourney } from '../resume-one-journey/resume-one-journey';
import { AsyncPipe } from '@angular/common';
import { fakeService, GetListStepsOneJourneyFromApi } from '../../services/infras/get-list-steps-one-journey-from-api';
import { toSignal } from '@angular/core/rxjs-interop';
import { Village } from '../../models/step';
import { DisplayVillages } from '../../villages/components/display-villages/display-villages';

@Component({
  selector: 'app-display-one-journey',
  imports: [ResumeOneJourney, AsyncPipe, DisplayVillages],
  templateUrl: './display-one-journey.html',
  styleUrl: './display-one-journey.css',
  providers: [
    GetOneJourney
  ]
})
export class DisplayOneJourney {
  private readonly getOneJourney = inject(GetOneJourney);
  protected readonly journey$ = this.getOneJourney.get();


  private readonly steps = this.getOneJourney.getSteps();
  protected readonly villages = this.getOneJourney.getVillages();
  // private readonly villages = computed(() => {
  //   const steps = this.steps();

  //   return [...new Set(steps?.map(step => step.village) ?? [])]
  // });

  // getVillages(): Signal<Village[]> {
  //   return this.villages;
  // }



}
