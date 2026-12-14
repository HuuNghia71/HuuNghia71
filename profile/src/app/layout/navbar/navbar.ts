import { Component, inject, signal } from '@angular/core';
import { PROFILE_DATA } from '../../core/data/profile.data';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
})
export class NavbarComponent {
  readonly theme = inject(ThemeService);
  readonly scrollSpy = inject(ScrollSpyService);

  readonly brandName = PROFILE_DATA.personal.brandName;
  readonly navItems = PROFILE_DATA.navItems;
  readonly mobileMenuOpen = signal(false);

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
