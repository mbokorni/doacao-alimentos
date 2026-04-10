import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardAlimento } from './card-alimento';

describe('CardAlimento', () => {
  let component: CardAlimento;
  let fixture: ComponentFixture<CardAlimento>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardAlimento],
    }).compileComponents();

    fixture = TestBed.createComponent(CardAlimento);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
