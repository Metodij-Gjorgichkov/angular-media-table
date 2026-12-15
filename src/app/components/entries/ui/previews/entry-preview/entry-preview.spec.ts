import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EntryPreview } from './entry-preview';

describe('EntryPreview', () => {
  let component: EntryPreview;
  let fixture: ComponentFixture<EntryPreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntryPreview],
    }).compileComponents();

    fixture = TestBed.createComponent(EntryPreview);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('entry', {
      id: '1',
      kind: 'text',
      title: 'Title',
      owner: 'Anna',
      updatedAt: '2026-12-10T08:15:00Z',
      body: 'Some text',
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
