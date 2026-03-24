import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardRect } from './card-rect';

describe('CardRect', () => {
  let component: CardRect;
  let fixture: ComponentFixture<CardRect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardRect]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardRect);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
