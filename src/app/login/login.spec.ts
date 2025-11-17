import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LOGIN } from './login';

describe('LOGIN', () => {
  let component: LOGIN;
  let fixture: ComponentFixture<LOGIN>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LOGIN]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LOGIN);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
