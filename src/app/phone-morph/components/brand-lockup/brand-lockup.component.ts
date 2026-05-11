import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-brand-lockup',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './brand-lockup.component.html',
  styleUrls: ['./brand-lockup.component.scss'],
})
export class BrandLockupComponent {
  @Input() brandAppearPhase = 0;
  @Input() browserPhase = 0;

  get brandStageOpacity(): number {
    const appear = this.clamp(this.mapRange(this.brandAppearPhase, 0.00, 0.32, 0, 1), 0, 1);
    const disappear = 1 - this.clamp(this.mapRange(this.browserPhase, 0.16, 0.88, 0, 1), 0, 1);
    return appear * disappear;
  }

  get brandOpacity(): number {
    const appear = this.clamp(this.mapRange(this.brandAppearPhase, 0.10, 0.42, 0, 1), 0, 1);
    const disappear = 1 - this.clamp(this.mapRange(this.browserPhase, 0.18, 0.86, 0, 1), 0, 1);
    return appear * disappear;
  }

  get brandTransform(): string {
    const appear = this.easeOutCubic(
      this.clamp(this.mapRange(this.brandAppearPhase, 0.00, 0.42, 0, 1), 0, 1)
    );

    const pull = this.easeInOutCubic(
      this.clamp(this.mapRange(this.browserPhase, 0.12, 0.88, 0, 1), 0, 1)
    );

    const x = -50;
    const startY = 26;
    const settleY = 0;
    const pullY = 155;

    const y = this.lerp(startY, settleY, appear) + this.lerp(0, pullY, pull);
    const scale = this.lerp(0.78, 1, appear) * this.lerp(1, 0.72, pull);

    return `translate(${x}%, calc(-50% + ${y}px)) scale(${scale})`;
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