import { NgModule } from '@angular/core';
import { CardComponent } from './card';

/**
 * Shared NgModule declaring and exporting reusable UI primitives
 * so both `AppModule` and `TasksModule` can render `<app-card>`.
 */
@NgModule({
  declarations: [CardComponent],
  exports: [CardComponent],
})
export class SharedModule {}
