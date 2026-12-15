import { Component } from '@angular/core';
import { MatLabel } from '@angular/material/form-field';
import { MatFormField, MatOption, MatSelect } from '@angular/material/select';

@Component({
  imports: [MatSelect, MatOption, MatFormField, MatLabel],
  selector: 'app-entries-date-dropdown',
  styleUrl: './entries-date-dropdown.css',
  templateUrl: './entries-date-dropdown.html',
})
export class EntriesDateDropdown {
  selected = 'option2';
}
