import { Component, computed, input, output, signal } from "@angular/core";

import { JobActionsMenu } from "../job-actions-menu/job-actions-menu";

import type { JobListing } from "../../models/job-listing.model";
import type { JobStatus } from "../../models/job-status.type";
import type { JobSort } from "../../models/job-sort.type";
import type { JobActionEvent } from "../../models/job-action-event.model";

import { DatePipe } from "@angular/common";
import { JobStatusLabelPipe } from "../../pipes/job-status-label-pipe";

type JobTab = JobStatus | "all";

@Component({
  imports: [DatePipe, JobStatusLabelPipe, JobActionsMenu],
  selector: "job-listings",
  styleUrl: "./job-listings.scss",
  templateUrl: "./job-listings.html",
})
export class JobListings {
  readonly jobs = input.required<JobListing[]>();
  readonly jobActionSelected = output<JobActionEvent>();

  readonly selectedStatus = signal<JobTab>("all");
  readonly searchTerm = signal("");

  readonly currentPage = signal<number>(1);
  readonly pageSize: number = 7;

  readonly isFilterOpen = signal<boolean>(false);
  readonly selectedDepartment = signal<string>("all");
  readonly selectedWorkModel = signal<string>("all");

  readonly draftDepartment = signal<string>("all");
  readonly draftWorkModel = signal<string>("all");

  readonly selectedSort = signal<JobSort>("newest");

  readonly openMenuJobId = signal<JobListing["id"] | null>(null);

  readonly tabs: { label: string; value: JobTab }[] = [
    { label: "All postings", value: "all" },
    { label: "Active", value: "active" },
    { label: "Drafts", value: "draft" },
    { label: "On hold", value: "on_hold" },
    { label: "Closed", value: "closed" },
  ];

  readonly sortOptions: { label: string; value: JobSort }[] = [
    { label: "Last updated (newest)", value: "newest" },
    { label: "Last updated (oldest)", value: "oldest" },
    { label: "Job title (A–Z)", value: "title_asc" },
    { label: "Job title (Z–A)", value: "title_desc" },
    { label: "Most applicants", value: "applicants_desc" },
    { label: "Fewest applicants", value: "applicants_asc" },
  ];

  readonly filteredJobs = computed(() => {
    const status = this.selectedStatus();
    const query = this.searchTerm().trim().toLowerCase();

    const department = this.selectedDepartment();
    const work = this.selectedWorkModel();

    return this.jobs().filter((job) => {
      const matchedStatus = status === "all" || job.status === status;

      const matchedSearch = job.title.toLowerCase().includes(query);

      const matchedDepartment =
        department === "all" || job.department === department;

      const matchedWork = work === "all" || job.workModel === work;

      return matchedStatus && matchedSearch && matchedDepartment && matchedWork;
    });
  });

  readonly sortedJobs = computed(() => {
    const selectedSort = this.selectedSort();
    const filteredJobs = [...this.filteredJobs()];

    switch (selectedSort) {
      case "newest":
        return filteredJobs.sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
        );

      case "oldest":
        return filteredJobs.sort(
          (a, b) =>
            new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime(),
        );

      case "title_asc":
        return filteredJobs.sort((a, b) => a.title.localeCompare(b.title));

      case "title_desc":
        return filteredJobs.sort((a, b) => b.title.localeCompare(a.title));

      case "applicants_desc":
        return filteredJobs.sort((a, b) => b.applicantCount - a.applicantCount);

      case "applicants_asc":
        return filteredJobs.sort((a, b) => a.applicantCount - b.applicantCount);

      default:
        return filteredJobs;
    }
  });

  readonly statusCounts = computed(() => {
    const counts: Record<JobTab, number> = {
      all: this.jobs().length,
      active: 0,
      draft: 0,
      on_hold: 0,
      closed: 0,
    };

    for (const job of this.jobs()) {
      counts[job.status]++;
    }

    return counts;
  });

  readonly totalPages = computed(() => {
    return Math.ceil(this.filteredJobs().length / this.pageSize);
  });

  readonly paginatedJobs = computed(() => {
    const startIndex = (this.currentPage() - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;

    return this.sortedJobs().slice(startIndex, endIndex);
  });

  readonly pageNumbers = computed(() =>
    Array.from({ length: this.totalPages() }, (_, index) => index + 1),
  );

  openFilters() {
    if (!this.isFilterOpen()) {
      this.draftDepartment.set(this.selectedDepartment());
      this.draftWorkModel.set(this.selectedWorkModel());
      this.isFilterOpen.set(true);
    } else {
      this.isFilterOpen.set(false);
    }
  }

  applyFilters() {
    this.selectedDepartment.set(this.draftDepartment());
    this.selectedWorkModel.set(this.draftWorkModel());
    this.currentPage.set(1);
    this.isFilterOpen.set(false);
  }

  clearFilters() {
    this.draftDepartment.set("all");
    this.draftWorkModel.set("all");
  }

  changeSort(sort: JobSort): void {
    this.selectedSort.set(sort);
    this.currentPage.set(1);
  }

  toggleJobMenu(jobId: JobListing["id"]): void {
    if (jobId === this.openMenuJobId()) {
      this.openMenuJobId.set(null);
      return;
    }
    this.openMenuJobId.set(jobId);
  }

  onJobAction(event: JobActionEvent): void {
    this.openMenuJobId.set(null);
    this.jobActionSelected.emit(event);
  }

  closeJobMenu(jobId: JobListing["id"]): void {
    if (jobId === this.openMenuJobId()) {
      this.openMenuJobId.set(null);
    }
  }
}
