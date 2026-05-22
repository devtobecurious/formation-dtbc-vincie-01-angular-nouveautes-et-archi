import { Component, inject } from '@angular/core';
import { GetOneJourney } from '../../services/business/get-one-journey';
import { ResumeOneJourney } from '../resume-one-journey/resume-one-journey';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-display-one-journey',
  imports: [ResumeOneJourney, AsyncPipe],
  templateUrl: './display-one-journey.html',
  styleUrl: './display-one-journey.css',
  providers: [GetOneJourney],// transient et scope à la fois
})
export class DisplayOneJourney {
  private readonly getOneJourney = inject(GetOneJourney);
  protected readonly journey$ = this.getOneJourney.get();
}
