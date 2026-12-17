import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { App } from './app';
import { MusicService } from './music.service';

describe('App', () => {
  beforeEach(async () => {
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  afterEach(() => {
    localStorage.removeItem('portfolio-music');
    TestBed.resetTestingModule();
    vi.restoreAllMocks();
  });

  it('renders the hero and remembers a silent entry without playing', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Sunnik');
    fixture.nativeElement.querySelector('.choices button:last-child').click();
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    expect(localStorage.getItem('portfolio-music')).toBe('off');
    expect(fixture.componentInstance.music.state()).toBe('paused');
  });

  it('calls play synchronously and ignores a stale rejection after pause', async () => {
    const music = TestBed.inject(MusicService);
    const play = vi.mocked(HTMLMediaElement.prototype.play);
    play.mockRejectedValue(new DOMException('Blocked', 'NotAllowedError'));
    music.choose(true);
    music.choose(true);
    expect(play).toHaveBeenCalledTimes(1);
    expect(music.state()).toBe('loading');
    music.choose(false);
    await Promise.resolve();
    expect(music.state()).toBe('paused');
  });

  it('distinguishes activation policy from a media failure', async () => {
    const music = TestBed.inject(MusicService);
    const play = vi.mocked(HTMLMediaElement.prototype.play);
    play.mockRejectedValueOnce(new DOMException('Blocked', 'NotAllowedError'));
    music.choose(true);
    await Promise.resolve();
    expect(music.state()).toBe('awaiting');
    play.mockRejectedValueOnce(new DOMException('Format', 'NotSupportedError'));
    music.choose(true);
    await Promise.resolve();
    expect(music.state()).toBe('failed');
    expect(play.mock.instances[0]).toBe(play.mock.instances[1]);
  });
});
