import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EntriesSearch } from './entries-search';

describe('EntriesSearch', () => {
  let component: EntriesSearch;
  let fixture: ComponentFixture<EntriesSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntriesSearch],
    }).compileComponents();

    fixture = TestBed.createComponent(EntriesSearch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
