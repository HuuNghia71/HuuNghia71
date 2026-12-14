import {
  Directive,
  ElementRef,
  Input,
  OnDestroy,
  OnInit,
  Renderer2,
  inject,
} from '@angular/core';

export type RevealVariant = 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'zoom-in';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true,
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);

  @Input('appScrollReveal') variant: RevealVariant | '' = 'fade-up';
  @Input() revealDelay = 0;
  @Input() revealThreshold = 0.12;
  @Input() revealOnce = true;

  private observer: IntersectionObserver | null = null;

  ngOnInit(): void {
    const element = this.el.nativeElement;
    const activeVariant: RevealVariant = this.variant || 'fade-up';

    this.renderer.addClass(element, 'reveal');
    this.renderer.addClass(element, `reveal-${activeVariant}`);

    if (this.revealDelay > 0) {
      this.renderer.setStyle(element, 'transition-delay', `${this.revealDelay}ms`);
    }

    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      this.renderer.addClass(element, 'is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.renderer.addClass(element, 'is-visible');
            if (this.revealOnce) {
              this.observer?.unobserve(element);
            }
          } else if (!this.revealOnce) {
            this.renderer.removeClass(element, 'is-visible');
          }
        }
      },
      {
        threshold: this.revealThreshold,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
