import type { CandidateModel } from "./candidate.model";
import type { JobListing } from "../../job-postings/models/job-listing.model";
import type { ApplicationStage } from "./application-stage.type";

export interface ApplicationModel {
  id: string;
  candidateId: CandidateModel["id"];
  jobId: JobListing["id"];
  stage: ApplicationStage;
  appliedAt: string;
  updatedAt: string;
}
