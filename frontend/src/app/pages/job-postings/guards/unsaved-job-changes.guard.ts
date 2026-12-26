import type { CanDeactivateFn } from "@angular/router";

type HasUnsavedChanges = {
  hasUnsavedChanges(): boolean;
};

export const unsavedJobChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (
  component,
) => {
  if (!component.hasUnsavedChanges()) {
    return true;
  }

  return window.confirm(
    "You have unsaved changes. Are you sure you want to leave?",
  );
};
