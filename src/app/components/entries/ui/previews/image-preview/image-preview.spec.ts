import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ImagePreview } from './image-preview';

describe('ImagePreview', () => {
  let component: ImagePreview;
  let fixture: ComponentFixture<ImagePreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImagePreview],
    }).compileComponents();

    fixture = TestBed.createComponent(ImagePreview);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('entry', {
      id: '1',
      title: 'Title',
      owner: 'Anna',
      updatedAt: '2026-12-10T08:15:00Z',
      kind: 'image',
      url: '/image.jpg',
      alt: 'A lake',
      width: 1200,
      height: 800,
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
