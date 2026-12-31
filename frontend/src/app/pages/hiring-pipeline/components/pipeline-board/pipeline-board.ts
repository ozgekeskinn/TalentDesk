import { Component, computed, input, output } from "@angular/core";
import {
  CdkDrag,
  CdkDropList,
  CdkDropListGroup,
  type CdkDragDrop,
} from "@angular/cdk/drag-drop";

import type { ApplicationModel } from "../../../candidates/models/application.model";
import type { CandidateModel } from "../../../candidates/models/candidate.model";
import type { ApplicationStage } from "../../../candidates/models/application-stage.type";
import type { JobListing } from "../../../job-postings/models/job-listing.model";

import {
  LucideDynamicIcon,
  LucideGripVertical,
  LucideUsersRound,
  LucideSearch,
  LucideCalendarDays,
  LucideFileText,
  LucideCheck,
  LucideX,
  LucideEllipsis,
  LucideBriefcaseBusiness,
} from "@lucide/angular";
import { DatePipe } from "@angular/common";

export interface PipelineStageChange {
  applicationId: ApplicationModel["id"];
  stage: ApplicationStage;
}

@Component({
  selector: "pipeline-board",
  imports: [
    CdkDrag,
    CdkDropList,
    CdkDropListGroup,
    LucideDynamicIcon,
    DatePipe,
  ],
  templateUrl: "./pipeline-board.html",
  styleUrl: "./pipeline-board.scss",
})
export class PipelineBoard {
  readonly applications = input.required<ApplicationModel[]>();
  readonly candidates = input.required<CandidateModel[]>();
  readonly jobs = input.required<JobListing[]>();

  readonly stageChanged = output<PipelineStageChange>();

  readonly gripIcon = LucideGripVertical;
  readonly ellipsisIcon = LucideEllipsis;
  readonly briefcaseIcon = LucideBriefcaseBusiness;
  readonly calendarIcon = LucideCalendarDays;

  readonly stageIcons = {
    applied: LucideUsersRound,
    screening: LucideSearch,
    interview: LucideCalendarDays,
    offer: LucideFileText,
    hired: LucideCheck,
    rejected: LucideX,
  } as const;

  readonly columns = [
    { stage: "applied", title: "Applied" },
    { stage: "screening", title: "Screening" },
    { stage: "interview", title: "Interview" },
    { stage: "offer", title: "Offer" },
    { stage: "hired", title: "Hired" },
    { stage: "rejected", title: "Rejected" },
  ] as const satisfies ReadonlyArray<{
    stage: ApplicationStage;
    title: string;
  }>;

  readonly groupedApplications = computed(() => {
    const applications = this.applications();

    return {
      applied: applications.filter(
        (application) => application.stage === "applied",
      ),
      screening: applications.filter(
        (application) => application.stage === "screening",
      ),
      interview: applications.filter(
        (application) => application.stage === "interview",
      ),
      offer: applications.filter(
        (application) => application.stage === "offer",
      ),
      hired: applications.filter(
        (application) => application.stage === "hired",
      ),
      rejected: applications.filter(
        (application) => application.stage === "rejected",
      ),
    };
  });

  readonly candidateNames = computed(
    () =>
      new Map(
        this.candidates().map((candidate) => [
          candidate.id,
          candidate.fullName,
        ]),
      ),
  );

  readonly jobTitles = computed(
    () => new Map(this.jobs().map((job) => [job.id, job.title])),
  );

  readonly jobCodes = computed(
    () => new Map(this.jobs().map((job) => [job.id, job.code])),
  );

  onDrop(
    event: CdkDragDrop<
      ApplicationModel[],
      ApplicationModel[],
      ApplicationModel
    >,
    targetStage: ApplicationStage,
  ): void {
    if (event.previousContainer === event.container) {
      return;
    }

    const application = event.item.data;

    this.stageChanged.emit({
      applicationId: application.id,
      stage: targetStage,
    });
  }

  getInitials(fullName: string): string {
    const words: string[] = fullName.trim().split(" ");
    const filteredWords = words.filter((word) => word !== "");

    const avatar = filteredWords
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase();

    return avatar;
  }
}
