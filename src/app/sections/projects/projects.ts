import {
  AfterViewInit,
  Component,
  DestroyRef,
  inject,
  ElementRef,
  OnDestroy,
  ViewChild,
} from '@angular/core';

import type gsap from 'gsap';

import { ProjectCard } from '../../components/project-card/project-card';
import { PROJECTS } from './projects.data';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ProjectCard, DecimalPipe],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects implements AfterViewInit, OnDestroy {

  @ViewChild('projectsViewport') viewport!: ElementRef<HTMLElement>;
  @ViewChild('wantedBoard') board!: ElementRef<HTMLElement>;

  readonly projects = PROJECTS;
  private readonly destroyRef = inject(DestroyRef);
  private media?: gsap.MatchMedia;

  async ngAfterViewInit(): Promise<void> {
    if (!window.matchMedia) return;
    const { gsap, ScrollTrigger } = await import('../../scroll-motion');
    if (this.destroyRef.destroyed) return;
    const viewport = this.viewport.nativeElement;
    const board = this.board.nativeElement;
    this.media = gsap.matchMedia();
    this.media.add('(prefers-reduced-motion: no-preference)', () => {
      const distance = () => Math.max(0, board.scrollWidth - viewport.clientWidth);
      viewport.scrollLeft = 0;
      viewport.classList.add('pinned');
      const tween = gsap.to(board, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: viewport,
          start: 'top top',
          end: () => '+=' + distance(),
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      // A pinned viewport can retain the previous orientation's inline dimensions.
      const resize = new ResizeObserver(() => {
        if (board.offsetHeight !== viewport.offsetHeight ||
            viewport.offsetWidth !== document.documentElement.clientWidth) {
          ScrollTrigger.refresh();
        }
      });
      resize.observe(board, { box: 'border-box' });

      // A tab jump can focus a card outside the clipped horizontal track.
      const followFocus = (event: FocusEvent) => {
        const target = event.target as HTMLElement;
        const item = target.closest<HTMLElement>('.project-item');
        const trigger = tween.scrollTrigger;
        if (!item || !trigger) return;
        const bounds = target.getBoundingClientRect();
        if (bounds.left >= 0 && bounds.right <= viewport.clientWidth &&
            bounds.top >= 0 && bounds.bottom <= window.innerHeight) return;
        const offset = item.offsetLeft - (viewport.clientWidth - item.offsetWidth) / 2;
        const progress = gsap.utils.clamp(0, 1, offset / Math.max(1, distance()));
        window.scrollTo({ top: trigger.start + progress * (trigger.end - trigger.start), behavior: 'instant' });
        ScrollTrigger.update();
        trigger.getTween()?.progress(1);
      };
      viewport.addEventListener('focusin', followFocus);
      return () => {
        resize.disconnect();
        viewport.removeEventListener('focusin', followFocus);
        viewport.classList.remove('pinned');
      };
    });
  }

  ngOnDestroy(): void {
    this.media?.revert();
  }
}
