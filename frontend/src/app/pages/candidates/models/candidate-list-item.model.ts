import type { ApplicationStage } from "./application-stage.type";
import type { CandidateModel } from "./candidate.model";

export interface CandidateListItem {
  id: CandidateModel["id"];
  fullName: string;
  email: string;
  avatarUrl?: string;
  skills: string[];
  jobTitle: string | null;
  stage: ApplicationStage | null;
  location: string;
  updatedAt: string;
  isFavorite: boolean;
  assignedRecruiterId: string | null;
}
