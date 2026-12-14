import { Component } from '@angular/core';
import { PROFILE_DATA } from '../../core/data/profile.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
})
export class FooterComponent {
  readonly personal = PROFILE_DATA.personal;
  readonly currentYear = new Date().getFullYear();
}
