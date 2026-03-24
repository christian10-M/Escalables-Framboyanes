import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardCirculo } from './card-circulo';

describe('CardCirculo', () => {
  let component: CardCirculo;
  let fixture: ComponentFixture<CardCirculo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardCirculo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardCirculo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
