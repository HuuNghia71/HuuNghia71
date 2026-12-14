import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  readonly message = signal<string>('');
  readonly visible = signal<boolean>(false);

  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  show(msg: string, duration = 2600): void {
    this.message.set(msg);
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
        this.show(`Đã sao chép ${label}: ${value}`);
        return;
      }
    } catch {
      // Fall back to showing value in toast
    }
    this.show(`${label}: ${value}`);
  }
}
