import type { AuthUser } from "../models/auth-user.model";

const organizationId = "org-demo-001";

export const AUTH_USERS_MOCK = {
  "recruiter-001": {
    id: "recruiter-001",
    fullName: "Olivia Bennett",
    role: "recruiter",
    organizationId,
  },

  "recruiter-002": {
    id: "recruiter-002",
    fullName: "James Wilson",
    role: "recruiter",
    organizationId,
  },
} satisfies Record<string, AuthUser>;
