import { Component, computed, input, signal } from '@angular/core';
import { VideoEntry } from '../../../model/model';

@Component({
  selector: 'app-video-preview',
  templateUrl: './video-preview.html',
  styleUrl: './video-preview.css',
})
export class VideoPreview {
  readonly entry = input.required<VideoEntry>();

  protected readonly playing = signal(false);
  protected readonly paused = signal(false);

  protected readonly duration = computed(() => {
    const total = this.entry().durationSeconds;
    const minutes = Math.floor(total / 60);
    const seconds = String(total % 60).padStart(2, '0');
    return `${minutes}:${seconds}`;
  });

  protected togglePause(video: HTMLVideoElement): void {
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  }

  protected stop(): void {
    this.playing.set(false);
    this.paused.set(false);
  }
}
