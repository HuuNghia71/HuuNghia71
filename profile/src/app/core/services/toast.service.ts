import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  readonly message = signal<string>('');
  readonly type = signal<ToastType>('success');
  readonly visible = signal<boolean>(false);

  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  show(msg: string, type: ToastType = 'success', duration = 3000): void {
    this.message.set(msg);
    this.type.set(type);
    this.visible.set(true);

    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
    }

    this.hideTimer = setTimeout(() => {
      this.visible.set(false);
    }, duration);
  }

  async copyToClipboard(value: string, label: string): Promise<void> {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        this.show(`Đã sao chép ${label}: ${value}`, 'success');
        return;
      }
    } catch {
      // Fall back to showing value in toast
    }
    this.show(`${label}: ${value}`, 'success');
  }
}
