import {
  Component,
  OnDestroy,
  HostListener,
  ElementRef,
  ViewChild,
  AfterViewInit
} from '@angular/core';
import { CommonModule } from '@angular/common';


import { PhoneMorphSectionComponent } from "./phone-morph/phone-morph-section.component";
import { RouterOutlet } from '@angular/router';


interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  baseAlpha: number;
  phase: number;
  speed: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,

    PhoneMorphSectionComponent,
    RouterOutlet
],
  template: `
    <canvas #canvas class="particle-canvas"></canvas>

    <!-- <app-nav></app-nav> -->

    <main>

      <!-- <app-phone-morph/> -->
      <!-- <app-phone-morph-section/> GLAVNII -->
      
      <router-outlet/>

      <!-- <app-phone-morph/> -->
    
      <!-- <app-phone-zoom/> -->
      <!-- <app-hero></app-hero>
      <app-selected-work></app-selected-work>
      <app-how-i-build></app-how-i-build>
      <app-journey></app-journey>
      <app-stack></app-stack>
      <app-contact></app-contact> -->
    </main>

    <div class="grain" aria-hidden="true"></div>
  `,
  styles: [`
    main {
      position: relative;
    }

    .particle-canvas {
      position: fixed;
      inset: 0;
      z-index: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      opacity: 0.42;
    }

    .grain {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 200;
      opacity: .01;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
      background-size: 220px;
    }

    @media (max-width: 640px) {
      .particle-canvas {
        opacity: 0.26;
      }

      .grain {
        opacity: .006;
      }
    }
  `]
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  private scrollY = 0;
  private rafId = 0;
  private particles: Particle[] = [];
  private ctx!: CanvasRenderingContext2D;
  private W = 0;
  private H = 0;

  ngAfterViewInit() {
    const c = this.canvasRef.nativeElement;
    this.ctx = c.getContext('2d')!;
    this.onResize();
    this.spawnParticles();
    this.loop();
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.rafId);
  }

  @HostListener('window:resize')
  onResize() {
    const c = this.canvasRef.nativeElement;
    this.W = c.width = window.innerWidth;
    this.H = c.height = window.innerHeight;
    this.spawnParticles();
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrollY = window.scrollY;
  }

  private spawnParticles() {
    const n = Math.min(Math.floor((this.W * this.H) / 9000), 90);

    this.particles = Array.from({ length: n }, () => {
      const r = Math.random() * 1.2 + 0.2;

      return {
        x: Math.random() * this.W,
        y: Math.random() * this.H,
        vx: (Math.random() - 0.5) * 0.03,
        vy: (Math.random() - 0.5) * 0.03,
        r,
        baseAlpha: Math.random() * 0.16 + 0.03,
        alpha: 0,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.006 + 0.002
      };
    });
  }

  private loop() {
    const tick = () => {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.W, this.H);

      const scrollFrac =
        this.scrollY / Math.max(document.body.scrollHeight - this.H, 1);

      const blobY1 = this.H * 0.22 - scrollFrac * 120;
      const blobY2 = this.H * 0.76 + scrollFrac * 80;

      const g1 = ctx.createRadialGradient(
        this.W * 0.72,
        blobY1,
        0,
        this.W * 0.72,
        blobY1,
        320
      );
      g1.addColorStop(0, 'rgba(124,106,247,0.022)');
      g1.addColorStop(1, 'transparent');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, this.W, this.H);

      const g2 = ctx.createRadialGradient(
        this.W * 0.18,
        blobY2,
        0,
        this.W * 0.18,
        blobY2,
        220
      );
      g2.addColorStop(0, 'rgba(106,247,200,0.014)');
      g2.addColorStop(1, 'transparent');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, this.W, this.H);

      for (const p of this.particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = this.W;
        if (p.x > this.W) p.x = 0;
        if (p.y < 0) p.y = this.H;
        if (p.y > this.H) p.y = 0;

        p.phase += p.speed;
        p.alpha = p.baseAlpha + Math.sin(p.phase) * 0.03;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226,226,238,${Math.max(p.alpha, 0.015)})`;
        ctx.fill();
      }

      this.rafId = requestAnimationFrame(tick);
    };

    tick();
  }
}