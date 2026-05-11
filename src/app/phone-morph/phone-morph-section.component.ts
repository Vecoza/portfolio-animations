import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';

import { PhoneSceneComponent } from './components/phone-scene/phone-scene.component';
import { LiquidRevealComponent } from './components/liquid-reveal/liquid-reveal.component';
import { BrandLockupComponent } from './components/brand-lockup/brand-lockup.component';
import { BrowserWindowComponent } from './components/browser-window/browser-window.component';
import { FooterNoteComponent } from './components/footer-note/footer-note.component';

@Component({
  selector: 'app-phone-morph-section',
  standalone: true,
  imports: [
    CommonModule,
    PhoneSceneComponent,
    LiquidRevealComponent,
    BrandLockupComponent,
    BrowserWindowComponent,
    FooterNoteComponent,
  ],
  templateUrl: './phone-morph-section.component.html',
  styleUrls: ['./phone-morph-section.component.scss'],
})
export class PhoneMorphSectionComponent implements AfterViewInit {
  @ViewChild('sectionRef', { static: true })
  sectionRef!: ElementRef<HTMLElement>;

  progress = 0;

  ngAfterViewInit(): void {
    this.updateProgress();
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onWindowChange(): void {
    this.updateProgress();
  }

  get phonePhase(): number {
  return this.normalizedPhase(this.progress, 0.00, 0.085);
}

get takeoverPhase(): number {
  return this.normalizedPhase(this.progress, 0.02, 0.09);
}

get liquidPhase(): number {
  return this.normalizedPhase(this.progress, 0.09, 0.16);
}

get brandAppearPhase(): number {
  return this.normalizedPhase(this.progress, 0.12, 0.19);
}

get browserPhase(): number {
  return this.normalizedPhase(this.progress, 0.17, 0.24);
}

get browserFullscreenPhase(): number {
  return this.normalizedPhase(this.progress, 0.23, 0.30);
}

get browserContentPhase(): number {
  return this.normalizedPhase(this.progress, 0.30, 1.00);
}

jumpToSection(section: 'projects' | 'about'): void {
  const targets: Record<'projects' | 'about', number> = {
    projects: 0.59,
    about: 0.64,
  };

  this.scrollToOverallProgress(targets[section]);
}

  private scrollToOverallProgress(targetProgress: number): void {
    const el = this.sectionRef.nativeElement;
    const rect = el.getBoundingClientRect();

    const sectionTop = window.scrollY + rect.top;
    const totalScrollable = el.offsetHeight - window.innerHeight;

    const top =
      sectionTop + totalScrollable * this.clamp(targetProgress, 0, 1);

    window.scrollTo({
      top,
      behavior: 'smooth',
    });
  }

  private updateProgress(): void {
    const el = this.sectionRef.nativeElement;
    const rect = el.getBoundingClientRect();
    const sectionHeight = el.offsetHeight;
    const viewportHeight = window.innerHeight;

    const totalScrollable = sectionHeight - viewportHeight;
    const passed = Math.min(Math.max(-rect.top, 0), totalScrollable);

    this.progress = totalScrollable > 0 ? passed / totalScrollable : 0;
  }

  private normalizedPhase(value: number, start: number, end: number): number {
    return this.clamp((value - start) / (end - start), 0, 1);
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
  }
}