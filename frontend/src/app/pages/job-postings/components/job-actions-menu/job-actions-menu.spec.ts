import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JobActionsMenu } from './job-actions-menu';

describe('JobActionsMenu', () => {
  let component: JobActionsMenu;
  let fixture: ComponentFixture<JobActionsMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobActionsMenu]
    })
      .compileComponents();

    fixture = TestBed.createComponent(JobActionsMenu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
