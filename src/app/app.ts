import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Entries } from './components/entries/entries';

@Component({
  selector: 'app-root',
  imports: [Header, Entries],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
