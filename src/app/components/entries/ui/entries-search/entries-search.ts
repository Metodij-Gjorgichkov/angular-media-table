import { Component } from '@angular/core';
import { outputFromObservable } from '@angular/core/rxjs-interop';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { debounceTime, distinctUntilChanged, filter, map, Subject } from 'rxjs';

const MIN_LENGTH = 3;

@Component({
  selector: 'app-entries-search',
  imports: [MatFormFieldModule, MatInputModule, MatIconModule],
  templateUrl: './entries-search.html',
  styleUrl: './entries-search.css',
})
export class EntriesSearch {
  private readonly typed = new Subject<string>();

  readonly queryChange = outputFromObservable(
    this.typed.pipe(
      map((value) => value.trim()),
      debounceTime(300),
      filter((value) => value.length === 0 || value.length >= MIN_LENGTH),
      distinctUntilChanged(),
    ),
  );

  protected onInput(value: string): void {
    this.typed.next(value);
  }
}
