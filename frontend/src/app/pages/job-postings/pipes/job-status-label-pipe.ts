import { Pipe, PipeTransform } from "@angular/core";
import type { JobStatus } from "../models/job-status.type";

@Pipe({
  name: "jobStatusLabel",
})
export class JobStatusLabelPipe implements PipeTransform {
  transform(value: JobStatus): unknown {
    const labels: Record<JobStatus, string> = {
      active: "Active",
      draft: "Draft",
      on_hold: "On Hold",
      closed: "Closed",
    };

    return labels[value];
  }
}
