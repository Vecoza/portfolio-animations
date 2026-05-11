import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-phone-scene',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './phone-scene.component.html',
  styleUrls: ['./phone-scene.component.scss'],
})
export class PhoneSceneComponent implements OnInit {
  @Input() progress = 0;
  @Input() phonePhase = 0;
  @Input() takeoverPhase = 0;

  introTime = 0;

  ngOnInit(): void {
    setTimeout(() => {
      this.introTime = 1;
    }, 80);
  }

  get sceneBgOpacity(): number {
    return this.easeInOutCubic(this.takeoverPhase);
  }

  get sceneBgTransform(): string {
    const t = this.easeInOutCubic(this.takeoverPhase);
    return `scale(${this.lerp(0.92, 1.02, t)})`;
  }

  // Sve što je prije koristilo globalni progress za intro/phone dio
  // sada koristi phonePhase, tako da isti vizuelni efekat
  // traži manje fizičkog scrolla.

 get screenMessageOpacity(): number {
  return this.clamp(
    this.mapRange(this.phonePhase, 0.10, 0.28, 1, 0),
    0,
    1
  );
}

get screenMessageTransform(): string {
  const t = this.clamp(
    this.mapRange(this.phonePhase, 0.10, 0.28, 0, 1),
    0,
    1
  );

  const y = this.lerp(0, -20, t);
  return `translateY(${y}px)`;
}


 get introOpacity(): number {
  return this.clamp(
    this.mapRange(this.phonePhase, 0.16, 0.46, 1, 0),
    0,
    1
  );
}
get introTransform(): string {
  const t = this.clamp(
    this.mapRange(this.phonePhase, 0.16, 0.46, 0, 1),
    0,
    1
  );
  const y = this.lerp(0, -16, t);
  return `translateX(-50%) translateY(${y}px)`;
}

  get helloOpacity(): number {
    return (
      this.clamp(this.mapRange(this.introTime, 0.00, 0.42, 0, 1), 0, 1) *
      this.introOpacity
    );
  }

  get helloTransform(): string {
    const t = this.clamp(this.mapRange(this.introTime, 0.00, 0.42, 0, 1), 0, 1);
    const y = this.lerp(26, 0, t);
    const scale = this.lerp(0.88, 1, t);
    return `translateY(${y}px) scale(${scale})`;
  }

  get decisionOpacity(): number {
    return (
      this.clamp(this.mapRange(this.introTime, 0.38, 0.88, 0, 1), 0, 1) *
      this.introOpacity
    );
  }

  get decisionTransform(): string {
    const t = this.clamp(this.mapRange(this.introTime, 0.38, 0.88, 0, 1), 0, 1);
    const y = this.lerp(20, 0, t);
    return `translateY(${y}px)`;
  }

  get scrollPromptOpacity(): number {
    return (
      this.clamp(this.mapRange(this.introTime, 0.38, 0.88, 0, 1), 0, 1) *
      this.introOpacity
    );
  }

  get scrollPromptTransform(): string {
    const t = this.clamp(this.mapRange(this.introTime, 0.38, 0.88, 0, 1), 0, 1);
    const y = this.lerp(20, 0, t);
    return `translateX(-50%) translateY(${y}px)`;
  }

  get phoneIntroOpacity(): number {
    return 1;
  }

get delayedPhonePhase(): number {
  return this.clamp(
    this.mapRange(this.phonePhase, 0.00, 0.72, 0, 1),
    0,
    1
  );
}

  get phoneTransform(): string {
    const t = this.easeInOutCubic(this.delayedPhonePhase);
    const scale = this.lerp(0.82, 5.2, t);
    const rotate = this.lerp(0, 90, t);
    const x = -50;
    const y = this.lerp(-50, -44, t);

    return `translate(${x}%, ${y}%) rotate(${rotate}deg) scale(${scale})`;
  }

get phoneChromeOpacity(): number {
  return this.clamp(
    this.mapRange(this.phonePhase, 0.54, 0.92, 1, 0),
    0,
    1
  );
}
  get screenBgTransform(): string {
    const t = this.easeInOutCubic(this.delayedPhonePhase);
    return `scale(${this.lerp(1, 1.42, t)})`;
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