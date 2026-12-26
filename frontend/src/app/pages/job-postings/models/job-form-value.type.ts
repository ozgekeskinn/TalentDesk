import type { JobWorkModel } from "./job-work-model.type";
import type { JobExperienceLevel } from "./job-experience-level.type";

export type JobFormValue = {
  // Job Basics
  jobTitle: string;
  department: string;
  employmentType: string;
  workModel: JobWorkModel | "";
  experienceLevel: JobExperienceLevel | "";
  location: string;

  // Job Details
  description: string;
  responsibilities: string;
  requirements: string;
  requiredSkills: string[];

  // Compensation & Benefits
  currency: string;
  payPeriod: string;
  minimumSalary: number | null;
  maximumSalary: number | null;
  benefits: string;
  showPayRange: boolean;

  // Hiring & Publishing
  hiringLead: string;
  applicationDeadline: string;
  showOnCareersPage: boolean;
};
