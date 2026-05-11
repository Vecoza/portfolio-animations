import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { BrowserLikeSectionComponent } from '../browser-like-section/browser-like-section.component';
import { ProjectsShowcaseComponent } from '../projects-showcase/projects-showcase.component';
import { AboutFlowComponent } from '../about-flow/about-flow.component';
import { FooterNoteComponent } from '../footer-note/footer-note.component';

type TechBadge = {
  iconClass: string;
  x: number;
  y: number;
  size: number;
  delay: number;
  rotate: number;
};

@Component({
  selector: 'app-browser-window',
  standalone: true,
  imports: [
    CommonModule,
    BrowserLikeSectionComponent,
    ProjectsShowcaseComponent,
    AboutFlowComponent,
    FooterNoteComponent,
  ],
  templateUrl: './browser-window.component.html',
  styleUrls: ['./browser-window.component.scss'],
})
export class BrowserWindowComponent implements AfterViewInit {
  @Input() progress = 0;
  @Input() browserPhase = 0;
  @Input() browserFullscreenPhase = 0;
  @Input() browserContentPhase = 0;
  @Output() navigateToSection = new EventEmitter<'projects' | 'about'>();

  @ViewChild('sentenceSectionRef', { static: false })
  sentenceSectionRef?: ElementRef<HTMLElement>;

  sentenceViewportProgress = 0;

  readonly techBadges: TechBadge[] = [
    { iconClass: 'devicon-csharp-plain', x: 18, y: 70, size: 74, delay: 0, rotate: -14 },
    { iconClass: 'devicon-dotnetcore-plain', x: 30, y: 58, size: 82, delay: 30, rotate: 10 },
    { iconClass: 'devicon-angularjs-plain', x: 22, y: 34, size: 96, delay: 60, rotate: -8 },
    { iconClass: 'devicon-typescript-plain', x: 42, y: 26, size: 94, delay: 90, rotate: 6 },
    { iconClass: 'devicon-javascript-plain', x: 58, y: 18, size: 100, delay: 120, rotate: -12 },
    { iconClass: 'devicon-html5-plain', x: 70, y: 34, size: 78, delay: 150, rotate: 8 },
    { iconClass: 'devicon-css3-plain', x: 78, y: 58, size: 76, delay: 180, rotate: -10 },
    { iconClass: 'devicon-sass-original', x: 62, y: 72, size: 84, delay: 210, rotate: 10 },
    { iconClass: 'devicon-flutter-plain', x: 44, y: 76, size: 94, delay: 240, rotate: -6 },
    { iconClass: 'devicon-mysql-plain', x: 84, y: 20, size: 78, delay: 270, rotate: 12 },
    { iconClass: 'devicon-postgresql-plain', x: 12, y: 22, size: 104, delay: 300, rotate: -10 },
    { iconClass: 'devicon-redis-plain', x: 86, y: 78, size: 74, delay: 330, rotate: 8 },
    { iconClass: 'devicon-git-plain', x: 10, y: 84, size: 68, delay: 360, rotate: -16 },
    { iconClass: 'devicon-tailwindcss-original', x: 54, y: 52, size: 92, delay: 390, rotate: 14 },
  ];

  private readonly words = ['alive', 'smooth', 'premium', 'playful', 'magnetic'];

  ngAfterViewInit(): void {
    this.updateSentenceViewportProgress();
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onWindowChange(): void {
    this.updateSentenceViewportProgress();
  }

  get browserOpacity(): number {
    return this.clamp(
      this.mapRange(this.browserPhase, 0.00, 0.35, 0, 1),
      0,
      1
    );
  }

  get browserTransform(): string {
    const rise = this.easeInOutCubic(this.browserPhase);
    const full = this.easeInOutCubic(this.browserFullscreenPhase);

    const translateY = this.lerp(46, 0, rise);
    const scale = this.lerp(0.82, 1, rise) * this.lerp(1, 1.01, full);

    return `translate(-50%, ${translateY}%) scale(${scale})`;
  }

  get browserWidth(): string {
    const t = this.easeInOutCubic(this.browserFullscreenPhase);
    const start = Math.min(1120, window.innerWidth - 48);
    const end = window.innerWidth;
    return `${this.lerp(start, end, t)}px`;
  }

  get browserHeight(): string {
    const t = this.easeInOutCubic(this.browserFullscreenPhase);
    const start = Math.min(window.innerHeight * 0.76, 860);
    const end = window.innerHeight;
    return `${this.lerp(start, end, t)}px`;
  }

  get browserLeft(): string {
    return '50%';
  }

  get browserBottom(): string {
    const t = this.easeInOutCubic(this.browserFullscreenPhase);
    return `${this.lerp(-8, 0, t)}vh`;
  }

  get browserRadius(): string {
    const t = this.easeInOutCubic(this.browserFullscreenPhase);
    const r = this.lerp(24, 0, t);
    return `${r}px ${r}px 0 0`;
  }

  get browserShadow(): string {
    const t = this.easeInOutCubic(this.browserFullscreenPhase);
    const alpha = this.lerp(0.20, 0.00, t);
    const alpha2 = this.lerp(0.10, 0.00, t);
    return `0 40px 120px rgba(0, 0, 0, ${alpha}), 0 8px 30px rgba(0, 0, 0, ${alpha2})`;
  }

  get techCloudOpacity(): number {
    const fadeIn = this.clamp(
      this.mapRange(this.browserFullscreenPhase, 0.00, 0.16, 0, 1),
      0,
      1
    );
    const fadeOut =
      1 -
      this.clamp(
        this.mapRange(this.browserFullscreenPhase, 0.82, 1.00, 0, 1),
        0,
        1
      );

    return fadeIn * fadeOut;
  }

  get mainContentOpacity(): number {
    return this.clamp(
      this.mapRange(this.browserContentPhase, 0.00, 0.025, 0, 1),
      0,
      1
    );
  }

  get mainContentTransform(): string {
    const t = this.clamp(
      this.mapRange(this.browserContentPhase, 0.00, 0.025, 0, 1),
      0,
      1
    );
    const y = this.lerp(22, 0, t);
    const scale = this.lerp(0.985, 1, t);
    return `translateY(${y}px) scale(${scale})`;
  }

  get browserContentTransform(): string {
    const move = this.clamp(
      this.mapRange(this.browserContentPhase, 0.00, 1.00, 0, 1),
      0,
      1
    );

    const easedMove = this.easeInOutCubic(move);
    const translate = this.lerp(0, -700, easedMove);

    return `translateY(${translate}vh)`;
  }

  requestSection(section: 'projects' | 'about'): void {
    this.navigateToSection.emit(section);
  }

  get wordStackTransform(): string {
    const t = this.clamp(this.sentenceViewportProgress * 0.6, 0, 0.999);
    const index = Math.floor(t * this.words.length);
    return `translateY(-${index}em)`;
  }

  techBadgeTransform(badge: TechBadge): string {
    const t = this.easeInOutCubic(this.browserFullscreenPhase);

    const moveX = Math.sin((badge.x + badge.delay) * 0.08) * 140 * t;
    const moveY = this.lerp(100, -180 - badge.y * 1.4, t);
    const rotate = badge.rotate * t;
    const scale = this.lerp(0.7, 1.08, t);

    return `translate(${moveX}px, ${moveY}px) rotate(${rotate}deg) scale(${scale})`;
  }

  private updateSentenceViewportProgress(): void {
    const el = this.sentenceSectionRef?.nativeElement;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    const start = viewportHeight * 0.80;
    const end = viewportHeight * 0.20;

    const raw = (start - rect.top) / (start - end);
    this.sentenceViewportProgress = this.clamp(raw, 0, 1);
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
  }

  private lerp(start: number, end: number, t: number): number {
    return start + (end - start) * t;
  }

  private easeInOutCubic(t: number): number {
    return t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  private mapRange(
    value: number,
    inMin: number,
    inMax: number,
    outMin: number,
    outMax: number
  ): number {
    const normalized = this.clamp((value - inMin) / (inMax - inMin), 0, 1);
    return outMin + (outMax - outMin) * normalized;
  }
}