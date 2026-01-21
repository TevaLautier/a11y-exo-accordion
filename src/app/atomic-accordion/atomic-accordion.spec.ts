import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtomicAccordion } from './atomic-accordion';

describe('AtomicAccordion', () => {
  let component: AtomicAccordion;
  let fixture: ComponentFixture<AtomicAccordion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtomicAccordion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AtomicAccordion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
