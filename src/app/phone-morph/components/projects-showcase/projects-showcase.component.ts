import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
} from '@angular/core';

type ShowcaseItem =
  | {
      id: string;
      kind: 'hybrid';
      title: string;
      subtitle: string;
      shortDescription: string;
      fullDescription: string;
      technologies: string[];
      githubUrl: string;
    }
  | {
      id: string;
      kind: 'project';
      title: string;
      subtitle: string;
      shortDescription: string;
      fullDescription: string;
      technologies: string[];
      images: string[];
      githubUrl: string;
    };

@Component({
  selector: 'app-projects-showcase',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects-showcase.component.html',
  styleUrls: ['./projects-showcase.component.scss'],
})
export class ProjectsShowcaseComponent implements AfterViewInit, OnDestroy {
  @ViewChild('sectionRef', { static: true })
  sectionRef!: ElementRef<HTMLElement>;

  @ViewChild('detailsDialog')
  detailsDialog!: ElementRef<HTMLDialogElement>;

  @ViewChild('visualRef', { static: false })
  visualRef?: ElementRef<HTMLElement>;

  activeIndex = 0;
  selectedItem: ShowcaseItem | null = null;
  galleryScrollProgress = 0;
  galleryFrame = 0;

  private intervalId: ReturnType<typeof setInterval> | null = null;
  private isVisible = false;
  private observer?: IntersectionObserver;

  readonly items: ShowcaseItem[] = [
    {
      id: 'zendev-zenfood',
      kind: 'hybrid',
      title: 'ZenDev × ZenFood',
      subtitle: 'Internship Experience + Food Ordering Product',
      shortDescription:
        'Internship experience connected to a real-time food ordering product built with Angular, .NET Core, SignalR, authentication, and responsive UI.',
      fullDescription:
        'ZenDev gave me practical full-stack experience in Angular and .NET Core, working on maintainable architecture, APIs, integrations, databases, debugging, testing, and collaboration. ZenFood connects naturally to that experience as a real-time food ordering product using Angular, .NET Core, SignalR, JWT, Google OAuth, and responsive UI patterns.',
      technologies: ['Angular', '.NET Core', 'SignalR', 'JWT', 'Google OAuth', 'REST APIs'],
      githubUrl: 'https://github.com/Vecoza',
    },
    {
      id: 'volango',
      kind: 'project',
      title: 'VolanGO',
      subtitle: 'Vehicle Management Platform',
      shortDescription:
        'A full-stack rent-a-car system covering search, reservations, payments, notifications, and support workflows.',
      fullDescription:
        'VolanGO is a vehicle management and rent-a-car platform built with ASP.NET Core, Angular, and PostgreSQL. It includes booking flow, filtering by availability, reservation management, Stripe payments, SendGrid and Twilio notifications, and support features like damage reports, reviews, and invoicing.',
      technologies: ['ASP.NET Core', 'Angular', 'PostgreSQL', 'Stripe', 'SendGrid', 'Twilio'],
      images: [
        'assets/projects/volango/01.png',
        'assets/projects/volango/02.png',
        'assets/projects/volango/03.png',
        'assets/projects/volango/01.png',
        'assets/projects/volango/02.png',
        'assets/projects/volango/03.png',
      ],
      githubUrl: 'https://github.com/Vecoza',
    },
    {
      id: 'roomwise',
      kind: 'project',
      title: 'RoomWise',
      subtitle: 'Hotel Booking & Management System',
      shortDescription:
        'A hotel booking platform with user and admin flows, payment concepts, scalable architecture, and AI recommendations.',
      fullDescription:
        'RoomWise is a hotel booking and management system with separate experiences for users and admins. It includes payment-related concepts, recommendation features, scalable backend design, and an ML.NET recommendation system that suggests rooms based on user preferences and booking history.',
      technologies: ['.NET', 'ML.NET', 'Booking Flow', 'Admin System', 'Recommendations'],
      images: [
        'assets/projects/roomwise/01.png',
        'assets/projects/roomwise/02.png',
        'assets/projects/roomwise/03.png',
        'assets/projects/roomwise/04.png',
        'assets/projects/roomwise/05.png',
        'assets/projects/roomwise/01.png',
        'assets/projects/roomwise/02.png',
        'assets/projects/roomwise/03.png',
        'assets/projects/roomwise/04.png',
        'assets/projects/roomwise/05.png',
      ],
      githubUrl: 'https://github.com/Vecoza',
    },
    {
      id: 'zombiesurvival',
      kind: 'project',
      title: 'ZombieSurvival',
      subtitle: 'Unity Game Project',
      shortDescription:
        'A survival game focused on player mechanics, enemy AI, gameplay systems, and object-oriented game logic.',
      fullDescription:
        'ZombieSurvival is a Unity and C# game project where the focus was on gameplay mechanics, enemy AI, and overall game logic. It was also a strong exercise in object-oriented thinking and system design within a game development context.',
      technologies: ['Unity', 'C#', 'Game Logic', 'Enemy AI', 'OOP'],
      images: [
        'assets/projects/zombiesurvival/01.jpeg',
        'assets/projects/zombiesurvival/02.jpeg',
        'assets/projects/zombiesurvival/03.jpeg',
        'assets/projects/zombiesurvival/04.jpeg',
        'assets/projects/zombiesurvival/01.jpeg',
        'assets/projects/zombiesurvival/02.jpeg',
        'assets/projects/zombiesurvival/03.jpeg',
        'assets/projects/zombiesurvival/04.jpeg',
      ],
      githubUrl: 'https://github.com/Vecoza',
    },
  ];

  ngAfterViewInit(): void {
    this.setupObserver();
    this.startAutoSwitch();
    this.updateGalleryProgress();
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
    this.observer?.disconnect();
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onWindowChange(): void {
    this.updateGalleryProgress();
  }

  get activeItem(): ShowcaseItem {
    return this.items[this.activeIndex];
  }

  get activeImages(): string[] {
    return this.activeItem.kind === 'project' ? this.activeItem.images : [];
  }

  get displayIndex(): string {
    const n = this.activeIndex + 1;
    return n < 10 ? `0${n}` : `${n}`;
  }

  setActiveIndex(index: number): void {
    this.activeIndex = index;
    this.galleryScrollProgress = 0;
    this.galleryFrame = 0;
  }

  nextProject(): void {
    this.activeIndex = (this.activeIndex + 1) % this.items.length;
    this.galleryScrollProgress = 0;
    this.galleryFrame = 0;
  }

  openItem(item: ShowcaseItem): void {
    this.selectedItem = item;
    const dialog = this.detailsDialog?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  closeItem(): void {
    this.selectedItem = null;
    const dialog = this.detailsDialog?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    }
  }

  getImageTransform(index: number): string {
    const relative = index - this.galleryFrame;

    if (relative < 0) {
      return `translate(160px, 24px) rotate(8deg) scale(0.86)`;
    }

    const xMap = [0, 34, 68, 102, 136];
    const yMap = [0, -8, 12, -14, 18];
    const rotateMap = [0, -4, 5, -6, 7];
    const scaleMap = [1, 0.97, 0.94, 0.91, 0.88];

    const slot = Math.min(relative, xMap.length - 1);

    return `translate(${xMap[slot]}px, ${yMap[slot]}px) rotate(${rotateMap[slot]}deg) scale(${scaleMap[slot]})`;
  }

  getImageOpacity(index: number): number {
    const relative = index - this.galleryFrame;

    if (relative < 0) return 0;

    const opacityMap = [1, 0.82, 0.62, 0.42, 0.22];
    return opacityMap[Math.min(relative, opacityMap.length - 1)];
  }

  getImageZIndex(index: number): number {
    const relative = index - this.galleryFrame;

    if (relative < 0) return 0;

    return 100 - relative;
  }

  private updateGalleryProgress(): void {
    const el = this.visualRef?.nativeElement;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const viewport = window.innerHeight;

    const start = viewport * 0.82;
    const end = viewport * 0.30;

    const raw = (start - rect.top) / (start - end);
    const progress = this.clamp(raw, 0, 1);

    this.galleryScrollProgress = progress;

    const imageCount = this.activeImages.length || 1;
    if (imageCount <= 1) {
      this.galleryFrame = 0;
      return;
    }

    const slowed = progress * 0.45;
    const frame = Math.min(
      imageCount - 1,
      Math.floor(slowed * imageCount)
    );

    this.galleryFrame = frame;
  }

  private setupObserver(): void {
    this.observer = new IntersectionObserver(
      ([entry]) => {
        this.isVisible = entry.isIntersecting;
      },
      { threshold: 0.45 }
    );

    this.observer.observe(this.sectionRef.nativeElement);
  }

  private startAutoSwitch(): void {
    this.intervalId = setInterval(() => {
      if (!this.isVisible || this.selectedItem) return;
      this.nextProject();
    }, 10000);
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
  }
}