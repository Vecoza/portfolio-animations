import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-footer-note',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer-note.component.html',
  styleUrls: ['./footer-note.component.scss'],
})
export class FooterNoteComponent implements AfterViewInit {
  @ViewChild('footerRef', { static: true })
  footerRef!: ElementRef<HTMLElement>;

  progress = 0;

  ngAfterViewInit(): void {
    this.updateProgress();
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onWindowChange(): void {
    this.updateProgress();
  }

  get footerOpacity(): number {
    return this.clamp(this.progress * 1.35, 0, 1);
  }

  get footerTransform(): string {
    const eased = this.easeOutCubic(this.progress);
    const y = this.lerp(16, -8, eased);
    const scale = this.lerp(0.985, 1, eased);
    return `translateY(${y}px) scale(${scale})`;
  }

  private updateProgress(): void {
    const el = this.footerRef.nativeElement;
    const rect = el.getBoundingClientRect();
    const viewport = window.innerHeight;

    const start = viewport * 1.08;
    const end = viewport * 0.58;

    const raw = (start - rect.top) / (start - end);
    this.progress = this.clamp(raw, 0, 1);
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
  }

  private lerp(start: number, end: number, t: number): number {
    return start + (end - start) * t;
  }

  private easeOutCubic(t: number): number {
    return 1 - Math.pow(1 - t, 3);
  }
}