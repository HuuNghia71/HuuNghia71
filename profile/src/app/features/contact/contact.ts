import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { PROFILE_DATA } from '../../core/data/profile.data';
import { ContactService } from '../../core/services/contact.service';
import { ToastService } from '../../core/services/toast.service';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, ScrollRevealDirective],
  templateUrl: './contact.html',
})
export class ContactComponent {
  readonly toast = inject(ToastService);
  private readonly contactService = inject(ContactService);

  readonly personal = PROFILE_DATA.personal;

  readonly senderName = signal('');
  readonly senderEmail = signal('');
  readonly senderMessage = signal('');
  readonly honeypot = signal('');

  readonly isSubmitting = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly sentSuccess = signal(false);

  readonly fallbackMailtoUrl = computed(() =>
    this.contactService.buildMailtoUrl({
      name: this.senderName().trim(),
      email: this.senderEmail().trim(),
      message: this.senderMessage().trim(),
    })
  );

  copyEmail(): void {
    this.toast.copyToClipboard(this.personal.email, 'Email');
  }

  copyPhone(): void {
    this.toast.copyToClipboard(this.personal.phone, 'Số điện thoại');
  }

  onSubmit(): void {
    if (this.isSubmitting()) {
      return;
    }

    this.errorMessage.set(null);
    this.sentSuccess.set(false);

    // Silent ignore for spam bots
    if (this.honeypot().trim()) {
      this.sentSuccess.set(true);
      return;
    }

    const name = this.senderName().trim();
    const email = this.senderEmail().trim();
    const message = this.senderMessage().trim();

    if (!name || !email || !message) {
      const msg = 'Vui lòng nhập đầy đủ Tên, Email và Lời nhắn.';
      this.errorMessage.set(msg);
      this.toast.show(msg, 'error');
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      const msg = 'Địa chỉ Email chưa đúng định dạng. Vui lòng kiểm tra lại.';
      this.errorMessage.set(msg);
      this.toast.show(msg, 'error');
      return;
    }

    this.isSubmitting.set(true);

    this.contactService
      .sendMessage({ name, email, message, honeypot: this.honeypot() })
      .pipe(finalize(() => this.isSubmitting.set(false)))
      .subscribe({
        next: (res) => {
          const ok = res?.success === true || res?.success === 'true';
          if (ok) {
            this.sentSuccess.set(true);
            this.toast.show(
              `Gửi tin nhắn thành công! Email đã được chuyển tới ${this.personal.email}`,
              'success',
              4000
            );
            this.senderName.set('');
            this.senderEmail.set('');
            this.senderMessage.set('');
          } else {
            const msg =
              res?.message ||
              'Hệ thống chưa thể xác nhận gửi tin nhắn. Bạn có thể thử lại hoặc gửi trực tiếp qua ứng dụng Email.';
            this.errorMessage.set(msg);
            this.toast.show(msg, 'error', 4000);
          }
        },
        error: () => {
          const msg =
            'Không thể kết nối máy chủ gửi mail lúc này. Vui lòng thử lại hoặc bấm gửi trực tiếp qua ứng dụng Email bên dưới.';
          this.errorMessage.set(msg);
          this.toast.show('Gửi tin nhắn thất bại, vui lòng thử lại.', 'error', 4000);
        },
      });
  }
}
