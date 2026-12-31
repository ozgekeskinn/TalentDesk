import { Component, inject, output, DestroyRef } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";

import type { InterviewType } from "../../../models/interview-type.type";
import type { InterviewMode } from "../../../models/interview-mode.type";
import type { InterviewFormValue } from "../../../models/interview-form-value.type";

import { APPLICATIONS_MOCK } from "../../../../candidates/mocks/applications.mock";
import { CANDIDATES_MOCK } from "../../../../candidates/mocks/candidates.mock";
import { JOB_LISTINGS_MOCK } from "../../../../job-postings/mocks/job-listings.mock";
import { AUTH_USERS_MOCK } from "../../../../../core/auth/mocks/auth-users.mock";

@Component({
  imports: [ReactiveFormsModule],
  selector: "interview-form",
  styleUrl: "./interview-form.scss",
  templateUrl: "./interview-form.html",
})
export class InterviewForm {
  readonly #formBuilder = inject(FormBuilder);
  readonly #destroyRef = inject(DestroyRef);

  readonly scheduled = output<InterviewFormValue>();
  readonly cancelled = output<void>();

  readonly interviewTypes: InterviewType[] = [
    "hr",
    "technical",
    "hiring_manager",
    "final",
  ];

  readonly interviewModes: InterviewMode[] = ["video", "phone", "in_person"];

  readonly applicationOptions = APPLICATIONS_MOCK.flatMap((app) => {
    const candidate = CANDIDATES_MOCK.find(
      (candidate) => candidate.id === app.candidateId,
    );

    const job = JOB_LISTINGS_MOCK.find((job) => job.id === app.jobId);

    if (!candidate || !job) return [];

    return [
      {
        id: app.id,
        candidateName: candidate.fullName,
        jobTitle: job.title,
      },
    ];
  });

  readonly interviewers = Object.values(AUTH_USERS_MOCK).filter(
    (user) => user.role === "recruiter",
  );

  readonly interviewForm = this.#formBuilder.nonNullable.group({
    applicationId: new FormControl<string | null>(null, Validators.required),
    interviewerId: new FormControl<string | null>(null, Validators.required),

    type: this.#formBuilder.nonNullable.control<InterviewType>(
      "technical",
      Validators.required,
    ),

    mode: this.#formBuilder.nonNullable.control<InterviewMode>(
      "video",
      Validators.required,
    ),

    date: ["", [Validators.required]],
    startTime: ["", [Validators.required]],
    durationMinutes: [60, [Validators.required, Validators.min(1)]],
    meetingUrl: [""],
    location: [""],
    notes: ["", [Validators.maxLength(1000)]],
  });

  private configureModeValidators(): void {
    const { mode, meetingUrl, location } = this.interviewForm.controls;

    const applyValidators = (selectedMode: InterviewMode): void => {
      meetingUrl.clearValidators();
      location.clearValidators();

      if (selectedMode === "video") {
        meetingUrl.setValidators([
          Validators.required,
          Validators.pattern(/^https?:\/\/\S+$/i),
        ]);
      }

      if (selectedMode === "in_person") {
        location.setValidators(Validators.required);
      }

      meetingUrl.updateValueAndValidity({ emitEvent: false });
      location.updateValueAndValidity({ emitEvent: false });
    };

    applyValidators(mode.value);

    mode.valueChanges
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe(applyValidators);
  }

  constructor() {
    this.configureModeValidators();
  }

  submit(): void {
    const value = this.interviewForm.getRawValue();

    if (
      this.interviewForm.invalid ||
      !value.applicationId ||
      !value.interviewerId
    ) {
      this.interviewForm.markAllAsTouched();
      return;
    }

    this.scheduled.emit({
      ...value,
      applicationId: value.applicationId,
      interviewerId: value.interviewerId,
    });
  }

  cancel(): void {
    this.cancelled.emit();
  }
}
