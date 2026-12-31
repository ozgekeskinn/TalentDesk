import { Component, input } from "@angular/core";
import { LucideDynamicIcon, LucideIcon } from "@lucide/angular";

@Component({
  imports: [LucideDynamicIcon],
  selector: "summary-card",
  styleUrl: "./summary-card.scss",
  templateUrl: "./summary-card.html",
})
export class SummaryCard {
  readonly title = input.required<string>();
  readonly count = input.required<number>();
  readonly icon = input.required<LucideIcon>();
  readonly featured = input<boolean>(false);
}
