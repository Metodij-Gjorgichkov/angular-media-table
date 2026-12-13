import { computed, inject, Service, signal } from '@angular/core';
import { ApiService } from '../api/api.service';
import { Entry } from '../model/model';

@Service()
export class StoreService {
  private readonly api = inject(ApiService);

  private readonly _entries = signal<Entry[]>([]);
  private readonly _loading = signal<boolean>(false);
  private readonly _error = signal<string | null>(null);

  readonly entries = this._entries.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly isEmpty = computed(
    () => !this._loading() && !this._error() && this._entries().length === 0,
  );

  load(): void {
    this._loading.set(true)
    this._error.set(null)

    this.api.getAll().subscribe({
      next: (entries) => {
        this._entries.set(entries)
        this._loading.set(false)
      },
      error: () => {
        this._error.set('Entries could not be loaded. Try again.');
        this._loading.set(false)
      },
    })

  }

}
