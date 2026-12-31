import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JobSummaryCard } from './job-summary-card';

describe('JobSummaryCard', () => {
  let component: JobSummaryCard;
  let fixture: ComponentFixture<JobSummaryCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobSummaryCard]
    })
      .compileComponents();

    fixture = TestBed.createComponent(JobSummaryCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
