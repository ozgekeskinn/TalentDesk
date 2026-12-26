import { ValidatorFn } from "@angular/forms";

export const salaryRangeValidator: ValidatorFn = (form) => {
  const minimumSalary = form.get("minimumSalary")?.value;
  const maximumSalary = form.get("maximumSalary")?.value;
  const showPayRange = form.get("showPayRange")?.value;

  if (
    minimumSalary != null &&
    maximumSalary != null &&
    minimumSalary > maximumSalary
  ) {
    return { salaryRange: true };
  }

  if (showPayRange && (minimumSalary == null || maximumSalary == null)) {
    return { payRangeRequired: true };
  }
  return null;
};
