import { computed, Service, signal } from "@angular/core";
import { CURRENT_USER_MOCK } from "../mocks/current-user.mock";
import type { AuthUser } from "../models/auth-user.model";

@Service()
export class AuthSessionService {
  private readonly _currentUser = signal<AuthUser | null>(CURRENT_USER_MOCK);

  readonly currentUser = this._currentUser.asReadonly();

  readonly currentRecruiterId = computed<string | null>(() => {
    const user = this.currentUser();
    return user?.role === "recruiter" ? user.id : null;
  });

  readonly currentOrganizationId = computed<string | null>(
    () => this.currentUser()?.organizationId ?? null,
  );

  setCurrentUser(user: AuthUser | null): void {
    this._currentUser.set(user);
  }
}
