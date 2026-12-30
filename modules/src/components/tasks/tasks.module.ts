import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../card/shared.module';
import { NewTaskComponent } from './new-task/new-task';
import { TaskComponent } from './task/task';
import { TasksComponent } from './tasks';

/**
 * Feature NgModule encapsulating task listing, task completion, and task creation.
 * Exports only `TasksComponent` as the public entry point for `AppModule`.
 */
@NgModule({
  declarations: [TasksComponent, TaskComponent, NewTaskComponent],
  exports: [TasksComponent],
  imports: [CommonModule, FormsModule, SharedModule],
})
export class TasksModule {}
