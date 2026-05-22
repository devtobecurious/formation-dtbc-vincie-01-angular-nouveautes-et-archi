import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, computed, DoCheck, effect, inject, OnInit, signal, untracked } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DesignSystem } from 'design-system';
import { delay, of } from 'rxjs';
import { Journey } from './features/journey/models/journey';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DesignSystem, DatePipe, AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [DatePipe]
})
export class App implements DoCheck, OnInit {
  protected readonly title = signal('main-app');
  protected readonly isLoading = signal(true);
  protected readonly majTitle = computed(() => this.title().toUpperCase());

  ngDoCheck(): void {

  }

  private readonly monEffet = effect(() => {
    console.log('Effet déclenché, title is now:', this.isLoading() +  untracked(this.title) + ' - ' + this.majTitle());
  });

  ngOnInit(): void {
    const value = this.title(); // attention, on ne récupère que la valeur intial, pas de mise à jour // ce n'est pas un subscribe

    setTimeout(() => {
     // this.title.set('A frodo journey');
     this.title.update(title => title + ' - A frodo journey');
      console.log('Title updated to:', this.title);
    }, 1000);
  }

  private readonly datePipe = inject(DatePipe);

private readonly journeys: Journey[] = [
  {
    id: 1,
    name: 'Journey 1',
    description: 'Description of Journey 1'
  },
  {
    id: 2,
    name: 'Journey 2',
    description: 'Description of Journey 2'
  },
  ]
  protected test$ = of(this.journeys).pipe(delay(1000));
}
