import { Component, inject } from '@angular/core';
import { StoreService } from './entries/store/store.service';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly store = inject(StoreService)

  constructor() {
    this.store.load();
  }
}
