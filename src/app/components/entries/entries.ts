import { Component, inject } from '@angular/core';
import { StoreService } from './store/store.service';

@Component({
  imports: [],
  selector: 'app-entries',
  styleUrl: './entries.css',
  templateUrl: './entries.html',
})
export class Entries {
  protected readonly store = inject(StoreService);

  constructor() {
    this.store.load();
  }
}
