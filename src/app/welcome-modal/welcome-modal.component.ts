import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
@Component({
  selector: 'app-welcome-modal',
  standalone: true,
  imports: [],
  templateUrl: './welcome-modal.component.html',
  styleUrl: './welcome-modal.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WelcomeModalComponent {
  @Input() componentData: any;
  isModal: boolean = true;
  closeModal() {
    this.isModal = false;
  }
}