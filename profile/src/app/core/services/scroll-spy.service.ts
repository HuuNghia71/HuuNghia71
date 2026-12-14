import { Injectable, NgZone, OnDestroy, inject, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ScrollSpyService implements OnDestroy {
  private readonly ngZone = inject(NgZone);

  readonly activeSection = signal<string>('trang-chu');
  readonly scrollProgress = signal<number>(0);
  readonly showBackToTop = signal<boolean>(false);

  private sectionIds: string[] = [];
  private listenerAttached = false;

  private readonly onScroll = (): void => {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

    let current = this.sectionIds[0] ?? 'trang-chu';
    const triggerOffset = scrollY + 140;

    for (const id of this.sectionIds) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= triggerOffset) {
        current = id;
      }
    }

    // If reached bottom of page, activate last section
    if (docHeight > 0 && scrollY >= docHeight - 24 && this.sectionIds.length > 0) {
      current = this.sectionIds[this.sectionIds.length - 1];
    }

    const shouldShowTop = scrollY > 360;

    if (
      this.activeSection() !== current ||
      Math.abs(this.scrollProgress() - progress) >= 0.4 ||
      this.showBackToTop() !== shouldShowTop
    ) {
      this.ngZone.run(() => {
        this.activeSection.set(current);
        this.scrollProgress.set(progress);
        this.showBackToTop.set(shouldShowTop);
      });
    }
  };

  init(sectionIds: string[]): void {
    this.sectionIds = sectionIds;
    if (typeof window === 'undefined' || this.listenerAttached) {
      return;
    }
    this.listenerAttached = true;
    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScroll, { passive: true });
    });
    this.onScroll();
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined' && this.listenerAttached) {
      window.removeEventListener('scroll', this.onScroll);
      this.listenerAttached = false;
    }
  }
}
