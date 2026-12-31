import type { CandidateModel } from "./candidate.model";
import type { JobListing } from "../../job-postings/models/job-listing.model";

// Form data only. IDs, timestamps, favorites and organization ownership
// belong to the application/backend, not to the candidate creation form.
export type CandidateFormValue = Pick<
  CandidateModel,
  "fullName" | "email" | "phone" | "location" | "skills"
> & {
  jobId: JobListing["id"] | null;
};
