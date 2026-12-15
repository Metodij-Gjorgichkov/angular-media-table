import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { LayoutService } from '../../core/layout/layout.service';

@Component({
  imports: [MatIconModule],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  protected readonly layout = inject(LayoutService)
}
