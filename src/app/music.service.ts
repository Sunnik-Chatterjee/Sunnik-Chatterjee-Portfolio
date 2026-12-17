import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';

type Playback = 'awaiting' | 'loading' | 'playing' | 'paused' | 'failed';
type Preference = 'on' | 'off';

@Injectable({ providedIn: 'root' })
export class MusicService {
  private readonly key = 'portfolio-music';
  private readonly hour = new Date().getHours();
  readonly period = this.hour >= 6 && this.hour < 18 ? 'day' : 'night';
  readonly preference = signal(this.readPreference());
  readonly state = signal<Playback>(this.preference() === 'off' ? 'paused' : 'awaiting');
  readonly active = computed(() => this.state() === 'loading' || this.state() === 'playing');
  private audio?: HTMLAudioElement;
  private attempt = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.pause());
  }

  private readPreference(): Preference | null {
    try {
      const saved = localStorage.getItem(this.key);
      return saved === 'on' || saved === 'off' ? saved : null;
    } catch {
      return null;
    }
  }

  choose(enabled: boolean): void {
    const choice = enabled ? 'on' : 'off';
    this.preference.set(choice);
    if (enabled) this.play();
    else this.pause();
    try {
      localStorage.setItem(this.key, choice);
    } catch {
      // Keep the current session working when storage is restricted.
    }
  }

  private createPlayer(): HTMLAudioElement {
    const audio = new Audio();
    audio.preload = 'none';
    audio.loop = true;
    audio.src = new URL('audios/' + this.period + '-background-music.mp3', document.baseURI).href;
    audio.onplaying = () => {
      if (!audio.paused) this.state.set('playing');
    };
    audio.onwaiting = () => {
      if (!audio.paused) this.state.set('loading');
    };
    audio.onpause = () => {
      if (audio.paused && !audio.error && this.active()) this.state.set('paused');
    };
    audio.onerror = () => {
      if (audio.error && this.preference() === 'on' && this.active()) this.state.set('failed');
    };
    return audio;
  }

  async play(): Promise<void> {
    if (this.active()) return;
    const id = ++this.attempt;
    const retry = this.state() === 'failed';
    this.state.set('loading');
    try {
      const audio = this.audio ??= this.createPlayer();
      if (retry) audio.load();
      // Invoke play in the activation task, before the first asynchronous boundary.
      await audio.play();
      if (id === this.attempt && !audio.paused) this.state.set('playing');
    } catch (error) {
      if (id !== this.attempt) return;
      const name = (error as DOMException)?.name;
      if (name === 'NotAllowedError') this.state.set('awaiting');
      else if (name === 'AbortError') this.state.set('paused');
      else this.state.set('failed');
    }
  }

  private pause(): void {
    ++this.attempt;
    if (this.audio && !this.audio.paused) this.audio.pause();
    this.state.set('paused');
  }
}
