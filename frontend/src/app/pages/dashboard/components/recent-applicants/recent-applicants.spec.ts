import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecentApplicants } from './recent-applicants';

describe('RecentApplicants', () => {
  let component: RecentApplicants;
  let fixture: ComponentFixture<RecentApplicants>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecentApplicants]
    })
      .compileComponents();

    fixture = TestBed.createComponent(RecentApplicants);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
