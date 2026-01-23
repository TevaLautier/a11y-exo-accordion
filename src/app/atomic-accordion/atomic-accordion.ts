import { Component, signal, input, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'atomic-accordion',
  imports: [CommonModule],
  templateUrl: './atomic-accordion.html',
  styleUrl: './atomic-accordion.scss',
})
export class AtomicAccordion {
  @Input()
  titre ='';
  @Input()
  id = 'acc-1';
  @Input()
  disabled = false;
  @Input()
  isOpen = false;

  toggle() {
    if (!this.disabled) {
      this.isOpen= !this.isOpen;
    }
  }
}
