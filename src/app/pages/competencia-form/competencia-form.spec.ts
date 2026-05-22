import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompetenciaForm } from './competencia-form';

describe('CompetenciaForm', () => {
  let component: CompetenciaForm;
  let fixture: ComponentFixture<CompetenciaForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompetenciaForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompetenciaForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
