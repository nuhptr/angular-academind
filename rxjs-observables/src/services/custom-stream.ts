import { Injectable } from '@angular/core';
import { Observable, interval, map } from 'rxjs';

/**
 * Provides custom RxJS Observable streams for learning stream creation,
 * pipeable operators, and teardown cleanup.
 */
@Injectable({ providedIn: 'root' })
export class CustomStreamService {
  /**
   * Creates a custom Observable from scratch that emits periodic heartbeat messages
   * and clears its internal timer when unsubscribed or completed.
   */
  createCustomHeartbeatStream(
    intervalMilliseconds = 1500,
    maxEmissions = 6,
  ): Observable<string> {
    return new Observable<string>((subscriber) => {
      let emissionCount = 0;

      const timerHandle = setInterval(() => {
        emissionCount += 1;
        const timestamp = new Date().toLocaleTimeString();

        if (emissionCount > maxEmissions) {
          clearInterval(timerHandle);
          subscriber.complete();
          return;
        }

        subscriber.next(
          `Heartbeat #${emissionCount} emitted at ${timestamp}`,
        );
      }, intervalMilliseconds);

      return () => {
        clearInterval(timerHandle);
      };
    });
  }

  /**
   * Creates an RxJS interval stream transformed with the map operator
   * to emit doubled tick values.
   */
  createDoubledIntervalStream(periodMilliseconds = 1000): Observable<number> {
    return interval(periodMilliseconds).pipe(
      map((tickValue) => tickValue * 2),
    );
  }
}
