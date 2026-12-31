import type { ApplicationModel } from "../../candidates/models/application.model";
import type { InterviewMode } from "./interview-mode.type";
import type { InterviewStatus } from "./interview-status.type";
import type { InterviewType } from "./interview-type.type";

export interface InterviewModel {
  id: string;
  organizationId: string;
  applicationId: ApplicationModel["id"];

  interviewerId: string;
  interviewerName: string;

  type: InterviewType;
  mode: InterviewMode;
  status: InterviewStatus;

  scheduledAt: string;
  durationMinutes: number;

  meetingUrl?: string | null;
  location?: string | null;
  notes?: string | null;

  createdAt: string;
  updatedAt: string;
}
