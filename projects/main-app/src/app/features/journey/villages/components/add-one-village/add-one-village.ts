import { Component, signal } from '@angular/core';
import { Village, villageSchema } from '../../../models/step';
import { form, FormField, FormRoot } from '@angular/forms/signals';

@Component({
  selector: 'app-add-one-village',
  imports: [FormField, FormRoot],
  templateUrl: './add-one-village.html',
  styleUrl: './add-one-village.css',
})
export class AddOneVillage {
  private readonly village = signal<Village>({ hoods: [], id: 0, name: '', nbPerson: 0});
  protected readonly villageForm = form(this.village, villageSchema);
}
