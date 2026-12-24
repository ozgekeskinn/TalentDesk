import { Component } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { provideRouter } from "@angular/router";
import { routes } from "./app.routes";
import { App } from "./app/app";

bootstrapApplication(App, { providers: [provideRouter(routes)] }).catch(
  (error) => console.error(error),
);
