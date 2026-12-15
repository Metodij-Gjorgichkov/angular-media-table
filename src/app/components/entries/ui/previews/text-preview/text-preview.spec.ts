import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TextPreview } from './text-preview';

describe('TextPreview', () => {
  let component: TextPreview;
  let fixture: ComponentFixture<TextPreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextPreview],
    }).compileComponents();

    fixture = TestBed.createComponent(TextPreview);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('entry', {
      id: '1',
      title: 'Title',
      owner: 'Anna',
      updatedAt: '2026-12-10T08:15:00Z',
      kind: 'text',
      body: 'Some text',
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
