import { Component, input } from "@angular/core";
import { LucideDynamicIcon, LucideIcon } from "@lucide/angular";

@Component({
  imports: [LucideDynamicIcon],
  selector: "job-summary-card",
  styleUrl: "./job-summary-card.scss",
  templateUrl: "./job-summary-card.html",
})
export class JobSummaryCard {
  readonly title = input.required<string>();
  readonly count = input.required<number>();
  readonly icon = input.required<LucideIcon>();
  readonly featured = input<boolean>(false);
}
