import { Component } from "@angular/core";

import type { DashboardStat } from "./models/dashboard-stat.model";
import type { PipelineStage } from "./models/pipeline-stage.model";
import type { AiReviewSummary } from "./models/ai-review-summary.model";
import type { RecentApplicant } from "./models/recent-applicant.model";

import {
  LucideBriefcaseBusiness,
  LucideUsersRound,
  LucideCalendarDays,
  LucideUserCheck,
  LucideDynamicIcon,
  LucideChevronDown,
  LucidePlus,
} from "@lucide/angular";

import { StatCard } from "./components/stat-card/stat-card";
import { HiringPipeline } from "./components/hiring-pipeline/hiring-pipeline";
import { TalentdeskAi } from "./components/talentdesk-ai/talentdesk-ai";
import { RecentApplicants } from "./components/recent-applicants/recent-applicants";

@Component({
  imports: [
    LucideDynamicIcon,
    StatCard,
    HiringPipeline,
    TalentdeskAi,
    RecentApplicants,
  ],
  selector: "dashboard",
  styleUrl: "./dashboard.scss",
  templateUrl: "./dashboard.html",
})
export class Dashboard {
  readonly calendarIcon = LucideCalendarDays;
  readonly chevronDownIcon = LucideChevronDown;
  readonly plusIcon = LucidePlus;

  readonly stats: DashboardStat[] = [
    {
      title: "Open jobs",
      value: 12,
      icon: LucideBriefcaseBusiness,
      change: 2,
      changeType: "count",
      changePeriod: "this month",
    },
    {
      title: "New applicants",
      value: 184,
      icon: LucideUsersRound,
      change: 18,
      changeType: "percentage",
      changePeriod: "vs. prior period",
    },
    {
      title: "Interviews scheduled",
      value: 26,
      icon: LucideCalendarDays,
      change: 6,
      changeType: "count",
      changePeriod: "this month",
    },
    {
      title: "Hires made",
      value: 8,
      icon: LucideUserCheck,
      change: 3,
      changeType: "count",
      changePeriod: "this month",
    },
  ];

  readonly openJobsCount =
    this.stats.find((stat) => stat.title === "Open jobs")?.value ?? 0;

  readonly pipelineStages: PipelineStage[] = [
    {
      name: "Applied",
      count: 108,
    },
    {
      name: "Screening",
      count: 54,
    },
    {
      name: "Interview",
      count: 31,
    },
    {
      name: "Offer",
      count: 11,
    },
    {
      name: "Hired",
      count: 8,
    },
  ];

  readonly aiReviewSummary: AiReviewSummary = {
    totalToReview: 7,
    matchedRequirements: 5,
    incompleteApplications: 2,
  };

  readonly recentApplicants: RecentApplicant[] = [
    {
      id: 1,
      name: "Diana Park",
      appliedFor: "Senior Product Designer",
      stage: "Screening",
      appliedAt: "2026-12-22",
    },
    {
      id: 2,
      name: "Malik Thompson",
      appliedFor: "Frontend Engineer",
      stage: "Applied",
      appliedAt: "2026-12-21",
    },
    {
      id: 3,
      name: "Sofia Reyes",
      appliedFor: "People Operations Lead",
      stage: "Interview",
      appliedAt: "2026-12-19",
    },
  ];
}
