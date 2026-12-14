import { Component, inject } from '@angular/core';
import { StoreService } from './entries/store/store.service';
import { Header } from './components/header/header';

@Component({
  selector: 'app-root',
  imports: [Header],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly store = inject(StoreService)

  constructor() {
    this.store.load();
  }
}
