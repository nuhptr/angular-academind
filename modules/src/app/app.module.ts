import { NgModule, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {
  HeaderComponent,
  SharedModule,
  TasksModule,
  UserComponent,
} from '@/components';
import { App } from './app';

/**
 * Root NgModule wiring `BrowserModule`, `SharedModule`, and `TasksModule`
 * and bootstrapping the root `App` component.
 */
@NgModule({
  declarations: [App, HeaderComponent, UserComponent],
  bootstrap: [App],
  imports: [BrowserModule, SharedModule, TasksModule],
  providers: [provideZonelessChangeDetection()],
})
export class AppModule {}
