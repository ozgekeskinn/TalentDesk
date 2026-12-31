import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CandidateListings } from './candidate-listings';

describe('CandidateListings', () => {
  let component: CandidateListings;
  let fixture: ComponentFixture<CandidateListings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CandidateListings]
    })
      .compileComponents();

    fixture = TestBed.createComponent(CandidateListings);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
