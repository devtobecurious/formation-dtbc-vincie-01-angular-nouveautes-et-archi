import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class IdJourneyStore {
  private readonly store = new BehaviorSubject<number | null>(null);

  dispatch(id: number) {
    this.store.next(id);
  }

  get asObservable() {
    return this.store.asObservable();
  }
}
