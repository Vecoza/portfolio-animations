import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-liquid-reveal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './liquid-reveal.component.html',
  styleUrls: ['./liquid-reveal.component.scss'],
})
export class LiquidRevealComponent {
  @Input() liquidPhase = 0;

  get whiteLiquidStyle(): Record<string, string | number> {
    const appear = this.easeOutCubic(
      this.clamp(this.mapRange(this.liquidPhase, 0.00, 0.26, 0, 1), 0, 1)
    );

    const settle = this.easeInOutCubic(
      this.clamp(this.mapRange(this.liquidPhase, 0.26, 0.58, 0, 1), 0, 1)
    );

    const exit = this.easeInOutCubic(
      this.clamp(this.mapRange(this.liquidPhase, 0.58, 1.00, 0, 1), 0, 1)
    );

    const bodyEnvelope = this.lerp(1, 0.42, exit);
    const dotEnvelope = this.lerp(1, 0.28, exit);

    const core = this.lerp(2, 28, appear) * this.lerp(1, 1.03, settle) * bodyEnvelope;
    const left = this.lerp(1, 16, appear) * this.lerp(1, 0.96, settle) * bodyEnvelope;
    const right = this.lerp(1, 18, appear) * this.lerp(1, 0.98, settle) * bodyEnvelope;
    const bottom = this.lerp(1, 17, appear) * this.lerp(1, 0.95, settle) * bodyEnvelope;
    const top = this.lerp(1, 13, appear) * this.lerp(1, 0.94, settle) * bodyEnvelope;
    const bridge1 = this.lerp(1, 12, appear) * bodyEnvelope;
    const bridge2 = this.lerp(1, 11, appear) * bodyEnvelope;

    const dotA = this.lerp(0.5, 4.8, appear) * dotEnvelope;
    const dotB = this.lerp(0.5, 4.2, appear) * dotEnvelope;
    const dotC = this.lerp(0.5, 3.8, appear) * dotEnvelope;
    const dotD = this.lerp(0.5, 3.4, appear) * dotEnvelope;
    const dotE = this.lerp(0.5, 3.2, appear) * dotEnvelope;
    const dotF = this.lerp(0.5, 2.8, appear) * dotEnvelope;
    const dotG = this.lerp(0.5, 2.6, appear) * dotEnvelope;

    const mask = `
      radial-gradient(circle at 50% 53%, #000 0 ${core}%, transparent ${core + 8}%),
      radial-gradient(circle at 38% 54%, #000 0 ${left}%, transparent ${left + 8}%),
      radial-gradient(circle at 66% 48%, #000 0 ${right}%, transparent ${right + 8}%),
      radial-gradient(circle at 52% 69%, #000 0 ${bottom}%, transparent ${bottom + 8}%),
      radial-gradient(circle at 49% 37%, #000 0 ${top}%, transparent ${top + 8}%),
      radial-gradient(circle at 31% 64%, #000 0 ${bridge1}%, transparent ${bridge1 + 8}%),
      radial-gradient(circle at 72% 61%, #000 0 ${bridge2}%, transparent ${bridge2 + 8}%),

      radial-gradient(circle at 33% 33%, #000 0 ${dotA}%, transparent ${dotA + 4}%),
      radial-gradient(circle at 42% 27%, #000 0 ${dotB}%, transparent ${dotB + 4}%),
      radial-gradient(circle at 58% 26%, #000 0 ${dotC}%, transparent ${dotC + 4}%),
      radial-gradient(circle at 72% 35%, #000 0 ${dotD}%, transparent ${dotD + 4}%),
      radial-gradient(circle at 26% 48%, #000 0 ${dotE}%, transparent ${dotE + 4}%),
      radial-gradient(circle at 77% 51%, #000 0 ${dotF}%, transparent ${dotF + 4}%),
      radial-gradient(circle at 66% 74%, #000 0 ${dotG}%, transparent ${dotG + 4}%)
    `;

    const opacityIn = this.clamp(this.mapRange(this.liquidPhase, 0.00, 0.18, 0, 1), 0, 1);
    const opacityOut = 1 - this.clamp(this.mapRange(this.liquidPhase, 0.70, 1.00, 0, 1), 0, 1);

    const scale = this.lerp(0.82, 1.02, appear) * this.lerp(1, 0.84, exit);
    const pullDown = this.lerp(0, 130, exit);

    return {
      opacity: opacityIn * opacityOut,
      transform: `translateY(${pullDown}px) scale(${scale})`,
      '-webkit-mask-image': mask,
      'mask-image': mask,
    };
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