import { afterNextRender, Component, DestroyRef, ElementRef, inject, input, viewChild } from '@angular/core';

@Component({
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
  readonly period = input<'day' | 'night'>('day');
  private readonly background = viewChild.required<ElementRef<HTMLVideoElement>>('background');
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (!window.IntersectionObserver) return;
      const video = this.background().nativeElement;
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      let visible = false;
      let failed = false;
      const restorePoster = () => {
        failed = true;
        video.removeAttribute('src');
        video.load();
      };
      video.addEventListener('error', restorePoster, { once: true });
      const update = () => {
        if (visible && !motion.matches && !failed) {
          if (!video.src) {
            const variant = window.matchMedia('(max-width: 767px)').matches ? '-mobile' : '';
            video.src = 'videos/hero-' + this.period() + variant + '.mp4';
          }
          void video.play().catch((error: DOMException) => {
            if (error.name !== 'AbortError' && !failed) restorePoster();
          });
        } else {
          video.pause();
        }
      };
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        update();
      });
      observer.observe(video);
      motion.addEventListener('change', update);
      this.destroyRef.onDestroy(() => {
        observer.disconnect();
        video.removeEventListener('error', restorePoster);
        motion.removeEventListener('change', update);
      });
    });
  }
}
