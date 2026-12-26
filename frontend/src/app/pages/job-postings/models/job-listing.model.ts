import { JobStatus } from "./job-status.type";

export interface JobListing {
  id: number;
  code: string;
  title: string;
  department: string;
  employmentType: string;
  workModel: string;
  status: JobStatus;
  applicantCount: number;
  updatedAt: string;
}
