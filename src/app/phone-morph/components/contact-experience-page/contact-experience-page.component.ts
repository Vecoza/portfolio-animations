import { CommonModule, Location } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-experience-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-experience-page.component.html',
  styleUrls: ['./contact-experience-page.component.scss'],
})
export class ContactExperiencePageComponent implements AfterViewInit {
  @ViewChild('audioRef') audioRef!: ElementRef<HTMLAudioElement>;

  form = {
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  };

  constructor(private location: Location) {}

  ngAfterViewInit(): void {
    this.startMusic();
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

  goBack(): void {
    const audio = this.audioRef?.nativeElement;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }

    this.location.back();
  }

  submit(): void {
    console.log(this.form);
  }
}