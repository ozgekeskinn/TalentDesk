import { Component, inject, output } from "@angular/core";

import {
  FormArray,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";

import type { CandidateFormValue } from "../../models/candidate-form-value.type";

import { JOB_LISTINGS_MOCK } from "../../../job-postings/mocks/job-listings.mock";
import { AUTH_USERS_MOCK } from "../../../../core/auth/mocks/auth-users.mock";

import {
  LucideDynamicIcon,
  LucideUserRound,
  LucideTag,
  LucideBriefcaseBusiness,
  LucideInfo,
  LucidePlus,
  LucideX,
} from "@lucide/angular";

@Component({
  imports: [ReactiveFormsModule, LucideDynamicIcon],
  selector: "candidate-form",
  styleUrl: "./candidate-form.scss",
  templateUrl: "./candidate-form.html",
})
export class CandidateForm {
  readonly #formBuilder = inject(FormBuilder);

  readonly candidateCreated = output<CandidateFormValue>();
  readonly cancelled = output<void>();

  readonly personalIcon = LucideUserRound;
  readonly skillsIcon = LucideTag;
  readonly recruitmentIcon = LucideBriefcaseBusiness;
  readonly infoIcon = LucideInfo;
  readonly plusIcon = LucidePlus;
  readonly removeIcon = LucideX;

  readonly availableJobs = JOB_LISTINGS_MOCK.filter(
    (job) => job.status === "active",
  );

  readonly recruiters = Object.values(AUTH_USERS_MOCK).filter(
    (user) => user.role === "recruiter",
  );

  readonly skillInput = new FormControl("", {
    nonNullable: true,
    validators: [Validators.maxLength(50)],
  });

  readonly candidateForm = this.#formBuilder.nonNullable.group({
    fullName: [
      "",
      [Validators.required, Validators.minLength(2), Validators.maxLength(120)],
    ],
    email: [
      "",
      [Validators.required, Validators.email, Validators.maxLength(254)],
    ],
    phone: ["", [Validators.maxLength(30)]],
    location: ["", [Validators.required]],
    skills: new FormArray<FormControl<string>>([]),
    assignedRecruiterId: new FormControl<string | null>(null),
    jobId: new FormControl<number | null>(null),
  });

  addSkill(): void {
    const skill = this.skillInput.value.trim();

    if (!skill || this.skillInput.invalid) return;

    const skills = this.candidateForm.controls.skills;
    const exists = skills
      .getRawValue()
      .some((item) => item.toLowerCase() === skill.toLowerCase());

    if (exists) return;

    skills.push(new FormControl(skill, { nonNullable: true }));

    this.candidateForm.markAsDirty();
    this.skillInput.reset();
  }

  removeSkill(index: number): void {
    const skills = this.candidateForm.controls.skills;

    if (index < 0 || index >= skills.length) return;

    skills.removeAt(index);
    this.candidateForm.markAsDirty();
  }

  submit(): void {
    if (this.candidateForm.invalid) {
      this.candidateForm.markAllAsTouched();
      return;
    }

    this.candidateCreated.emit(this.candidateForm.getRawValue());
  }

  cancel(): void {
    this.cancelled.emit();
  }
}
