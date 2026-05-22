import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompetenciaDetalle } from './competencia-detalle';

describe('CompetenciaDetalle', () => {
  let component: CompetenciaDetalle;
  let fixture: ComponentFixture<CompetenciaDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompetenciaDetalle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompetenciaDetalle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
