import { Component, signal } from '@angular/core';

import {
  ReactiveLoginComponent,
  ReactiveSignupComponent,
  TemplateLoginComponent,
} from '@/components';
import { FORM_LAB_TABS } from '@/data';
import type { FormTab } from '@/models';

/**
 * Root Angular Forms Lab shell hosting a signal-driven tab switcher
 * so learners can compare Template-Driven and Reactive Forms side-by-side.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TemplateLoginComponent, ReactiveLoginComponent, ReactiveSignupComponent],
  templateUrl: './app.html',
})
export class App {
  /** Tab definitions rendered in the top navigation bar. */
  readonly tabs = FORM_LAB_TABS;

  /** Currently active form lab tab managed as an Angular Signal. */
  readonly activeTab = signal<FormTab>('template-login');

  /** Switches the visible form lab panel to the selected tab. */
  selectTab(tab: FormTab): void {
    this.activeTab.set(tab);
  }
}
