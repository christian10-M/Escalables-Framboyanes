import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Unirse } from './unirse';

describe('Unirse', () => {
  let component: Unirse;
  let fixture: ComponentFixture<Unirse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Unirse]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Unirse);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
