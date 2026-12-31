import { Component, computed, inject, signal } from "@angular/core";
import {
  LucideBadgeCheck,
  LucideCalendarDays,
  LucideDownload,
  LucidePlus,
  LucideUserPlus,
  LucideUsersRound,
} from "@lucide/angular";

import { PageHeader } from "../../shared/components/page-header/page-header";
import { SummaryCard } from "../../shared/components/summary-card/summary-card";

import { CandidateListings } from "../candidates/components/candidate-listings/candidate-listings";

import type { CandidateModel } from "./models/candidate.model";
import type { ApplicationModel } from "./models/application.model";

import { CANDIDATES_MOCK } from "./mocks/candidates.mock";
import { APPLICATIONS_MOCK } from "./mocks/applications.mock";

import { AuthSessionService } from "../../core/auth/services/auth-session.service";

@Component({
  imports: [PageHeader, SummaryCard, CandidateListings],
  selector: "candidates",
  styleUrl: "./candidates.scss",
  templateUrl: "./candidates.html",
})
export class Candidates {
  readonly downloadIcon = LucideDownload;
  readonly plusIcon = LucidePlus;

  readonly candidates = signal<CandidateModel[]>(CANDIDATES_MOCK);
  readonly applications = signal<ApplicationModel[]>(APPLICATIONS_MOCK);

  private readonly _authSession = inject(AuthSessionService);
  readonly currentRecruiterId = this._authSession.currentRecruiterId;

  readonly totalCandidatesCount = computed(() => this.candidates().length);

  readonly newCandidatesThisMonthCount = computed(() => {
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();

    return this.candidates().filter((c) => {
      const createdAtNormalized = new Date(c.createdAt);

      return (
        createdAtNormalized.getMonth() === month &&
        createdAtNormalized.getFullYear() === year
      );
    }).length;
  });

  readonly inInterview = computed(() => {
    const candidateIds = this.applications()
      .filter((a) => a.stage === "interview")
      .map((a) => a.candidateId);

    return new Set(candidateIds).size;
  });

  readonly hiredCandidatesCount = computed(() => {
    const hiredIds = this.applications()
      .filter((h) => h.stage === "hired")
      .map((h) => h.candidateId);

    return new Set(hiredIds).size;
  });

  readonly summaryCards = computed(() => [
    {
      key: "total",
      title: "Total Candidates",
      count: this.totalCandidatesCount(),
      icon: LucideUsersRound,
      featured: true,
    },
    {
      key: "new",
      title: "New This Month",
      count: this.newCandidatesThisMonthCount(),
      icon: LucideUserPlus,
      featured: false,
    },
    {
      key: "interview",
      title: "In Interview",
      count: this.inInterview(),
      icon: LucideCalendarDays,
      featured: false,
    },
    {
      key: "hired",
      title: "Hired",
      count: this.hiredCandidatesCount(),
      icon: LucideBadgeCheck,
      featured: false,
    },
  ]);
}
