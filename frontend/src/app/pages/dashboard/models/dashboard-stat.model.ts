import type { LucideIcon } from "@lucide/angular";

export interface DashboardStat {
  title: string;
  value: number;
  icon: LucideIcon;

  change: number;
  changeType: "percentage" | "count";
  changePeriod: string;
}
