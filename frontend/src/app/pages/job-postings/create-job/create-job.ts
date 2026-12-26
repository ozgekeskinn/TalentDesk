import { Component, inject, viewChild } from "@angular/core";

import { JobForm } from "../components/job-form/job-form";

import type { JobFormValue } from "../models/job-form-value.type";
import { Router } from "@angular/router";

@Component({
  imports: [JobForm],
  selector: "create-job",
  styleUrl: "./create-job.scss",
  templateUrl: "./create-job.html",
})
export class CreateJob {
  readonly #router = inject(Router);

  readonly jobFormComponent = viewChild(JobForm);

  onDraftSaved(data: JobFormValue): void {
    console.log("Create Job - Draft:", data);
  }

  onJobPublished(data: JobFormValue): void {
    console.log("Create Job - Published:", data);
  }

  onCancel(): void {
    this.#router.navigate(["/jobs"]);
  }

  hasUnsavedChanges(): boolean {
    return this.jobFormComponent()?.jobForm.dirty ?? false;
  }
}
