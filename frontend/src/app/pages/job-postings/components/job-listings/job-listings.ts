import { Component, computed, input, output, signal } from "@angular/core";
import { DatePipe } from "@angular/common";

import { JobActionsMenu } from "../job-actions-menu/job-actions-menu";

import type { JobListing } from "../../models/job-listing.model";
import type { JobStatus } from "../../models/job-status.type";
import type { JobSort } from "../../models/job-sort.type";
import type { JobActionEvent } from "../../models/job-action-event.model";

import { JobStatusLabelPipe } from "../../pipes/job-status-label-pipe";
import {
  LucideChevronDown,
  LucideChevronUp,
  LucideDynamicIcon,
  LucideSlidersHorizontal,
} from "@lucide/angular";

type JobTab = JobStatus | "all";

@Component({
  imports: [DatePipe, JobStatusLabelPipe, JobActionsMenu, LucideDynamicIcon],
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

  readonly selectedDepartment = signal<string>("all");
  readonly selectedWorkModel = signal<string>("all");

  readonly selectedSort = signal<JobSort>("newest");

  readonly openMenuJobId = signal<JobListing["id"] | null>(null);

  readonly isDepartmentOpen = signal<boolean>(true);
  readonly isWorkModelOpen = signal<boolean>(false);
  readonly isEmploymentTypeOpen = signal<boolean>(false);
  readonly selectedEmploymentType = signal<
    JobListing["employmentType"] | "all"
  >("all");

  readonly filtersIcon = LucideSlidersHorizontal;
  readonly chevronDownIcon = LucideChevronDown;
  readonly chevronUpIcon = LucideChevronUp;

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

    const employmentType = this.selectedEmploymentType();

    return this.jobs().filter((job) => {
      const matchedStatus = status === "all" || job.status === status;

      const matchedSearch = job.title.toLowerCase().includes(query);

      const matchedDepartment =
        department === "all" || job.department === department;

      const matchedWork = work === "all" || job.workModel === work;

      const matchedEmploymentType =
        employmentType === "all" || job.employmentType === employmentType;

      return (
        matchedStatus &&
        matchedSearch &&
        matchedDepartment &&
        matchedWork &&
        matchedEmploymentType
      );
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
    return Math.max(1, Math.ceil(this.filteredJobs().length / this.pageSize));
  });

  readonly paginatedJobs = computed(() => {
    const startIndex = (this.currentPage() - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;

    return this.sortedJobs().slice(startIndex, endIndex);
  });

  readonly pageNumbers = computed(() =>
    Array.from({ length: this.totalPages() }, (_, index) => index + 1),
  );

  changeDepartment(department: string): void {
    this.selectedDepartment.set(department);
    this.currentPage.set(1);
  }

  changeWorkModel(workModel: string): void {
    this.selectedWorkModel.set(workModel);
    this.currentPage.set(1);
  }

  changeEmploymentType(value: string): void {
    if (value === "all") {
      this.selectedEmploymentType.set("all");
    } else {
      const matchingJob = this.jobs().find(
        (job) => job.employmentType === value,
      );

      if (!matchingJob) return;

      this.selectedEmploymentType.set(matchingJob.employmentType);
    }

    this.currentPage.set(1);
  }

  clearFilters() {
    this.selectedDepartment.set("all");
    this.selectedWorkModel.set("all");
    this.selectedEmploymentType.set("all");
    this.currentPage.set(1);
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
