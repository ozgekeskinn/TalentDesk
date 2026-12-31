import { Component, computed, inject, signal } from "@angular/core";
import { Router } from "@angular/router";

import { SummaryCard } from "../../shared/components/summary-card/summary-card";
import { JobListings } from "./components/job-listings/job-listings";

import type { JobListing } from "./models/job-listing.model";
import type { JobActionEvent } from "./models/job-action-event.model";

import { JOB_LISTINGS_MOCK } from "./mocks/job-listings.mock";

import {
  LucideBriefcase,
  LucideFileText,
  LucidePause,
  LucideArchive,
  LucideDownload,
  LucidePlus,
  LucideDynamicIcon,
} from "@lucide/angular";
import { RouterLink } from "@angular/router";

import { PageHeader } from "../../shared/components/page-header/page-header";

@Component({
  imports: [SummaryCard, JobListings, PageHeader],
  selector: "job-postings",
  styleUrl: "./job-postings.scss",
  templateUrl: "./job-postings.html",
})
export class JobPostings {
  readonly jobs = signal<JobListing[]>(JOB_LISTINGS_MOCK);

  readonly #router = inject(Router);

  readonly activeJobsCount = computed(
    () => this.jobs().filter((job) => job.status === "active").length,
  );

  readonly draftJobsCount = computed(
    () => this.jobs().filter((job) => job.status === "draft").length,
  );

  readonly onHoldJobsCount = computed(
    () => this.jobs().filter((job) => job.status === "on_hold").length,
  );

  readonly closedJobsCount = computed(
    () => this.jobs().filter((job) => job.status === "closed").length,
  );

  readonly totalJobsCount = computed(() => this.jobs().length);

  readonly summaryCards = computed(() => [
    {
      status: "active",
      title: "Active Postings",
      count: this.activeJobsCount(),
      icon: LucideBriefcase,
    },
    {
      status: "draft",
      title: "Drafts",
      count: this.draftJobsCount(),
      icon: LucideFileText,
    },
    {
      status: "on_hold",
      title: "On Hold",
      count: this.onHoldJobsCount(),
      icon: LucidePause,
    },
    {
      status: "closed",
      title: "Closed",
      count: this.closedJobsCount(),
      icon: LucideArchive,
    },
  ]);

  readonly downloadIcon = LucideDownload;
  readonly plusIcon = LucidePlus;

  onJobAction(event: JobActionEvent): void {
    if (event.action === "edit")
      this.#router.navigate(["/jobs", event.jobId, "edit"]);
  }
}
