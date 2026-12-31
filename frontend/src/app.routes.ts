import type { Routes } from "@angular/router";
import { MainLayout } from "./app/layouts/main-layout/main-layout";

import { unsavedJobChangesGuard } from "./app/pages/job-postings/guards/unsaved-job-changes.guard";

export const routes: Routes = [
  {
    path: "",
    component: MainLayout,
    children: [
      {
        path: "",
        redirectTo: "dashboard",
        pathMatch: "full",
      },
      {
        path: "dashboard",
        title: "TalentDesk | Dashboard",
        loadComponent: () =>
          import("./app/pages/dashboard/dashboard").then((c) => c.Dashboard),
        data: { breadcrumb: "Dashboard" },
      },
      {
        path: "jobs",
        title: "TalentDesk | Job Postings",
        loadComponent: () =>
          import("./app/pages/job-postings/job-postings").then(
            (c) => c.JobPostings,
          ),
        data: { breadcrumb: "Job Postings" },
      },
      {
        path: "jobs/create",
        title: "TalentDesk | Create Job",
        loadComponent: () =>
          import("./app/pages/job-postings/create-job/create-job").then(
            (c) => c.CreateJob,
          ),
        data: { breadcrumb: "Create New Job" },
        canDeactivate: [unsavedJobChangesGuard],
      },
      {
        path: "jobs/:id/edit",
        title: "TalentDesk | Edit Job",
        loadComponent: () =>
          import("./app/pages/job-postings/edit-job/edit-job").then(
            (m) => m.EditJob,
          ),
        data: { breadcrumb: "Edit Job" },
        canDeactivate: [unsavedJobChangesGuard],
      },
      {
        path: "candidates",
        title: "TalentDesk | Candidates",
        loadComponent: () =>
          import("./app/pages/candidates/candidates").then((c) => c.Candidates),
        data: { breadcrumb: "Candidates" },
      },
      {
        path: "candidates/create",
        title: "TalentDesk | Create Candidate",
        loadComponent: () =>
          import("./app/pages/candidates/create-candidate/create-candidate").then(
            (c) => c.CreateCandidate,
          ),
        data: { breadcrumb: "Create Candidate" },
      },
      {
        path: "candidate/:id/edit",
        title: "TalentDesk | Edit Candidate",
        loadComponent: () =>
          import("./app/pages/candidates/create-candidate/create-candidate").then(
            (c) => c.CreateCandidate,
          ),
        data: { breadcrumb: "Edit Candidate" },
      },
      {
        path: "hiring-pipeline",
        title: "TalentDesk | Hiring Pipeline",
        loadComponent: () =>
          import("./app/pages/hiring-pipeline/hiring-pipeline").then(
            (m) => m.HiringPipeline,
          ),
        data: { breadcrumb: "Hiring Pipeline" },
      },
      {
        path: "interviews",
        title: "TalentDesk | Interviews",
        loadComponent: () =>
          import("./app/pages/interviews/interviews").then((c) => c.Interviews),
        data: { breadcrumb: "Interviews" },
      },
      {
        path: "interviews/schedule",
        title: "TalentDesk | Schedule Interview",
        loadComponent: () =>
          import("./app/pages/interviews/schedule-interview/schedule-interview").then(
            (i) => i.ScheduleInterview,
          ),
        data: { breadcrumb: "Schedule Interview" },
      },
    ],
  },
];
