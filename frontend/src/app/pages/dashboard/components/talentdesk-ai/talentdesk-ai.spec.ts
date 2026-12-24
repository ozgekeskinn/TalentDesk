import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TalentdeskAi } from './talentdesk-ai';

describe('TalentdeskAi', () => {
  let component: TalentdeskAi;
  let fixture: ComponentFixture<TalentdeskAi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TalentdeskAi]
    })
      .compileComponents();

    fixture = TestBed.createComponent(TalentdeskAi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
