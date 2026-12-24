import { Component, input } from "@angular/core";
import { DatePipe } from "@angular/common";

import type { RecentApplicant } from "../../models/recent-applicant.model";

@Component({
  imports: [DatePipe],
  selector: "app-recent-applicants",
  styleUrl: "./recent-applicants.scss",
  templateUrl: "./recent-applicants.html",
})
export class RecentApplicants {
  readonly applicants = input.required<RecentApplicant[]>();
}
