import { Component, inject } from '@angular/core';
import { PROFILE_DATA } from '../../core/data/profile.data';
import { ToastService } from '../../core/services/toast.service';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './hero.html',
})
export class HeroComponent {
  readonly toast = inject(ToastService);
  readonly personal = PROFILE_DATA.personal;

  copyEmail(): void {
    this.toast.copyToClipboard(this.personal.email, 'Email');
  }

  copyPhone(): void {
    this.toast.copyToClipboard(this.personal.phone, 'Số điện thoại');
  }

  onDownloadCv(): void {
    this.toast.show(`Đang tải xuống ${this.personal.cvFileName}...`, 'success');
  }
}
