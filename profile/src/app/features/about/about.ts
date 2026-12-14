import { Component } from '@angular/core';
import { PROFILE_DATA } from '../../core/data/profile.data';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './about.html',
})
export class AboutComponent {
  readonly tagline = PROFILE_DATA.aboutTagline;
  readonly codeProfile = PROFILE_DATA.codeProfile;
  readonly paragraphs = PROFILE_DATA.aboutParagraphs;
  readonly stats = PROFILE_DATA.stats;
}
