import { Component, inject, signal } from "@angular/core";
import { ActivatedRoute, Router, NavigationEnd } from "@angular/router";

import { filter } from "rxjs";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";

@Component({
  imports: [],
  selector: "breadcrumb",
  styleUrl: "./breadcrumb.scss",
  templateUrl: "./breadcrumb.html",
})
export class Breadcrumb {
  readonly #router = inject(Router);
  readonly pageName = signal<string>("");

  constructor() {
    this.#router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.updateBreadcrumb();
      });

    if (this.#router.navigated) this.updateBreadcrumb();
  }

  private updateBreadcrumb(): void {
    let currentRoute = this.#router.routerState.snapshot.root;

    while (currentRoute.firstChild) {
      currentRoute = currentRoute.firstChild;
    }

    const pageTitle = currentRoute.data["breadcrumb"];
    this.pageName.set(pageTitle ?? "");
  }
}
