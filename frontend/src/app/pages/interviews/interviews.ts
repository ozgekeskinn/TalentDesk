import { Component, computed, signal } from "@angular/core";

import { PageHeader } from "../../shared/components/page-header/page-header";
import { SummaryCard } from "../../shared/components/summary-card/summary-card";
import { InterviewCalendar } from "./components/interview-calendar/interview-calendar";
import { DailyInterviews } from "./components/daily-interviews/daily-interviews";

import type { InterviewModel } from "./models/interview.model";
import type { InterviewType } from "./models/interview-type.type";
import type { InterviewStatus } from "./models/interview-status.type";
import type { DailyInterviewItem } from "./models/daily-interview-item.model";

import {
  LucideCalendarDays,
  LucideCheck,
  LucideUsersRound,
  LucideZap,
} from "@lucide/angular";

import { INTERVIEWS_MOCK } from "./mocks/interviews.mock";
import { JOB_LISTINGS_MOCK } from "../job-postings/mocks/job-listings.mock";
import { APPLICATIONS_MOCK } from "../candidates/mocks/applications.mock";
import { CANDIDATES_MOCK } from "../candidates/mocks/candidates.mock";

@Component({
  imports: [PageHeader, SummaryCard, InterviewCalendar, DailyInterviews],
  selector: "interviews",
  styleUrl: "./interviews.scss",
  templateUrl: "./interviews.html",
})
export class Interviews {
  readonly interviews = signal<InterviewModel[]>([...INTERVIEWS_MOCK]);
  readonly candidates = CANDIDATES_MOCK;

  readonly searchTerm = signal("");
  readonly selectedJob = signal("all");
  readonly selectedInterviewer = signal("all");
  readonly selectedType = signal("all");
  readonly selectedStatus = signal("all");

  readonly selectedDate = signal<Date>(new Date());

  readonly activeView = signal<"calendar" | "list">("calendar");

  readonly currentPage = signal<number>(1);
  readonly pageSize = 5;

  readonly sortDirection = signal<"asc" | "desc">("desc");

  readonly sortedInterviews = computed(() => {
    return [...this.filteredInterviews()].sort((a, b) => {
      const difference = Date.parse(b.scheduledAt) - Date.parse(a.scheduledAt);
      return this.sortDirection() === "desc" ? difference : -difference;
    });
  });

  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredInterviews().length / this.pageSize)),
  );

  readonly effectivePage = computed(() =>
    Math.min(this.currentPage(), this.totalPages()),
  );

  readonly paginatedInterviews = computed(() => {
    const startIndex = (this.effectivePage() - 1) * this.pageSize;

    return this.sortedInterviews().slice(
      startIndex,
      startIndex + this.pageSize,
    );
  });

  readonly summaryCard = computed(() => [
    {
      key: "totalInterviews",
      title: "Total Interviews",
      count: this.filteredInterviews().length,
      icon: LucideUsersRound,
      featured: true,
    },
    {
      key: "today",
      title: "Today",
      count: this.filteredInterviews().filter(
        (interview) =>
          new Date(interview.scheduledAt).toDateString() ===
          new Date().toDateString(),
      ).length,
      icon: LucideCalendarDays,
      featured: false,
    },
    {
      key: "upcoming",
      title: "Upcoming",
      count: this.filteredInterviews().filter(
        (interview) =>
          new Date(interview.scheduledAt).getTime() > Date.now() &&
          interview.status === "scheduled",
      ).length,
      icon: LucideZap,
      featured: false,
    },
    {
      key: "completed",
      title: "Completed",
      count: this.filteredInterviews().filter(
        (interview) => interview.status === "completed",
      ).length,

      icon: LucideCheck,
      featured: false,
    },
  ]);

  readonly availableJobs = JOB_LISTINGS_MOCK;
  readonly applications = APPLICATIONS_MOCK;

  readonly availableInterviewers = [
    ...new Set(this.interviews().map((i) => i.interviewerName)),
  ].sort();

  readonly interviewTypes: InterviewType[] = [
    "hr",
    "technical",
    "hiring_manager",
    "final",
  ];

  readonly statuses: InterviewStatus[] = [
    "scheduled",
    "in_progress",
    "completed",
    "cancelled",
  ];

  readonly filteredInterviews = computed(() => {
    const interviews = this.interviews();
    const query = this.searchTerm().trim().toLowerCase();

    return interviews.filter((interview) => {
      const application = this.applications.find(
        (app) => app.id === interview.applicationId,
      );

      if (!application) return false;

      const candidate = this.candidates.find(
        (c) => c.id === application.candidateId,
      );

      const job = this.availableJobs.find((j) => j.id === application.jobId);

      const matchesSearch =
        query === "" ||
        (candidate?.fullName.toLowerCase().includes(query) ?? false) ||
        (job?.title.toLowerCase().includes(query) ?? false);

      const matchesJob =
        this.selectedJob() === "all" || this.selectedJob() === String(job?.id);

      const matchesInterviewer =
        this.selectedInterviewer() === "all" ||
        this.selectedInterviewer() === interview.interviewerName;

      const matchesType =
        this.selectedType() === "all" || this.selectedType() === interview.type;

      const matchesStatus =
        this.selectedStatus() === "all" ||
        this.selectedStatus() === interview.status;

      return (
        matchesSearch &&
        matchesJob &&
        matchesInterviewer &&
        matchesType &&
        matchesStatus
      );
    });
  });

  readonly selectedDayInterviews = computed(() => {
    const selectedDate = this.selectedDate();

    return this.filteredInterviews()
      .filter(
        (interview) =>
          new Date(interview.scheduledAt).toDateString() ===
          selectedDate.toDateString(),
      )
      .sort((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt));
  });

  readonly selectedDayItems = computed<DailyInterviewItem[]>(() => {
    return this.selectedDayInterviews().flatMap((interview) => {
      const application = this.applications.find(
        (app) => app.id === interview.applicationId,
      );

      if (!application) return [];

      const candidate = this.candidates.find(
        (c) => c.id === application.candidateId,
      );

      const job = this.availableJobs.find((j) => j.id === application.jobId);

      if (!candidate || !job) return [];

      return {
        ...interview,
        candidateName: candidate.fullName,
        jobTitle: job.title,
      };
    });
  });
}
