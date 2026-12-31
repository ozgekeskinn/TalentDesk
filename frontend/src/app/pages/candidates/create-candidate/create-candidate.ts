import { Component, inject, signal } from "@angular/core";

import { CandidateForm } from "../components/candidate-form/candidate-form";
import { Router } from "@angular/router";
import { CandidateFormValue } from "../models/candidate-form-value.type";

import {
  LucideDynamicIcon,
  LucideUserRoundPlus,
  LucideArrowLeft,
} from "@lucide/angular";

@Component({
  imports: [CandidateForm, LucideDynamicIcon],
  selector: "create-candidate",
  styleUrl: "./create-candidate.scss",
  templateUrl: "./create-candidate.html",
})
export class CreateCandidate {
  readonly #router = inject(Router);

  readonly formValidated = signal(false);

  readonly createIcon = LucideUserRoundPlus;
  readonly backIcon = LucideArrowLeft;

  onCandidateCreated(data: CandidateFormValue): void {
    this.formValidated.set(true);
  }

  onCancel(): void {
    void this.#router.navigate(["/candidates"]);
  }
}
