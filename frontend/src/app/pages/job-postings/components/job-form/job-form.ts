import { Component, effect, inject, input, output } from "@angular/core";
import {
  ReactiveFormsModule,
  FormBuilder,
  FormControl,
  Validators,
  FormArray,
} from "@angular/forms";

import type { JobWorkModel } from "../../models/job-work-model.type";
import type { JobExperienceLevel } from "../../models/job-experience-level.type";
import type { JobFormValue } from "../../models/job-form-value.type";

import { salaryRangeValidator } from "../../validators/salary-range.validator";

@Component({
  imports: [ReactiveFormsModule],
  selector: "job-form",
  styleUrl: "./job-form.scss",
  templateUrl: "./job-form.html",
})
export class JobForm {
  readonly #formBuilder = inject(FormBuilder);

  readonly draftSaved = output<JobFormValue>();
  readonly jobPublished = output<JobFormValue>();

  readonly cancelled = output<void>();

  readonly initialValue = input<JobFormValue | null>(null);

  readonly skillInput = new FormControl<string>("", {
    nonNullable: true,
  });

  readonly jobForm = this.#formBuilder.nonNullable.group(
    {
      // Job Basics
      jobTitle: [
        "",
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(120),
        ],
      ],
      department: ["", [Validators.required]],
      employmentType: ["", [Validators.required]],

      workModel: new FormControl<JobWorkModel | "">("", {
        nonNullable: true,
        validators: [Validators.required],
      }),

      experienceLevel: new FormControl<JobExperienceLevel | "">("", {
        nonNullable: true,
        validators: [Validators.required],
      }),

      location: ["", [Validators.required]],

      // Job Details
      description: ["", [Validators.required]],
      responsibilities: ["", [Validators.required]],
      requirements: ["", [Validators.required]],

      requiredSkills: new FormArray<FormControl<string>>([]),

      // Compensation & Benefits
      currency: ["USD", [Validators.required]],
      payPeriod: ["monthly", [Validators.required]],

      minimumSalary: new FormControl<number | null>(null, {
        validators: [Validators.min(0)],
      }),

      maximumSalary: new FormControl<number | null>(null, {
        validators: [Validators.min(0)],
      }),

      benefits: [""],
      showPayRange: [false],

      // Hiring & Publishing
      hiringLead: [""],
      applicationDeadline: [""],
      showOnCareersPage: [true],
    },
    {
      validators: [salaryRangeValidator],
    },
  );

  constructor() {
    effect(() => {
      const value = this.initialValue();
      if (!value) return;

      this.jobForm.patchValue(value);

      const skills = this.jobForm.controls.requiredSkills;
      skills.clear();

      value.requiredSkills.forEach((skill) => {
        skills.push(
          new FormControl<string>(skill, {
            nonNullable: true,
          }),
        );
      });

      this.jobForm.markAsPristine();
      this.jobForm.markAsUntouched();
    });
  }

  addSkill() {
    const skill = this.skillInput.value.trim();

    if (!skill) return;

    const skills = this.jobForm.controls.requiredSkills;

    // Aynı beceri varsa
    const isDuplicate = skills
      .getRawValue()
      .some(
        (existingSkill) => existingSkill.toLowerCase() === skill.toLowerCase(),
      );
    if (isDuplicate) return;

    skills.push(
      new FormControl<string>(skill, {
        nonNullable: true,
      }),
    );

    this.jobForm.markAsDirty();
    this.skillInput.reset();
  }

  removeSkill(index: number): void {
    const skills = this.jobForm.controls.requiredSkills;

    if (index < 0 || index >= skills.length) return;

    skills.removeAt(index);
    this.jobForm.markAsDirty();
  }

  saveDraft(): void {
    this.draftSaved.emit(this.jobForm.getRawValue());
  }

  publishJob(): void {
    if (this.jobForm.invalid) {
      this.jobForm.markAllAsTouched();
      return;
    }

    this.jobPublished.emit(this.jobForm.getRawValue());
  }
}
