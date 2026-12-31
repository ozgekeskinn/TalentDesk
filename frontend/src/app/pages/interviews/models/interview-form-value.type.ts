import type { InterviewModel } from "./interview.model";

export type InterviewFormValue = Pick<
  InterviewModel,
  | "applicationId"
  | "interviewerId"
  | "type"
  | "mode"
  | "durationMinutes"
  | "meetingUrl"
  | "location"
  | "notes"
> & {
  date: string;
  startTime: string;
};
