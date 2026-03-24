import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeccionHeader } from './seccion-header';

describe('SeccionHeader', () => {
  let component: SeccionHeader;
  let fixture: ComponentFixture<SeccionHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeccionHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeccionHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
