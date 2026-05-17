import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAcciones } from './admin-acciones';

describe('AdminAcciones', () => {
  let component: AdminAcciones;
  let fixture: ComponentFixture<AdminAcciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAcciones]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminAcciones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
