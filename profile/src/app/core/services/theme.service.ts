import { Injectable, signal } from '@angular/core';

const THEME_STORAGE_KEY = 'nghia-modern-theme';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  readonly isDark = signal<boolean>(this.readInitialTheme());

  private readInitialTheme(): boolean {
    if (typeof document === 'undefined') {
      return true;
    }
    return document.documentElement.classList.contains('dark');
  }

  toggle(): void {
    const nextDark = !this.isDark();
    this.isDark.set(nextDark);

    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', nextDark);
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }
}
