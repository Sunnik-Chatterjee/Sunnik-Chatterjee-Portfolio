import { ACHIEVEMENTS } from '../../sections/achievements/achievements.data';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AchievementCard } from './achievement-card';

describe('AchievementCard', () => {
  let component: AchievementCard;
  let fixture: ComponentFixture<AchievementCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AchievementCard],
    }).compileComponents();

    fixture = TestBed.createComponent(AchievementCard);
    fixture.componentRef.setInput('achievement', ACHIEVEMENTS[0]);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('offers verification only for linked credentials', () => {
    for (const item of ACHIEVEMENTS) {
      fixture.componentRef.setInput('achievement', item);
      fixture.detectChanges();
      const link = fixture.nativeElement.querySelector('a');
      expect(link?.href).toBe(item.credentialUrl);
      if (link) {
        expect(link.getAttribute('aria-label')).toContain(item.title);
        expect(link.rel).toContain('noopener');
      }
    }
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
