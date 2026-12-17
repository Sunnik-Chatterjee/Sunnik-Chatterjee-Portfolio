import { afterNextRender, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { Header } from './components/header/header';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Skills } from './sections/skills/skills';
import { Projects } from './sections/projects/projects';
import { Achievements } from './sections/achievements/achievements';
import { Contact } from './sections/contact/contact';
import { MusicService } from './music.service';

@Component({
  imports: [Header, Hero, About, Skills, Projects, Achievements, Contact],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  readonly music = inject(MusicService);
  readonly firstVisit = this.music.preference() === null;
  readonly leaving = signal(false);
  private readonly intro = viewChild<ElementRef<HTMLDialogElement>>('intro');

  constructor() {
    afterNextRender(() => {
      if (this.firstVisit) this.intro()?.nativeElement.showModal?.();
      else if (this.music.preference() === 'on') void this.music.play();
    });
  }

  enter(sound: boolean): void {
    if (this.leaving()) return;
    this.music.choose(sound);
    this.leaving.set(true);
    const dialog = this.intro()?.nativeElement;
    if (!dialog) return;
    const close = () => dialog.close?.();
    if (!window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches) {
      close();
      return;
    }
    const fallback = window.setTimeout(close, 750);
    const finish = (event: AnimationEvent) => {
      if (event.target !== dialog) return;
      dialog.removeEventListener('animationend', finish);
      clearTimeout(fallback);
      close();
    };
    dialog.addEventListener('animationend', finish);
  }
}
