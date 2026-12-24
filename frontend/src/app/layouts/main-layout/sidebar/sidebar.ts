import { Component } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import {
  LucideBriefcaseBusiness,
  LucideCalendarDays,
  LucideColumns3,
  LucideDynamicIcon,
  LucideLayoutDashboard,
  LucideSettings,
  LucideSparkles,
  LucideUsersRound,
  type LucideIcon,
} from "@lucide/angular";

export interface NavigationItem {
  title: string;
  route: string;
  icon: LucideIcon;
}

@Component({
  imports: [LucideDynamicIcon, RouterLink, RouterLinkActive],
  selector: "sidebar",
  styleUrl: "./sidebar.scss",
  templateUrl: "./sidebar.html",
})
export class Sidebar {
  navigationItems: NavigationItem[] = [
    {
      title: "Dashboard",
      route: "/dashboard",
      icon: LucideLayoutDashboard,
    },
    {
      title: "Job Postings",
      route: "/jobs",
      icon: LucideBriefcaseBusiness,
    },
    {
      title: "Candidates",
      route: "/candidates",
      icon: LucideUsersRound,
    },
    {
      title: "Hiring Pipeline",
      route: "/pipeline",
      icon: LucideColumns3,
    },
    {
      title: "Interviews",
      route: "/interviews",
      icon: LucideCalendarDays,
    },
    {
      title: "AI Assistant",
      route: "/ai-assistant",
      icon: LucideSparkles,
    },
  ];

  footerItems: NavigationItem = {
    title: "Settings",
    route: "/settings",
    icon: LucideSettings,
  };
}
