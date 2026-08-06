import { TestBed } from '@angular/core/testing';

import { ContactScreen } from './contact-screen';

describe('ContactScreen', () => {
  let service: ContactScreen;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContactScreen);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
