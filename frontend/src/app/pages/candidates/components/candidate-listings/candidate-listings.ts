import { Component, computed, input, signal } from "@angular/core";
import { DatePipe, TitleCasePipe } from "@angular/common";

import { CandidateModel } from "../../models/candidate.model";
import { ApplicationModel } from "../../models/application.model";
import { CandidateListItem } from "../../models/candidate-list-item.model";

import { ApplicationStage } from "../../models/application-stage.type";

import { CandidateTab } from "../../models/candidate-tab.type";

import { JOB_LISTINGS_MOCK } from "../../../job-postings/mocks/job-listings.mock";
import {
  LucideArrowDownUp,
  LucideChevronDown,
  LucideChevronLeft,
  LucideChevronRight,
  LucideChevronUp,
  LucideDynamicIcon,
  LucideList,
  LucideSlidersHorizontal,
  LucideStar,
  LucideUserRoundCheck,
} from "@lucide/angular";

@Component({
  imports: [DatePipe, TitleCasePipe, LucideDynamicIcon],
  selector: "candidate-listings",
  styleUrl: "./candidate-listings.scss",
  templateUrl: "./candidate-listings.html",
})
export class CandidateListings {
  readonly candidates = input.required<CandidateModel[]>();
  readonly applications = input.required<ApplicationModel[]>();
  readonly currentRecruiterId = input.required<string | null>();

  readonly selectedJobPosition = signal<string>("");
  readonly selectedStages = signal<Set<ApplicationStage>>(new Set());
  readonly selectedSkills = signal<Set<string>>(new Set());
  readonly selectedLocations = signal<string>("");

  readonly isStageOpen = signal<boolean>(true);
  readonly isJobPositionOpen = signal<boolean>(false);
  readonly isSkillsOpen = signal<boolean>(false);
  readonly isLocationOpen = signal<boolean>(false);

  readonly activeTab = signal<CandidateTab>("all");

  readonly currentPage = signal<number>(1);
  readonly pageSize = 5;

  readonly filtersIcon = LucideSlidersHorizontal;
  readonly chevronDownIcon = LucideChevronDown;
  readonly chevronUpIcon = LucideChevronUp;

  readonly myCandidates = LucideUserRoundCheck;
  readonly favorites = LucideStar;
  readonly list = LucideList;
  readonly sortIcon = LucideArrowDownUp;

  readonly chevronLeftIcon = LucideChevronLeft;
  readonly chevronRightIcon = LucideChevronRight;

  readonly candidateListItems = computed<CandidateListItem[]>(() => {
    return this.candidates().map((candidate) => {
      const candidateApplications = this.applications().filter(
        (application) => application.candidateId === candidate.id,
      );

      const latestApplication =
        [...candidateApplications].sort(
          (a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt),
        )[0] ?? null;

      const job = latestApplication
        ? JOB_LISTINGS_MOCK.find((job) => job.id === latestApplication.jobId)
        : undefined;

      const updatedAt =
        latestApplication &&
        Date.parse(latestApplication.updatedAt) >
          Date.parse(candidate.updatedAt)
          ? latestApplication.updatedAt
          : candidate.updatedAt;

      return {
        id: candidate.id,
        fullName: candidate.fullName,
        email: candidate.email,
        avatarUrl: candidate.avatarUrl,
        skills: candidate.skills,

        jobTitle: job?.title ?? null,
        stage: latestApplication?.stage ?? null,
        location: candidate.location,

        updatedAt: updatedAt,
        isFavorite: candidate.isFavorite,
        assignedRecruiterId: candidate.assignedRecruiterId,
      };
    });
  });

  readonly applicationStages: ApplicationStage[] = [
    "applied",
    "screening",
    "interview",
    "offer",
    "hired",
    "rejected",
    "withdrawn",
  ];

  readonly jobPositions = computed(() => {
    const positions = this.candidateListItems()
      .map((candidate) => candidate.jobTitle)
      .filter((title): title is string => title !== null);
    return [...new Set(positions)].sort();
  });

  readonly availableSkills = computed(() => {
    const skills = this.candidateListItems().flatMap(
      (candidate) => candidate.skills,
    );
    return [...new Set(skills)].sort();
  });

  readonly availableLocations = computed(() => {
    const locations = this.candidateListItems().map(
      (candidate) => candidate.location,
    );
    return [...new Set(locations)].sort();
  });

  readonly filteredCandidates = computed(() => {
    const stages = this.selectedStages();
    const position = this.selectedJobPosition();
    const skills = this.selectedSkills();
    const location = this.selectedLocations();
    const tab = this.activeTab();
    const recruiterId = this.currentRecruiterId();

    return this.candidateListItems().filter((candidate) => {
      const matchesStage =
        stages.size === 0 ||
        (candidate.stage !== null && stages.has(candidate.stage));

      const matchesPosition =
        position === "" || candidate.jobTitle === position;

      const matchesSkills =
        skills.size === 0 ||
        candidate.skills.some((skill) => skills.has(skill));

      const matchesLocation =
        location.length === 0 || candidate.location === location;

      const matchesTab =
        tab === "all" ||
        (tab === "favorites" && candidate.isFavorite) ||
        (tab === "mine" &&
          recruiterId !== null &&
          candidate.assignedRecruiterId === recruiterId);

      return (
        matchesPosition &&
        matchesStage &&
        matchesSkills &&
        matchesLocation &&
        matchesTab
      );
    });
  });

  readonly sortDirection = signal<"asc" | "desc">("desc");

  readonly sortedCandidates = computed(() => {
    return [...this.filteredCandidates()].sort((a, b) => {
      const difference = Date.parse(b.updatedAt) - Date.parse(a.updatedAt);

      return this.sortDirection() === "desc" ? difference : -difference;
    });
  });

  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredCandidates().length / this.pageSize)),
  );

  readonly effectivePage = computed(() =>
    Math.min(this.currentPage(), this.totalPages()),
  );

  readonly paginatedCandidates = computed(() => {
    const startIndex = (this.effectivePage() - 1) * this.pageSize;

    return this.sortedCandidates().slice(
      startIndex,
      startIndex + this.pageSize,
    );
  });

  readonly pageNumbers = computed(() =>
    Array.from({ length: this.totalPages() }, (_, index) => index + 1),
  );

  readonly myCandidatesCount = computed(() => {
    const recruiterId = this.currentRecruiterId();

    if (recruiterId === null) return 0;

    return this.candidates().filter(
      (candidate) => candidate.assignedRecruiterId === recruiterId,
    ).length;
  });

  readonly favoritesCount = computed(
    () => this.candidates().filter((candidate) => candidate.isFavorite).length,
  );

  toggleStage(stage: ApplicationStage, checked: boolean): void {
    this.selectedStages.update((current) => {
      const updated = new Set(current);

      if (checked) {
        updated.add(stage);
      } else {
        updated.delete(stage);
      }

      return updated;
    });
  }

  toggleSkill(skill: string, checked: boolean) {
    this.selectedSkills.update((current) => {
      const updated = new Set(current);

      if (checked) {
        updated.add(skill);
      } else {
        updated.delete(skill);
      }

      return updated;
    });
  }

  clearFilters(): void {
    this.selectedStages.set(new Set<ApplicationStage>());
    this.selectedJobPosition.set("");
    this.selectedSkills.set(new Set<string>());
    this.selectedLocations.set("");
  }
}
