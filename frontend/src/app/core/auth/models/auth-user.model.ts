export type UserRole = "recruiter" | "admin";

export interface AuthUser {
  id: string;
  fullName: string;
  role: UserRole;
  organizationId: string;
}
