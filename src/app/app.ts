import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AboutMe } from "./about-me/about-me";
import { MyStats } from "./my-stats/my-stats";
import { ClientTestimonials } from './client-testimonials/client-testimonials';
import { MyProjects } from './my-projects/my-projects';
import { ContactMe } from './contact-me/contact-me';
import { ContactScreenService } from './contact-screen';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AboutMe, MyStats, ClientTestimonials, MyProjects, ContactMe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('SalemMassamba');

  constructor(protected contactScreenService: ContactScreenService) {}
  show(){
    this.contactScreenService.contactInfo = true;
  }
}

