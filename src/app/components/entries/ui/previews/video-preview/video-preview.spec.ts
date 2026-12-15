import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VideoPreview } from './video-preview';

describe('VideoPreview', () => {
  let component: VideoPreview;
  let fixture: ComponentFixture<VideoPreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoPreview],
    }).compileComponents();

    fixture = TestBed.createComponent(VideoPreview);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('entry', {
      id: '1',
      title: 'Title',
      owner: 'Anna',
      updatedAt: '2026-12-10T08:15:00Z',
      kind: 'video',
      url: '/video.mp4',
      posterUrl: '/poster.jpg',
      durationSeconds: 75,
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
