import { Component } from '@angular/core';
import { PROFILE_DATA } from '../../core/data/profile.data';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './skills.html',
})
export class SkillsComponent {
  readonly skills = PROFILE_DATA.skills;
  readonly softSkills = PROFILE_DATA.softSkills;
}
