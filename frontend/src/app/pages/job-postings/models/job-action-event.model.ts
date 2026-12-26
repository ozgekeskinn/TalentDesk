import type { JobListing } from "./job-listing.model";
import type { JobAction } from "./job-action.type";

export interface JobActionEvent {
  jobId: JobListing["id"];
  action: JobAction;
}
