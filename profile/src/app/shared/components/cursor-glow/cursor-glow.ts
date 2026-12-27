import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild,
  inject,
} from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';

interface TechPixel {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  hollow: boolean;
  toneIndex: number;
  flickerPhase: number;
  flickerSpeed: number;
}

@Component({
  selector: 'app-cursor-glow',
  standalone: true,
  templateUrl: './cursor-glow.html',
})
export class CursorGlowComponent implements AfterViewInit, OnDestroy {
  @ViewChild('pixelCanvas', { static: true })
  private readonly canvasRef!: ElementRef<HTMLCanvasElement>;

  private readonly ngZone = inject(NgZone);
  private readonly theme = inject(ThemeService);

  private ctx: CanvasRenderingContext2D | null = null;
  private rafId: number | null = null;
  private active = false;
  private isEnabled = false;

  private width = 0;
  private height = 0;
  private dpr = 1;

  private lastX: number | null = null;
  private lastY: number | null = null;

  private readonly gridSnap = 14;
  private readonly maxPixels = 220;
  private readonly pixels: TechPixel[] = [];

  private readonly darkPalette = [
    '45, 212, 191', // mint #2DD4BF
    '16, 185, 129', // emerald #10B981
    '52, 211, 153', // bright tech green #34D399
    '110, 231, 183', // soft neon green #6EE7B7
  ];

  private readonly lightPalette = [
    '15, 118, 110', // deep mint #0F766E
    '5, 150, 105', // emerald #059669
    '13, 148, 136', // teal #0D9488
    '20, 184, 166', // mint hover #14B8A6
  ];

  private readonly handlePointerMove = (e: PointerEvent): void => {
    if (e.pointerType === 'touch') {
      return;
    }

    const x = e.clientX;
    const y = e.clientY;

    if (this.lastX === null || this.lastY === null) {
      this.spawnCluster(x, y, 0, 0, 5);
    } else {
      const dx = x - this.lastX;
      const dy = y - this.lastY;
      const dist = Math.hypot(dx, dy);

      // Interpolate along movement path so fast cursor moves leave a long natural pixel trail
      const step = 16;
      const steps = Math.min(12, Math.max(1, Math.floor(dist / step)));
      const dirX = dist > 0.1 ? dx / dist : 0;
      const dirY = dist > 0.1 ? dy / dist : 0;

      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const px = this.lastX + dx * t;
        const py = this.lastY + dy * t;
        const count = dist > 25 ? 2 : 1;
        this.spawnCluster(px, py, dirX, dirY, count);
      }
    }

    this.lastX = x;
    this.lastY = y;
    this.startLoop();
  };

  private readonly handlePointerLeave = (): void => {
    this.lastX = null;
    this.lastY = null;
  };

  private readonly handleResize = (): void => {
    this.resizeCanvas();
  };

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isCoarsePointer) {
      return;
    }

    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d');
    if (!this.ctx) {
      return;
    }

    this.isEnabled = true;
    this.resizeCanvas();

    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
      document.addEventListener('pointerleave', this.handlePointerLeave, { passive: true });
      window.addEventListener('blur', this.handlePointerLeave, { passive: true });
      window.addEventListener('resize', this.handleResize, { passive: true });
    });
  }

  ngOnDestroy(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (typeof window !== 'undefined' && this.isEnabled) {
      window.removeEventListener('pointermove', this.handlePointerMove);
      document.removeEventListener('pointerleave', this.handlePointerLeave);
      window.removeEventListener('blur', this.handlePointerLeave);
      window.removeEventListener('resize', this.handleResize);
    }
  }

  private resizeCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    canvas.width = Math.floor(this.width * this.dpr);
    canvas.height = Math.floor(this.height * this.dpr);
    canvas.style.width = `${this.width}px`;
    canvas.style.height = `${this.height}px`;

    if (this.ctx) {
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }
  }

  private spawnCluster(x: number, y: number, dirX: number, dirY: number, count: number): void {
    const sizes = [5, 8, 11, 14];

    for (let i = 0; i < count; i++) {
      // Organic random scatter — tighter near cursor, occasional outer stray bit-cells
      const angle = Math.random() * Math.PI * 2;
      const spread = Math.pow(Math.random(), 1.35) * 44;
      const rawX = x + Math.cos(angle) * spread - dirX * (Math.random() * 14);
      const rawY = y + Math.sin(angle) * spread - dirY * (Math.random() * 14);

      // Softly snap to tech pixel grid with slight organic offset
      const snappedX = Math.round(rawX / this.gridSnap) * this.gridSnap;
      const snappedY = Math.round(rawY / this.gridSnap) * this.gridSnap;

      const size = sizes[Math.floor(Math.random() * sizes.length)];

      // Subtle random natural drift (gentle trailing + organic floating)
      const driftAngle = Math.random() * Math.PI * 2;
      const driftSpeed = 0.12 + Math.random() * 0.42;
      const vx = Math.cos(driftAngle) * driftSpeed - dirX * (0.15 + Math.random() * 0.35);
      const vy = Math.sin(driftAngle) * driftSpeed - dirY * (0.15 + Math.random() * 0.35) - 0.08;

      this.pixels.push({
        x: snappedX,
        y: snappedY,
        vx,
        vy,
        size,
        alpha: 0.48 + Math.random() * 0.42,
        // Longer, varied trail persistence so pixels linger naturally behind the cursor
        decay: 0.946 + Math.random() * 0.026,
        hollow: Math.random() < 0.34,
        toneIndex: Math.floor(Math.random() * this.darkPalette.length),
        flickerPhase: Math.random() * Math.PI * 2,
        flickerSpeed: 0.08 + Math.random() * 0.16,
      });
    }

    if (this.pixels.length > this.maxPixels) {
      this.pixels.splice(0, this.pixels.length - this.maxPixels);
    }
  }

  private startLoop(): void {
    if (this.active || !this.isEnabled) {
      return;
    }
    this.active = true;
    this.ngZone.runOutsideAngular(() => {
      this.rafId = requestAnimationFrame(this.renderFrame);
    });
  }

  private readonly renderFrame = (): void => {
    if (!this.ctx) {
      this.active = false;
      return;
    }

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const isDark = this.theme.isDark();
    const palette = isDark ? this.darkPalette : this.lightPalette;

    for (let i = this.pixels.length - 1; i >= 0; i--) {
      const p = this.pixels[i];

      // Natural organic drift with gentle damping
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.alpha *= p.decay;
      p.flickerPhase += p.flickerSpeed;

      if (p.alpha < 0.02) {
        this.pixels.splice(i, 1);
        continue;
      }

      // Subtle digital pixel shimmer
      const shimmer = 0.82 + 0.18 * Math.sin(p.flickerPhase);
      const drawAlpha = p.alpha * shimmer * (isDark ? 0.78 : 0.56);
      const rgb = palette[p.toneIndex];
      const rx = Math.round(p.x);
      const ry = Math.round(p.y);

      if (p.hollow) {
        ctx.strokeStyle = `rgba(${rgb}, ${(drawAlpha * 0.95).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.strokeRect(rx + 0.5, ry + 0.5, p.size - 1, p.size - 1);
      } else {
        ctx.fillStyle = `rgba(${rgb}, ${(drawAlpha * 0.52).toFixed(3)})`;
        ctx.fillRect(rx, ry, p.size, p.size);
        ctx.strokeStyle = `rgba(${rgb}, ${(drawAlpha * 0.95).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.strokeRect(rx + 0.5, ry + 0.5, p.size - 1, p.size - 1);
      }
    }

    if (this.pixels.length > 0) {
      this.rafId = requestAnimationFrame(this.renderFrame);
    } else {
      this.active = false;
      this.rafId = null;
    }
  };
}
