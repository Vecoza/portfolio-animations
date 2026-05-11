import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Output,
  ViewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-experience',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="overlay">
      <audio #audioRef preload="auto">
        <source src="assets/audio/funny-contact.mp3" type="audio/mpeg" />
      </audio>

      <button class="back-btn" type="button" (click)="close()">
        ← Back
      </button>

      <div class="content">
        <div class="card">
          <p class="eyebrow">Contact experience</p>

          <h2 class="headline">
            Did my code turn you on?
          </h2>

          <p class="subline">
            &lt; let’s build your dream site /&gt;
          </p>

          <div class="form-grid">
            <input
              [(ngModel)]="form.name"
              type="text"
              placeholder="Your name"
            />

            <input
              [(ngModel)]="form.email"
              type="email"
              placeholder="Your email"
            />

            <input
              [(ngModel)]="form.company"
              type="text"
              placeholder="Company / brand"
            />

            <input
              [(ngModel)]="form.subject"
              type="text"
              placeholder="Subject"
            />

            <textarea
              [(ngModel)]="form.message"
              rows="6"
              placeholder="Tell me what you want to build">
            </textarea>
          </div>

          <div class="actions">
            <button class="submit-btn" type="button" (click)="submit()">
              Let’s connect
            </button>
          </div>
        </div>

        <div class="dancer-wrap" aria-hidden="true">
          <div class="dancer">
            <div class="dancer-shadow"></div>

            <div class="torso-group">
              <div class="head">
                <div class="face">
                  <span class="eye left"></span>
                  <span class="eye right"></span>
                  <span class="mouth"></span>
                </div>
              </div>

              <div class="torso"></div>

              <div class="arm left">
                <span class="forearm"></span>
              </div>

              <div class="arm right">
                <span class="forearm"></span>
              </div>
            </div>

            <div class="leg left">
              <span class="calf"></span>
            </div>

            <div class="leg right">
              <span class="calf"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      position: fixed;
      inset: 0;
      z-index: 60;
      display: block;
    }

    .overlay {
      position: absolute;
      inset: 0;
      overflow: hidden;
      background:
        radial-gradient(circle at 18% 20%, rgba(124,106,247,0.14), transparent 24%),
        radial-gradient(circle at 82% 78%, rgba(245,102,79,0.14), transparent 24%),
        linear-gradient(180deg, #ffffff 0%, #f7f3ff 100%);
      animation: overlayIn 480ms cubic-bezier(.22,1,.36,1);
    }

    .back-btn {
      position: absolute;
      top: 20px;
      left: 20px;
      z-index: 3;
      height: 42px;
      padding: 0 16px;
      border: none;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.08);
      color: #171717;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: transform 180ms ease, background 180ms ease;
    }

    .back-btn:hover {
      transform: translateY(-1px);
      background: rgba(0, 0, 0, 0.12);
    }

    .content {
      min-height: 100%;
      display: grid;
      place-items: center;
      padding: 28px;
    }

    .card {
      position: relative;
      z-index: 2;
      width: min(760px, 100%);
      background: rgba(255,255,255,0.82);
      backdrop-filter: blur(14px);
      border: 1px solid rgba(0,0,0,0.06);
      border-radius: 28px;
      padding: 30px;
      box-shadow:
        0 24px 80px rgba(0,0,0,0.10),
        inset 0 1px 0 rgba(255,255,255,0.9);
      animation: cardIn 600ms cubic-bezier(.22,1,.36,1);
    }

    .eyebrow {
      font-family: var(--f-mono, monospace);
      font-size: 12px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #6b5cff;
      margin-bottom: 12px;
    }

    .headline {
      font-family: var(--f-display, sans-serif);
      font-size: clamp(34px, 5vw, 64px);
      font-weight: 800;
      letter-spacing: -0.04em;
      line-height: 1.02;
      color: #151515;
      margin-bottom: 10px;
      max-width: 12ch;
    }

    .subline {
      font-family: var(--f-mono, monospace);
      font-size: 14px;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: #6b5cff;
      margin-bottom: 26px;
    }

    .form-grid {
      display: grid;
      gap: 14px;
    }

    input,
    textarea {
      width: 100%;
      border: 1px solid rgba(0,0,0,0.08);
      border-radius: 18px;
      padding: 16px 18px;
      font-size: 15px;
      color: #171717;
      background: #fff;
      outline: none;
      transition: border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease;
    }

    input:focus,
    textarea:focus {
      border-color: rgba(107,92,255,0.4);
      box-shadow: 0 0 0 4px rgba(107,92,255,0.08);
      transform: translateY(-1px);
    }

    textarea {
      resize: vertical;
      min-height: 150px;
    }

    .actions {
      display: flex;
      justify-content: flex-start;
      margin-top: 18px;
    }

    .submit-btn {
      height: 52px;
      padding: 0 22px;
      border: none;
      border-radius: 999px;
      background: #171717;
      color: #fff;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      transition: transform 180ms ease, box-shadow 180ms ease;
    }

    .submit-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 10px 24px rgba(0,0,0,0.14);
    }

    .dancer-wrap {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 20px;
      display: flex;
      justify-content: center;
      pointer-events: none;
      z-index: 1;
    }

    .dancer {
      position: relative;
      width: 170px;
      height: 210px;
      animation:
        dancerBounce 1s ease-in-out infinite,
        dancerSlide 2.4s ease-in-out infinite;
      transform-origin: center bottom;
    }

    .dancer-shadow {
      position: absolute;
      left: 50%;
      bottom: 8px;
      width: 84px;
      height: 18px;
      border-radius: 50%;
      background: rgba(0,0,0,0.12);
      filter: blur(6px);
      transform: translateX(-50%);
      animation: shadowPulse 1s ease-in-out infinite;
    }

    .torso-group {
      position: absolute;
      left: 50%;
      top: 24px;
      width: 110px;
      height: 116px;
      transform: translateX(-50%);
      animation: torsoGroove 1s ease-in-out infinite;
      transform-origin: center bottom;
    }

    .head {
      position: absolute;
      top: 0;
      left: 50%;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: linear-gradient(180deg, #1f1f25 0%, #101015 100%);
      transform: translateX(-50%);
      box-shadow: 0 8px 18px rgba(0,0,0,0.16);
    }

    .face {
      position: absolute;
      inset: 0;
    }

    .eye {
      position: absolute;
      top: 15px;
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: #fff;
    }

    .eye.left {
      left: 13px;
    }

    .eye.right {
      right: 13px;
    }

    .mouth {
      position: absolute;
      left: 50%;
      bottom: 11px;
      width: 14px;
      height: 6px;
      border-bottom: 2px solid #fff;
      border-radius: 0 0 10px 10px;
      transform: translateX(-50%);
    }

    .torso {
      position: absolute;
      top: 38px;
      left: 50%;
      width: 56px;
      height: 68px;
      border-radius: 20px 20px 24px 24px;
      background: linear-gradient(180deg, #7c6af7 0%, #5b49e7 100%);
      transform: translateX(-50%);
      box-shadow: 0 12px 26px rgba(92,73,231,0.22);
    }

    .arm {
      position: absolute;
      top: 46px;
      width: 14px;
      height: 52px;
      border-radius: 999px;
      background: #1d1d24;
      transform-origin: top center;
    }

    .arm.left {
      left: 10px;
      animation: armLeftDance 0.65s ease-in-out infinite alternate;
    }

    .arm.right {
      right: 10px;
      animation: armRightDance 0.65s ease-in-out infinite alternate;
    }

    .forearm {
      position: absolute;
      left: 50%;
      top: 34px;
      width: 12px;
      height: 42px;
      border-radius: 999px;
      background: #1d1d24;
      transform: translateX(-50%);
      transform-origin: top center;
    }

    .arm.left .forearm {
      animation: forearmLeftDance 0.65s ease-in-out infinite alternate;
    }

    .arm.right .forearm {
      animation: forearmRightDance 0.65s ease-in-out infinite alternate;
    }

    .leg {
      position: absolute;
      top: 118px;
      width: 16px;
      height: 56px;
      border-radius: 999px;
      background: #1d1d24;
      transform-origin: top center;
    }

    .leg.left {
      left: 58px;
      animation: legLeftDance 0.8s ease-in-out infinite alternate;
    }

    .leg.right {
      right: 58px;
      animation: legRightDance 0.8s ease-in-out infinite alternate;
    }

    .calf {
      position: absolute;
      left: 50%;
      top: 38px;
      width: 14px;
      height: 52px;
      border-radius: 999px;
      background: #1d1d24;
      transform: translateX(-50%);
      transform-origin: top center;
    }

    .leg.left .calf {
      animation: calfLeftDance 0.8s ease-in-out infinite alternate;
    }

    .leg.right .calf {
      animation: calfRightDance 0.8s ease-in-out infinite alternate;
    }

    @keyframes overlayIn {
      from {
        opacity: 0;
        transform: scale(0.98);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    @keyframes cardIn {
      from {
        opacity: 0;
        transform: translateY(26px) scale(0.98);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    @keyframes dancerBounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    @keyframes dancerSlide {
      0%, 100% { margin-left: -18px; }
      25% { margin-left: 22px; }
      50% { margin-left: -8px; }
      75% { margin-left: 26px; }
    }

    @keyframes shadowPulse {
      0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.18; }
      50% { transform: translateX(-50%) scale(0.84); opacity: 0.10; }
    }

    @keyframes torsoGroove {
      0%, 100% { transform: translateX(-50%) rotate(-4deg); }
      25% { transform: translateX(-50%) rotate(7deg); }
      50% { transform: translateX(-50%) rotate(-8deg); }
      75% { transform: translateX(-50%) rotate(5deg); }
    }

    @keyframes armLeftDance {
      from { transform: rotate(48deg); }
      to { transform: rotate(-22deg); }
    }

    @keyframes armRightDance {
      from { transform: rotate(-52deg); }
      to { transform: rotate(26deg); }
    }

    @keyframes forearmLeftDance {
      from { transform: translateX(-50%) rotate(-20deg); }
      to { transform: translateX(-50%) rotate(42deg); }
    }

    @keyframes forearmRightDance {
      from { transform: translateX(-50%) rotate(24deg); }
      to { transform: translateX(-50%) rotate(-40deg); }
    }

    @keyframes legLeftDance {
      from { transform: rotate(20deg); }
      to { transform: rotate(-18deg); }
    }

    @keyframes legRightDance {
      from { transform: rotate(-20deg); }
      to { transform: rotate(18deg); }
    }

    @keyframes calfLeftDance {
      from { transform: translateX(-50%) rotate(18deg); }
      to { transform: translateX(-50%) rotate(-12deg); }
    }

    @keyframes calfRightDance {
      from { transform: translateX(-50%) rotate(-18deg); }
      to { transform: translateX(-50%) rotate(12deg); }
    }

    @media (max-width: 768px) {
      .content {
        padding: 16px;
      }

      .card {
        padding: 22px;
        border-radius: 22px;
      }

      .headline {
        max-width: none;
        font-size: clamp(28px, 9vw, 44px);
      }

      .subline {
        font-size: 12px;
        letter-spacing: 0.12em;
      }

      .dancer {
        transform: scale(0.82);
        transform-origin: center bottom;
      }
    }
  `],
})
export class ContactExperienceComponent implements AfterViewInit {
  @ViewChild('audioRef') audioRef!: ElementRef<HTMLAudioElement>;
  @Output() closed = new EventEmitter<void>();
  @Output() submitted = new EventEmitter<{
    name: string;
    email: string;
    company: string;
    subject: string;
    message: string;
  }>();

  form = {
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  };

  ngAfterViewInit(): void {
    // left intentionally empty; call startMusic() from the click that opens this screen
  }

  startMusic(): void {
    const audio = this.audioRef?.nativeElement;
    if (!audio) return;

    audio.pause();
    audio.currentTime = 0;
    audio.loop = false;
    audio.volume = 0.7;

    audio.play().catch(() => {
      console.warn('Audio playback was blocked by the browser.');
    });
  }

  close(): void {
    const audio = this.audioRef?.nativeElement;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }

    this.closed.emit();
  }

  submit(): void {
    this.submitted.emit({ ...this.form });
  }
}