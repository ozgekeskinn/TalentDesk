export interface CandidateModel {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;

  skills: string[];
  avatarUrl?: string;
  assignedRecruiterId: string | null;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}
