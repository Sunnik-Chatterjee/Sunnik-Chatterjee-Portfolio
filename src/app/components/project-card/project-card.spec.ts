import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PROJECTS } from '../../sections/projects/projects.data';
import { ProjectCard } from './project-card';

describe('ProjectCard', () => {
  let component: ProjectCard;
  let fixture: ComponentFixture<ProjectCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectCard);
    fixture.componentRef.setInput('project', PROJECTS[0]);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('shows the ALTRIVO preview and closed testing status without action links', () => {
    const card = fixture.nativeElement;
    expect(card.querySelector('h3').textContent).toContain(component.project.title);
    const image = card.querySelector('img');
    expect(image.getAttribute('src')).toBe('images/projects/altrivo-400.webp');
    expect(image.getAttribute('srcset')).toContain('images/projects/altrivo-800.webp 800w');
    expect(card.querySelector('.preview-status').textContent).toContain('Google Play closed testing');
    expect(card.querySelector('.wanted-footer')).toBeNull();
    expect(card.querySelector('a')).toBeNull();
  });

  it('updates the preview, tags and links when the project changes', () => {
    fixture.componentRef.setInput('project', {
      ...PROJECTS[3],
      technologies: [],
      image: '/preview.webp',
      githubUrl: 'https://example.org/code',
      liveUrl: 'https://example.org/demo',
    });
    fixture.detectChanges();
    const card = fixture.nativeElement;
    expect(card.querySelector('img').getAttribute('src')).toBe('/preview.webp');
    expect(card.querySelector('.project-technologies')).toBeNull();
    expect(Array.from(card.querySelectorAll('a'), (a: HTMLAnchorElement) => a.href))
      .toEqual(['https://example.org/code', 'https://example.org/demo']);
  });
});
