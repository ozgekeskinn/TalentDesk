import { Component, computed, input, output, signal } from "@angular/core";

import type { InterviewModel } from "../../models/interview.model";

@Component({
  imports: [],
  selector: "interview-calendar",
  styleUrl: "./interview-calendar.scss",
  templateUrl: "./interview-calendar.html",
})
export class InterviewCalendar {
  readonly selectedDate = input.required<Date>();
  readonly interviews = input.required<InterviewModel[]>();

  readonly dateSelected = output<Date>();

  readonly displayedMonth = signal(
    new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  );

  readonly weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  readonly calendarDays = computed(() => {
    const displayedMonth = this.displayedMonth();

    const year = displayedMonth.getFullYear();
    const month = displayedMonth.getMonth();

    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const startOffset = (firstDayOfMonth + 6) % 7;

    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(year, month, index - startOffset + 1);

      return {
        date,
        isCurrentMonth:
          date.getMonth() === month && date.getFullYear() === year,
      };
    });
  });

  readonly monthLabel = computed(() =>
    this.displayedMonth().toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    }),
  );

  previousMonth(): void {
    const currentMonth = this.displayedMonth();

    const previous = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() - 1,
      1,
    );

    this.displayedMonth.set(previous);
    this.dateSelected.emit(previous);
  }

  nextMonth(): void {
    const currentMonth = this.displayedMonth();

    const next = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() + 1,
      1,
    );

    this.displayedMonth.set(next);
    this.dateSelected.emit(next);
  }

  selectDate(date: Date): void {
    this.dateSelected.emit(date);
  }
}
