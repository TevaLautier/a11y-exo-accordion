import { Component, signal, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'atomic-accordion',
  imports: [CommonModule],
  templateUrl: './atomic-accordion.html',
  styleUrl: './atomic-accordion.scss',
})
export class AtomicAccordion {
  titre = input.required();
  id = input('acc-1');
  disabled = input(true);
  isOpen = signal(false);

  toggle() {
    if (!this.disabled()) this.isOpen.update((c) => !c);
  }
}
