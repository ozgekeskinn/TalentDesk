import { Component, signal } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { BottomNavigation } from "./bottom-navigation/bottom-navigation";
import { Header } from "./header/header";

@Component({
  imports: [RouterOutlet, BottomNavigation, Header],
  selector: "main-layout",
  styleUrl: "./main-layout.scss",
  templateUrl: "./main-layout.html",
})
export class MainLayout {
  readonly isSidebarOpen = signal(false);

  toggleSidebar(): void {
    this.isSidebarOpen.update((current) => !current);
  }

  closeSidebar(): void {
    this.isSidebarOpen.set(false);
  }
}
