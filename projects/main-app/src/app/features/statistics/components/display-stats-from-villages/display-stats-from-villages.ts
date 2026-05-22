import { Component, inject, resource } from '@angular/core';
import { VillagesStatistics } from '../../models/statistics';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';
import { IdJourneyStore } from '../../../journey/services/store/id-journey.store';

@Component({
  selector: 'app-display-stats-from-villages',
  imports: [],
  templateUrl: './display-stats-from-villages.html',
  styleUrl: './display-stats-from-villages.css',
})
export class DisplayStatsFromVillages {
  //private val = fetch('./stats.json')

  private readonly idStore = inject(IdJourneyStore);
  private readonly idJourneyAsSignal = toSignal(this.idStore.asObservable);

  protected readonly statsResource = resource({
    params: this.idJourneyAsSignal,
    defaultValue: [],
    loader: (request) => {
      const id = request?.params;
      return fetch('./stats.json' + '?id=' + (id ?? 0)).then((res) => res.json() as Promise<VillagesStatistics>);
    }
  });


protected readonly statsResourceO = rxResource({
    defaultValue: [],
    stream: () => new Observable<VillagesStatistics>(subscriber => {
      setTimeout(() => {
        const array: VillagesStatistics = [
          { month: 10, totalVillages: 15, year: 1983 }
        ];

        subscriber.next(array);
        subscriber.complete();
      }, 1000);
    })
  });


  addNewOne(): void {
//this.statsResource.set()
  }
}
