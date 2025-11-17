import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NURSEFIND } from './nurse-find';

describe('NURSEFIND', () => {
  let component: NURSEFIND;
  let fixture: ComponentFixture<NURSEFIND>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NURSEFIND]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NURSEFIND);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
