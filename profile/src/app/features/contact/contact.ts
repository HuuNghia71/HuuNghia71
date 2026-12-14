import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PROFILE_DATA } from '../../core/data/profile.data';
import { ToastService } from '../../core/services/toast.service';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, ScrollRevealDirective],
  templateUrl: './contact.html',
})
export class ContactComponent {
  readonly toast = inject(ToastService);
  readonly personal = PROFILE_DATA.personal;

  readonly senderName = signal('');
  readonly senderEmail = signal('');
  readonly senderMessage = signal('');

  copyEmail(): void {
    this.toast.copyToClipboard(this.personal.email, 'Email');
  }

  copyPhone(): void {
    this.toast.copyToClipboard(this.personal.phone, 'Số điện thoại');
  }

  onSubmit(): void {
    const name = this.senderName().trim();
    const email = this.senderEmail().trim();
    const msg = this.senderMessage().trim();

    if (!name || !email || !msg) {
      this.toast.show('Vui lòng nhập đầy đủ Tên, Email và Lời nhắn.');
      return;
    }

    this.toast.show(`Cảm ơn ${name}! Tin nhắn đã sẵn sàng gửi tới ${this.personal.email}`);
    this.senderName.set('');
    this.senderEmail.set('');
    this.senderMessage.set('');
  }
}
