import { Component } from '@angular/core';

import { LEARNING_RESOURCES } from '@/data';
import { SafeLinkDirective } from '@/directives';
import type { LearningResource } from '@/models';

/**
 * Displays curated external Angular learning resources enhanced with SafeLinkDirective.
 */
@Component({
  selector: 'app-learning-resources',
  imports: [SafeLinkDirective],
  templateUrl: './learning-resources.html',
})
export class LearningResourcesComponent {
  readonly resources: readonly LearningResource[] = LEARNING_RESOURCES;
}
