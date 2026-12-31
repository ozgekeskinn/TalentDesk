import { Component, inject, output, signal } from "@angular/core";
import { Router } from "@angular/router";

import {
  LucideArrowLeft,
  LucideCalendarPlus,
  LucideDynamicIcon,
} from "@lucide/angular";

import { InterviewForm } from "./components/interview-form/interview-form";

import type { InterviewFormValue } from "../models/interview-form-value.type";
import type { InterviewModel } from "../models/interview.model";

import { AUTH_USERS_MOCK } from "../../../core/auth/mocks/auth-users.mock";
import { AuthSessionService } from "../../../core/auth/services/auth-session.service";

@Component({
  imports: [InterviewForm, LucideDynamicIcon],
  selector: "schedule-interview",
  styleUrl: "./schedule-interview.scss",
  templateUrl: "./schedule-interview.html",
})
export class ScheduleInterview {
  readonly #router = inject(Router);
  readonly #authSession = inject(AuthSessionService);

  readonly formValidated = signal(false);

  readonly createIcon = LucideCalendarPlus;
  readonly backIcon = LucideArrowLeft;

  onInterviewScheduled(data: InterviewFormValue): void {
    const dateTime = new Date(`${data.date}T${data.startTime}`);

    if (Number.isNaN(dateTime.getTime())) return;

    const scheduledAt = dateTime.toISOString();

    const interviewer = Object.values(AUTH_USERS_MOCK).find(
      (user) => user.id === data.interviewerId,
    );

    if (!interviewer) return;

    const interviewerName = interviewer.fullName;
    const now = new Date().toISOString();

    const organizationId = this.#authSession.currentOrganizationId();

    if (!organizationId) return;

    const interview: InterviewModel = {
      id: crypto.randomUUID(),
      organizationId,

      applicationId: data.applicationId,

      interviewerId: data.interviewerId,
      interviewerName,

      type: data.type,
      mode: data.mode,
      status: "scheduled",

      scheduledAt,
      durationMinutes: data.durationMinutes,

      meetingUrl:
        data.mode === "video" ? data.meetingUrl?.trim() || null : null,
      location:
        data.mode === "in_person" ? data.location?.trim() || null : null,
      notes: data.notes?.trim() || null,

      createdAt: now,
      updatedAt: now,
    };
  }

  onCancel(): void {
    this.#router.navigate(["/interviews"]);
  }
}
