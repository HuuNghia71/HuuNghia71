import { Component } from '@angular/core';
import { PROFILE_DATA } from '../../core/data/profile.data';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './projects.html',
})
export class ProjectsComponent {
  readonly projects = PROFILE_DATA.projects;
}
