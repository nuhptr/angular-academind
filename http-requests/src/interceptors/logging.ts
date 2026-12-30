import {
  HttpErrorResponse,
  HttpEventType,
  HttpInterceptorFn,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { tap } from 'rxjs';
import { HttpSimulationService } from '@/services';

/**
 * Functional HTTP interceptor that logs outgoing request methods/URLs
 * and incoming response or error statuses to the console and UI log panel.
 */
export const loggingInterceptor: HttpInterceptorFn = (request, next) => {
  const simulationService = inject(HttpSimulationService);
  console.log(`[HTTP Outgoing] ${request.method} ${request.url}`);

  return next(request).pipe(
    tap({
      next: (httpEvent) => {
        if (httpEvent.type === HttpEventType.Response) {
          const statusLabel = `${httpEvent.status} OK`;
          console.log(
            `[HTTP Response] ${request.method} ${request.url} -> ${statusLabel}`,
          );
          simulationService.recordLog(request.method, request.url, statusLabel);
        }
      },
      error: (httpError: unknown) => {
        const statusCode =
          httpError instanceof HttpErrorResponse ? httpError.status : 'ERR';
        const statusLabel = `${statusCode} ERROR`;
        console.error(
          `[HTTP Error] ${request.method} ${request.url} -> ${statusLabel}`,
        );
        simulationService.recordLog(request.method, request.url, statusLabel);
      },
    }),
  );
};
