import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NURSELIST } from './nurse-list';

describe('NURSELIST', () => {
  let component: NURSELIST;
  let fixture: ComponentFixture<NURSELIST>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NURSELIST]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NURSELIST);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
