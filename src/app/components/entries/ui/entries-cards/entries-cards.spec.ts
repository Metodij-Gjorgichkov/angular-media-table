import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EntriesCards } from './entries-cards';

describe('EntriesCards', () => {
  let component: EntriesCards;
  let fixture: ComponentFixture<EntriesCards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntriesCards],
    }).compileComponents();

    fixture = TestBed.createComponent(EntriesCards);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('entries', []);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
