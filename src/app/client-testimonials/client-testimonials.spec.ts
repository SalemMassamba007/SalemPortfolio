import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientTestimonials } from './client-testimonials';

describe('ClientTestimonials', () => {
  let component: ClientTestimonials;
  let fixture: ComponentFixture<ClientTestimonials>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientTestimonials],
    }).compileComponents();

    fixture = TestBed.createComponent(ClientTestimonials);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
