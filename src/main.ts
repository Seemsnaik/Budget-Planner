import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

// Destroy existing platform if it exists
if (platformBrowserDynamic().injector) {
  platformBrowserDynamic().destroy();
}

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
