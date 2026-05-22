import { HttpClient } from '@angular/common/http';
import { inject, Injectable, isDevMode } from '@angular/core';
import { delay, Observable, of, retry } from 'rxjs';
import { Steps } from '../../models/step';

export const fakeService = {
  getAll(journeyId: number): Observable<Steps> {
    return of([]).pipe(delay(1000));
  }
}

@Injectable({
  providedIn: null,
  /// useValue: fakeService
  // useFactory: () => isDevMode() ? fakeService : new GetListStepsOneJourneyFromApi()
})
export class GetListStepsOneJourneyFromApi {
  private readonly http = inject(HttpClient);

  getAll(journeyId: number): Observable<Steps> {
    return this.http.get<Steps>(`/api/journey/${journeyId}/steps`).pipe(
      retry( { count: 3, delay: 1000} )
    );
  }
}
