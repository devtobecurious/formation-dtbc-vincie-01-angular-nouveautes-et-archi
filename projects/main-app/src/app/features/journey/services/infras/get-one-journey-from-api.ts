import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, switchMap } from 'rxjs';
import { IdJourneyStore } from '../store/id-journey.store';
import { Journey } from '../../models/journey';

@Injectable({
  providedIn: null,
})
export class GetOneJourneyFromApi {
  private readonly http = inject(HttpClient);
  private readonly store = inject(IdJourneyStore);

  private readonly getJourney$ = this.store.asObservable.pipe(
    switchMap((id) => this.http.get<Journey>(`/api/journey/${id}`))
  );

  get(): Observable<Journey>  {
    //return this.http.get(`/api/journey/${id}`);
    return this.getJourney$;
  }
}
