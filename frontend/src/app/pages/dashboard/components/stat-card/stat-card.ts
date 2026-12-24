import { Component, input } from "@angular/core";
import type { DashboardStat } from "../../models/dashboard-stat.model";
import { LucideDynamicIcon } from "@lucide/angular";

@Component({
  imports: [LucideDynamicIcon],
  selector: "app-stat-card",
  styleUrl: "./stat-card.scss",
  templateUrl: "./stat-card.html",
})
export class StatCard {
  readonly stat = input.required<DashboardStat>();
}
