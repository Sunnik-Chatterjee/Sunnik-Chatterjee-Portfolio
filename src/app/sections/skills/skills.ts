
import {
  AfterViewInit,
  Component,
  DestroyRef,
  inject,
  ElementRef,
  OnDestroy,
  ViewChild
} from '@angular/core';

import type gsap from 'gsap';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills implements AfterViewInit, OnDestroy {

  readonly skills = [
    { title: 'LANGUAGES', tools: 'Java · Kotlin · Python · C++ · JavaScript · SQL · TypeScript' },
    { title: 'FRAMEWORKS', tools: 'Spring Boot · Angular · FastAPI · Jetpack Compose' },
    { title: 'DATABASES', tools: 'PostgreSQL · MongoDB · MySQL · Firebase' },
    { title: 'ENGINEERING TOOLS', tools: 'Git · GitHub · Docker · Postman · Render' },
  ];

  @ViewChild('workshop')
  workshop!: ElementRef<HTMLElement>;

  @ViewChild('lantern')
  lantern!: ElementRef<HTMLElement>;

  private readonly destroyRef = inject(DestroyRef);
  private media?: gsap.MatchMedia;

  async ngAfterViewInit(): Promise<void> {
    if (!window.matchMedia) return;
    const { gsap, ScrollTrigger } = await import('../../scroll-motion');
    if (this.destroyRef.destroyed) return;
    const body = this.lantern.nativeElement.querySelector<HTMLElement>('.lantern-swing');
    if (!body) return;

    this.media = gsap.matchMedia();
    this.media.add('(prefers-reduced-motion: no-preference)', () => {
      const rotate = gsap.quickSetter(body, 'rotation', 'deg');
      let angle = 0;
      let velocity = 0;
      let moving = false;

      const stop = () => {
        if (!moving) return;
        gsap.ticker.remove(tick);
        moving = false;
        velocity = angle = 0;
        rotate(0);
      };

      const tick = (_time: number, deltaTime: number) => {
        const dt = Math.min(deltaTime / 1000, 0.032);
        velocity += (-angle * 65 - velocity * 7.5) * dt;
        angle = gsap.utils.clamp(-42, 42, angle + velocity * dt);
        if (Math.abs(angle) < 0.01 && Math.abs(velocity) < 0.01) {
          stop();
          return;
        }
        rotate(angle);
      };

      ScrollTrigger.create({
        trigger: this.workshop.nativeElement,
        start: 'top bottom',
        end: 'bottom top',
        onLeave: stop,
        onLeaveBack: stop,
        onUpdate: (trigger) => {
          const speed = trigger.getVelocity();
          if (!trigger.isActive || Math.abs(speed) < 10) return;
          const impulse = gsap.utils.clamp(-180, 180, -speed * 0.025);
          velocity = gsap.utils.clamp(-240, 240, velocity + impulse);
          if (!moving) {
            moving = true;
            gsap.ticker.add(tick);
          }
        },
      });
      return stop;
    });
  }

  ngOnDestroy(): void {
    this.media?.revert();
  }
}
