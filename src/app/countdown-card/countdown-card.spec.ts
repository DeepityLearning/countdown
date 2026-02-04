import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CountdownCard } from './countdown-card';

describe('CountdownCard', () => {
  let component: CountdownCard;
  let fixture: ComponentFixture<CountdownCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CountdownCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CountdownCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
