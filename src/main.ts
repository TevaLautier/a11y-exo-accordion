import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { AtomicAccordion } from './app/atomic-accordion/atomic-accordion';

@Component({
  selector: 'app-root',
  templateUrl: './main.html',
  imports:[AtomicAccordion]
})
export class App {
  name = 'Angular';
  
}

bootstrapApplication(App);
