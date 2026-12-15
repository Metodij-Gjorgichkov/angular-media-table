import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EntriesDateDropdown } from './entries-date-dropdown';

describe('EntriesDateDropdown', () => {
  let component: EntriesDateDropdown;
  let fixture: ComponentFixture<EntriesDateDropdown>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntriesDateDropdown],
    }).compileComponents();

    fixture = TestBed.createComponent(EntriesDateDropdown);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
