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
        loadComponent: () =>
          import("./app/pages/dashboard/dashboard").then((c) => c.Dashboard),
        data: { breadcrumb: "Dashboard" },
      },
      {
        path: "jobs",
        loadComponent: () =>
          import("./app/pages/job-postings/job-postings").then(
            (c) => c.JobPostings,
          ),
        data: { breadcrumb: "Job Postings" },
      },
      {
        path: "jobs/create",
        loadComponent: () =>
          import("./app/pages/job-postings/create-job/create-job").then(
            (c) => c.CreateJob,
          ),
        data: { breadcrumb: "Create New Job" },
        canDeactivate: [unsavedJobChangesGuard],
      },
      {
        path: "jobs/:id/edit",
        loadComponent: () =>
          import("./app/pages/job-postings/edit-job/edit-job").then(
            (m) => m.EditJob,
          ),
        data: { breadcrumb: "Edit Job" },
        canDeactivate: [unsavedJobChangesGuard],
      },
    ],
  },
];
