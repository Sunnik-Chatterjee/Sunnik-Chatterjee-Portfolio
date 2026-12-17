import { Component } from '@angular/core';
import { AchievementCard } from '../../components/achievement-card/achievement-card';
import { ACHIEVEMENTS } from './achievements.data';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [AchievementCard,DecimalPipe],
  templateUrl: './achievements.html',
  styleUrl: './achievements.scss',
})
export class Achievements {
  readonly achievements = ACHIEVEMENTS;
}
