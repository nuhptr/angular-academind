import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Subscription } from 'rxjs';
import { CustomStreamService } from '@/services';

/**
 * Root component demonstrating RxJS Observables, pipeable operators,
 * Signal <-> Observable interop (toObservable / toSignal), and DestroyRef cleanup.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
})
export class App implements OnInit {
  private readonly customStreamService = inject(CustomStreamService);
  private readonly destroyRef = inject(DestroyRef);
  private heartbeatSubscription?: Subscription;

  readonly clickCount = signal<number>(0);
  readonly clickCount$ = toObservable(this.clickCount);
  readonly clickLogs = signal<string[]>([]);

  readonly interval$ = this.customStreamService.createDoubledIntervalStream(1000);
  readonly intervalSignal = toSignal(this.interval$, { initialValue: 0 });

  readonly heartbeatLogs = signal<string[]>([]);
  readonly isHeartbeatActive = signal<boolean>(false);

  /**
   * Subscribes to the signal-derived Observable and starts the custom heartbeat stream,
   * registering teardown handlers with DestroyRef to prevent memory leaks.
   */
  ngOnInit(): void {
    const clickSubscription = this.clickCount$.subscribe((currentCount) => {
      const timestamp = new Date().toLocaleTimeString();
      this.clickLogs.update((previousLogs) => [
        `clickCount$ emitted ${currentCount} (${timestamp})`,
        ...previousLogs.slice(0, 5),
      ]);
    });

    this.destroyRef.onDestroy(() => {
      clickSubscription.unsubscribe();
      this.heartbeatSubscription?.unsubscribe();
    });

    this.onRestartHeartbeat();
  }

  /**
   * Increments the clickCount signal, triggering a new emission on clickCount$.
   */
  onIncrementClick(): void {
    this.clickCount.update((previousCount) => previousCount + 1);
  }

  /**
   * Resets the clickCount signal and clears the click emission log.
   */
  onResetClick(): void {
    this.clickCount.set(0);
    this.clickLogs.set([]);
  }

  /**
   * Restarts the custom Observable heartbeat stream after cleaning up any active subscription.
   */
  onRestartHeartbeat(): void {
    this.heartbeatSubscription?.unsubscribe();
    this.heartbeatLogs.set([]);
    this.isHeartbeatActive.set(true);

    this.heartbeatSubscription = this.customStreamService
      .createCustomHeartbeatStream(1500, 6)
      .subscribe({
        next: (message) => {
          this.heartbeatLogs.update((previousLogs) => [message, ...previousLogs]);
        },
        complete: () => {
          this.isHeartbeatActive.set(false);
          this.heartbeatLogs.update((previousLogs) => [
            'Stream completed & timer cleaned up.',
            ...previousLogs,
          ]);
        },
      });
  }
}
