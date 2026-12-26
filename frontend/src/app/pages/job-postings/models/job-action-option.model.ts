import type { JobAction } from "./job-action.type";
import type { LucideIconInput } from "@lucide/angular";

export interface JobActionOption {
  action: JobAction;
  label: string;
  danger?: boolean;
  icon: LucideIconInput;
}
