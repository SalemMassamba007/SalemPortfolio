import { Component } from '@angular/core';
import { ContactScreenService } from '../contact-screen';

@Component({
  selector: 'app-contact-me',
  imports: [],
  templateUrl: './contact-me.html',
  styleUrl: './contact-me.css',
})
export class ContactMe {
  constructor(private contactScreenService: ContactScreenService) {}

  hide() {
    this.contactScreenService.contactInfo = false;
  }
}