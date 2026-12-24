export interface RecentApplicant {
  id: number;
  name: string;
  appliedFor: string;
  stage: "Applied" | "Screening" | "Interview" | "Offer" | "Hired";
  appliedAt: string;
}
