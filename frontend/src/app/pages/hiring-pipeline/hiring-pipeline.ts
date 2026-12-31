import { Component, computed, signal } from "@angular/core";
import {
  LucideUsersRound,
  LucideZap,
  LucideBadgeCheck,
  LucideCircleX,
} from "@lucide/angular";

import { PageHeader } from "../../shared/components/page-header/page-header";
import { SummaryCard } from "../../shared/components/summary-card/summary-card";

import type { ApplicationModel } from "../candidates/models/application.model";

import { APPLICATIONS_MOCK } from "../candidates/mocks/applications.mock";

import { PipelineBoard } from "./components/pipeline-board/pipeline-board";
import type { PipelineStageChange } from "./components/pipeline-board/pipeline-board";

import { CANDIDATES_MOCK } from "../candidates/mocks/candidates.mock";
import { JOB_LISTINGS_MOCK } from "../job-postings/mocks/job-listings.mock";

@Component({
  selector: "hiring-pipeline",
  imports: [PageHeader, SummaryCard, PipelineBoard],
  templateUrl: "./hiring-pipeline.html",
  styleUrl: "./hiring-pipeline.scss",
})
export class HiringPipeline {
  readonly applications = signal<ApplicationModel[]>([...APPLICATIONS_MOCK]);

  readonly candidates = CANDIDATES_MOCK;
  readonly jobs = JOB_LISTINGS_MOCK;

  readonly searchTerm = signal("");
  readonly selectedJobCode = signal("all");
  readonly selectedDepartment = signal("all");

  readonly summaryCards = computed(() => {
    const applications = this.filteredApplications();

    return [
      {
        key: "total",
        title: "Total Applications",
        count: applications.length,
        icon: LucideUsersRound,
        featured: true,
      },
      {
        key: "progress",
        title: "In Progress",
        count: applications.filter((application) =>
          ["applied", "screening", "interview", "offer"].includes(
            application.stage,
          ),
        ).length,
        icon: LucideZap,
        featured: false,
      },
      {
        key: "hired",
        title: "Hired",
        count: applications.filter(
          (application) => application.stage === "hired",
        ).length,
        icon: LucideBadgeCheck,
        featured: false,
      },
      {
        key: "rejected",
        title: "Rejected",
        count: applications.filter(
          (application) => application.stage === "rejected",
        ).length,
        icon: LucideCircleX,
        featured: false,
      },
    ];
  });

  readonly availableJobs = this.jobs;

  readonly availableDepartments = [
    ...new Set(this.jobs.map((job) => job.department)),
  ];

  readonly filteredApplications = computed(() => {
    const applications = this.applications();

    const query = this.searchTerm().trim().toLowerCase();
    const selectedJobCode = this.selectedJobCode();
    const selectedDepartment = this.selectedDepartment();

    return applications.filter((application) => {
      const candidate = this.candidates.find(
        (candidate) => candidate.id === application.candidateId,
      );

      const job = this.jobs.find((job) => job.id === application.jobId);

      const matchesCandidate =
        candidate?.fullName.toLowerCase().includes(query) ?? false;

      const matchesJobTitle = job?.title.toLowerCase().includes(query) ?? false;

      const matchesSearch = matchesCandidate || matchesJobTitle;

      const matchesJob =
        selectedJobCode === "all" || job?.code === selectedJobCode;

      const matchesDepartment =
        selectedDepartment === "all" || job?.department === selectedDepartment;

      return matchesSearch && matchesJob && matchesDepartment;
    });
  });

  onStageChanged(event: PipelineStageChange): void {
    this.applications.update((applications) =>
      applications.map((application) =>
        application.id === event.applicationId
          ? {
              ...application,
              stage: event.stage,
              updatedAt: new Date().toISOString(),
            }
          : application,
      ),
    );
  }

  clearFilters(): void {
    this.searchTerm.set("");
    this.selectedJobCode.set("all");
    this.selectedDepartment.set("all");
  }
}
