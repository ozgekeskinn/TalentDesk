import { Component, computed, input } from "@angular/core";
import { PipelineStage } from "../../models/pipeline-stage.model";
import { LucideChevronDown, LucideDynamicIcon } from "@lucide/angular";

@Component({
  imports: [LucideDynamicIcon],
  selector: "app-hiring-pipeline",
  styleUrl: "./hiring-pipeline.scss",
  templateUrl: "./hiring-pipeline.html",
})
export class HiringPipeline {
  readonly stages = input.required<PipelineStage[]>();
  readonly openJobsCount = input.required<number>();

  readonly chevronDownIcon = LucideChevronDown;

  readonly maxCount = computed(() => {
    return Math.max(0, ...this.stages().map((stage) => stage.count));
  });

  readonly totalCandidates = computed(() => {
    return this.stages().reduce((total, stage) => total + stage.count, 0);
  });

  getProgressWidth(count: number): number {
    const max = this.maxCount();
    return max > 0 ? (count / max) * 100 : 0;
  }
}
