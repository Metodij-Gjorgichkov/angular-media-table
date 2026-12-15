import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Entries } from './components/entries/entries';
import { Footer } from './components/footer/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, Entries, Footer],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
