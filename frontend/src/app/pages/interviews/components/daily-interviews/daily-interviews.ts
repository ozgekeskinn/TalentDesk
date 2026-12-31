import { Component, input } from "@angular/core";

import { DailyInterviewItem } from "../../models/daily-interview-item.model";

import { DatePipe } from "@angular/common";

@Component({
  imports: [DatePipe],
  selector: "daily-interviews",
  styleUrl: "./daily-interviews.scss",
  templateUrl: "./daily-interviews.html",
})
export class DailyInterviews {
  readonly selectedDate = input.required<Date>();
  readonly interviews = input.required<DailyInterviewItem[]>();

  getInitials(fullName: string): string {
    return fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  }
}
