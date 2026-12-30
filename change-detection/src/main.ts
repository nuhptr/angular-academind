import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(AppComponent, appConfig).catch((bootstrapError: unknown) => {
  console.error('Failed to bootstrap change-detection application:', bootstrapError);
});
