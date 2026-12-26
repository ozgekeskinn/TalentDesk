import { Component, inject, viewChild } from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";

import { JobForm } from "../components/job-form/job-form";

import type { JobFormValue } from "../models/job-form-value.type";

import { JOB_DETAILS_MOCK } from "../mocks/job-details.mock";

@Component({
  imports: [JobForm],
  selector: "edit-job",
  styleUrl: "./edit-job.scss",
  templateUrl: "./edit-job.html",
})
export class EditJob {
  readonly #router = inject(Router);

  readonly #route = inject(ActivatedRoute);

  readonly jobId = this.#route.snapshot.paramMap.get("id");
  readonly selectedJob: JobFormValue | null = this.jobId
    ? (JOB_DETAILS_MOCK[Number(this.jobId)] ?? null)
    : null;

  readonly jobFormComponent = viewChild(JobForm);

  onCancel(): void {
    this.#router.navigate(["/jobs"]);
  }

  hasUnsavedChanges(): boolean {
    return this.jobFormComponent()?.jobForm.dirty ?? false;
  }
}
