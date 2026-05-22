import { Component, computed, input, Input, linkedSignal, signal } from '@angular/core';
import { Village } from '../../../models/step';

@Component({
  selector: 'app-display-villages',
  imports: [],
  templateUrl: './display-villages.html',
  styleUrl: './display-villages.css',
})
export class DisplayVillages {
  //@Input({ required: true }) villages: Village[] = [];
  readonly villages = input.required<Village[]>();
  protected readonly temporalyVillages = computed(() => signal(this.villages()));
  protected readonly temporalyVillagesLS = linkedSignal(this.villages);

  addNewVillage(): void {
    const village: Village = {
      id: 1,
      name: '',
      hoods: [],
      nbPerson: 0
    };

    const oldVillages = this.temporalyVillages();
    // oldVillages.push(village);
    //this.villages.set(oldVillages);
    oldVillages.update((villages) => [...villages, village]);
    this.temporalyVillagesLS.update((villages) => [...villages, village]);
  }
}
