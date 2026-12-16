import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EntriesTable } from './entries-table';

describe('EntriesTable', () => {
  let component: EntriesTable;
  let fixture: ComponentFixture<EntriesTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntriesTable],
    }).compileComponents();

    fixture = TestBed.createComponent(EntriesTable);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('entries', []);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
