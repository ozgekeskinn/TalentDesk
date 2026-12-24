import { Component, input, output } from "@angular/core";
import {
  LucideBell,
  LucideDynamicIcon,
  LucideMenu,
  LucideSearch,
} from "@lucide/angular";
import { Breadcrumb } from "./breadcrumb/breadcrumb";

@Component({
  imports: [LucideDynamicIcon, Breadcrumb],
  selector: "app-header",
  styleUrl: "./header.scss",
  templateUrl: "./header.html",
})
export class Header {
  readonly searchIcon = LucideSearch;
  readonly bellIcon = LucideBell;
  readonly menuIcon = LucideMenu;

  readonly isMenuOpen = input(false);
  readonly menuToggle = output<void>();
}
