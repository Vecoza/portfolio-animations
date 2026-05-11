import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-browser-like-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './browser-like-section.component.html',
  styleUrls: ['./browser-like-section.component.scss'],
})
export class BrowserLikeSectionComponent {
  likes = 97;

  readonly mailToHref =
    'mailto:vedran_sunjic@hotmail.com?subject=I%20made%20it%20to%20100&body=Alright%E2%80%A6%20I%20made%20it%20to%20the%20end%20of%20your%20portfolio.%0A%0AI%20guess%20I%20had%20to%20send%20this%20%F0%9F%98%84%0A%0ALet%E2%80%99s%20talk%20about%20working%20together.%0A%0A%E2%80%93%20%5BName%5D';

  addLike(): void {
    if (this.likes >= 100) return;
    this.likes += 1;
  }

  get currentTitlePrefix(): string {
    if (this.likes === 97) return 'I hope I earned your';
    if (this.likes === 98) return 'Okay, that helped my';
    return 'One more click for full';
  }

  get currentTitleAccent(): string {
    if (this.likes === 97) return 'enthusiasm.';
    if (this.likes === 98) return 'motivation.';
    return 'support.';
  }

  get currentDescription(): string {
    if (this.likes === 97) {
      return 'If you enjoyed the work so far, give the heart a few clicks and help it reach one hundred.';
    }

    if (this.likes === 98) {
      return 'Nice. We are getting closer. Two more clicks and we hit the goal.';
    }

    return 'Just one more click. Let’s finish this properly.';
  }

  get heartFillClipPath(): string {
    if (this.likes <= 97) return 'inset(100% 0 0 0)';
    if (this.likes === 98) return 'inset(66% 0 0 0)';
    if (this.likes === 99) return 'inset(33% 0 0 0)';
    return 'inset(0% 0 0 0)';
  }
}