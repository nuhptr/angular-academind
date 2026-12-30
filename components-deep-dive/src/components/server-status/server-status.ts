import {
  afterNextRender,
  Component,
  DestroyRef,
  effect,
  inject,
  OnInit,
  signal,
} from '@angular/core';

import type { ServerStatus } from '@/models';

const STATUS_SEQUENCE: readonly ServerStatus[] = [
  'online',
  'offline',
  'unknown',
];

/**
 * Monitors simulated server health while demonstrating `OnInit`, `DestroyRef`,
 * `effect()`, and `afterNextRender()` lifecycle hooks.
 */
@Component({
  selector: 'app-server-status',
  templateUrl: './server-status.html',
})
export class ServerStatusComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  /**
   * Current server health state updated periodically or manually.
   */
  readonly currentStatus = signal<ServerStatus>('online');

  /**
   * Timestamp captured once after the first browser render completes.
   */
  readonly initializedAt = signal<string>('Waiting for browser render...');

  /**
   * Number of status transitions observed by the reactive `effect()`.
   */
  readonly transitionCount = signal<number>(0);

  constructor() {
    effect(() => {
      const activeStatus = this.currentStatus();
      console.debug(`[ServerStatus] Active status changed to: ${activeStatus}`);
    });

    afterNextRender(() => {
      this.initializedAt.set(new Date().toLocaleTimeString());
    });
  }

  /**
   * Starts a polling timer and registers automatic cleanup with `DestroyRef`.
   */
  ngOnInit(): void {
    const intervalHandle = setInterval(() => {
      this.cycleStatus();
    }, 5000);

    this.destroyRef.onDestroy(() => {
      clearInterval(intervalHandle);
    });
  }

  /**
   * Advances the simulated server state to the next value in the status cycle.
   */
  cycleStatus(): void {
    const currentIndex = STATUS_SEQUENCE.indexOf(this.currentStatus());
    const nextIndex = (currentIndex + 1) % STATUS_SEQUENCE.length;

    this.currentStatus.set(STATUS_SEQUENCE[nextIndex]);
    this.transitionCount.update((previousCount) => previousCount + 1);
  }
}
