import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  ViewChild,
} from '@angular/core';

type AboutStep = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  badge: string;
  statLabel: string;
  statValue: string;
};

@Component({
  selector: 'app-about-flow',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-flow.component.html',
  styleUrls: ['./about-flow.component.scss'],
})
export class AboutFlowComponent implements AfterViewInit {
  @ViewChild('sectionRef', { static: true })
  sectionRef!: ElementRef<HTMLElement>;

  progress = 0;

  readonly steps: AboutStep[] = [
    {
      id: 'frontend',
      eyebrow: '01 — Frontend first',
      title: 'I design interfaces that feel clear and intuitive.',
      body:
        'I am a frontend-focused software developer who enjoys building modern web applications with Angular, TypeScript, HTML, and CSS, and turning complex ideas into responsive, user-friendly experiences.',
      badge: 'UI / UX Focus',
      statValue: 'Frontend',
      statLabel: 'Angular, TypeScript, HTML, CSS, SCSS',
    },
    {
      id: 'fullstack',
      eyebrow: '02 — Full-stack capable',
      title: 'I connect polished frontends with solid backend systems.',
      body:
        'Through internship work and projects, I gained practical experience with .NET Core, ASP.NET Web API, REST APIs, databases, frontend-backend communication, debugging, testing, and maintainable architecture.',
      badge: 'APIs / Backend',
      statValue: 'Full-stack',
      statLabel: '.NET Core, Web API, MySQL, PostgreSQL, Git',
    },
    {
      id: 'products',
      eyebrow: '03 — Product systems',
      title: 'I build real product flows, not just isolated pages.',
      body:
        'My work includes booking platforms, ordering systems, payments, notifications, recommendations, real-time application logic, and admin workflows across projects like ZenFood, VolanGO, and RoomWise.',
      badge: 'Systems Thinking',
      statValue: 'Products',
      statLabel: 'Bookings, payments, real-time features, recommendations',
    },
    {
      id: 'growth',
      eyebrow: '04 — Continuous growth',
      title: 'I keep expanding my range while staying product-minded.',
      body:
        'My education and projects reflect a broad technical base across web development, mobile development with Flutter, game development with Unity, databases, IoT, and software engineering fundamentals.',
      badge: 'Learning / Growth',
      statValue: 'Always learning',
      statLabel: 'Web, mobile, game dev, databases, IoT',
    },
  ];

  ngAfterViewInit(): void {
    this.updateProgress();
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onWindowChange(): void {
    this.updateProgress();
  }

  get activeIndex(): number {
    const idx = Math.min(
      this.steps.length - 1,
      Math.floor(this.progress * this.steps.length)
    );
    return idx;
  }

  get activeStep(): AboutStep {
    return this.steps[this.activeIndex];
  }

  get progressPercent(): number {
    return this.progress * 100;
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
}