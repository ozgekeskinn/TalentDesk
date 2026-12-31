import type { InterviewModel } from "./interview.model";

export type DailyInterviewItem = InterviewModel & {
  candidateName: string;
  jobTitle: string;
};
