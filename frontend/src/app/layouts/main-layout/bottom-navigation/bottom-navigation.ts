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
  selector: "bottom-navigation",
  styleUrl: "./bottom-navigation.scss",
  templateUrl: "./bottom-navigation.html",
})
export class BottomNavigation {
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
      route: "/hiring-pipeline",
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
    {
      title: "Settings",
      route: "/settings",
      icon: LucideSettings,
    },
  ];
}
