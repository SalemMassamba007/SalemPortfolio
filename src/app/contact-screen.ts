import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ContactScreenService {
  private readonly _visible = signal(false);
  readonly visible = this._visible.asReadonly();

  contactInfo: boolean = false;
}