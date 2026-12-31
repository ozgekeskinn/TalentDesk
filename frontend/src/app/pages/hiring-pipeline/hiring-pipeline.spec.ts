import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HiringPipeline } from './hiring-pipeline';

describe('HiringPipeline', () => {
  let component: HiringPipeline;
  let fixture: ComponentFixture<HiringPipeline>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HiringPipeline]
    })
      .compileComponents();

    fixture = TestBed.createComponent(HiringPipeline);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
