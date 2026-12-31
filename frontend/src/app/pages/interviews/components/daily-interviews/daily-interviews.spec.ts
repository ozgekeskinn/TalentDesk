import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DailyInterviews } from './daily-interviews';

describe('DailyInterviews', () => {
  let component: DailyInterviews;
  let fixture: ComponentFixture<DailyInterviews>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DailyInterviews]
    })
      .compileComponents();

    fixture = TestBed.createComponent(DailyInterviews);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
