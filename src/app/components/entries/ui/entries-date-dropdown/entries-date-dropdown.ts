import { Component, output } from '@angular/core';
import { MatLabel } from '@angular/material/form-field';
import { MatFormField, MatOption, MatSelect } from '@angular/material/select';
import { DateSort } from '../../model/model';

@Component({
  imports: [MatSelect, MatOption, MatFormField, MatLabel],
  selector: 'app-entries-date-dropdown',
  styleUrl: './entries-date-dropdown.css',
  templateUrl: './entries-date-dropdown.html',
})
export class EntriesDateDropdown {
  readonly sortChange = output<DateSort>();
}
