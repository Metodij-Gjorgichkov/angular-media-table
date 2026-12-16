import { Component, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { LayoutService } from '../../core/layout/layout.service';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

@Component({
  imports: [MatIconModule, MatButtonToggleModule],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  protected readonly layout = inject(LayoutService)
  protected readonly role = signal<'viewer' | 'editor'>('viewer')
}
