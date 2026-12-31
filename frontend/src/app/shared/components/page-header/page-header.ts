import { Component, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { LucideDownload, LucideDynamicIcon, LucidePlus } from "@lucide/angular";

@Component({
  imports: [LucideDynamicIcon, RouterLink],
  selector: "page-header",
  styleUrl: "./page-header.scss",
  templateUrl: "./page-header.html",
})
export class PageHeader {
  readonly eyebrow = input<string>("Hiring Operations");
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();

  readonly link = input.required<string>();
  readonly btn = input.required<string>();

  readonly downloadIcon = LucideDownload;
  readonly plusIcon = LucidePlus;
}
