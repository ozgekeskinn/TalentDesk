import { Component, input } from "@angular/core";
import { AiReviewSummary } from "../../models/ai-review-summary.model";
import {
  LucideArrowRight,
  LucideCircleCheck,
  LucideClock3,
  LucideDynamicIcon,
  LucideSparkles,
} from "@lucide/angular";

@Component({
  imports: [LucideDynamicIcon],
  selector: "app-talentdesk-ai",
  styleUrl: "./talentdesk-ai.scss",
  templateUrl: "./talentdesk-ai.html",
})
export class TalentdeskAi {
  readonly summary = input.required<AiReviewSummary>();

  readonly sparklesIcon = LucideSparkles;
  readonly checkIcon = LucideCircleCheck;
  readonly clockIcon = LucideClock3;
  readonly arrowRightIcon = LucideArrowRight;
}
