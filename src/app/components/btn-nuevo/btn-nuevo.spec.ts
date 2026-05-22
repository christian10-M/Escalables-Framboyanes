import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BtnNuevo } from './btn-nuevo';

describe('BtnNuevo', () => {
  let component: BtnNuevo;
  let fixture: ComponentFixture<BtnNuevo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BtnNuevo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BtnNuevo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
