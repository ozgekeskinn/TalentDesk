import type { Routes } from "@angular/router";
import { MainLayout } from "./app/layouts/main-layout/main-layout";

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
    ],
  },
];
