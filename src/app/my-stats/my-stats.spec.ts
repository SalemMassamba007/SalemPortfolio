import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyStats } from './my-stats';

describe('MyStats', () => {
  let component: MyStats;
  let fixture: ComponentFixture<MyStats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyStats],
    }).compileComponents();

    fixture = TestBed.createComponent(MyStats);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
