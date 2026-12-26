import { Component, computed, input, output } from "@angular/core";

import { OverlayModule, type ConnectedPosition } from "@angular/cdk/overlay";

import type { JobListing } from "../../models/job-listing.model";
import type { JobActionOption } from "../../models/job-action-option.model";
import { JobStatus } from "../../models/job-status.type";
import type { JobActionEvent } from "../../models/job-action-event.model";
import type { JobAction } from "../../models/job-action.type";
import {
  LucideArchive,
  LucideDynamicIcon,
  LucideEye,
  LucidePause,
  LucidePencil,
  LucidePlay,
  LucideRotateCcw,
  LucideSend,
  LucideTrash,
} from "@lucide/angular";

@Component({
  imports: [OverlayModule, LucideDynamicIcon],
  selector: "job-actions-menu",
  styleUrl: "./job-actions-menu.scss",
  templateUrl: "./job-actions-menu.html",
})
export class JobActionsMenu {
  readonly job = input.required<JobListing>();
  readonly isOpen = input.required<boolean>();

  readonly menuToggle = output<JobListing["id"]>();
  onToggleMenu(): void {
    this.menuToggle.emit(this.job().id);
  }

  readonly menuClose = output<JobListing["id"]>();
  onCloseMenu(): void {
    this.menuClose.emit(this.job().id);
  }

  readonly menuPositions: ConnectedPosition[] = [
    // Aşağı doğru açılma
    {
      originX: "end",
      originY: "bottom",
      overlayX: "end",
      overlayY: "top",
      offsetY: 6,
    },
    // Yukarı doğru açılma
    {
      originX: "end",
      originY: "bottom",
      overlayX: "end",
      overlayY: "bottom",
      offsetY: -6,
    },
  ];

  readonly actionSelected = output<JobActionEvent>();
  onActionSelect(action: JobAction): void {
    this.actionSelected.emit({
      jobId: this.job().id,
      action,
    });
  }

  readonly commonActions: JobActionOption[] = [
    {
      action: "view",
      label: "View Details",
      icon: LucideEye,
    },
    {
      action: "edit",
      label: "Edit Job",
      icon: LucidePencil,
    },
  ];

  readonly statusActions: Record<JobStatus, JobActionOption[]> = {
    active: [
      { action: "hold", label: "Put on Hold", icon: LucidePause },
      { action: "close", label: "Close Job", icon: LucideArchive },
    ],

    draft: [
      { action: "publish", label: "Publish Job", icon: LucideSend },
      {
        action: "delete",
        label: "Delete Job",
        danger: true,
        icon: LucideTrash,
      },
    ],

    on_hold: [
      { action: "resume", label: "Resume Job", icon: LucidePlay },
      { action: "close", label: "Close Job", icon: LucideArchive },
    ],

    closed: [
      { action: "reopen", label: "Reopen Job", icon: LucideRotateCcw },
      {
        action: "delete",
        label: "Delete Job",
        danger: true,
        icon: LucideTrash,
      },
    ],
  };

  readonly availableActions = computed<JobActionOption[]>(() => {
    const status = this.job().status;
    const specificActions = this.statusActions[status];
    return [...this.commonActions, ...specificActions];
  });
}
