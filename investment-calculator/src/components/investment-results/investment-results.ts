import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { InvestmentService } from '@/services';

/**
 * Standalone presentation component rendering the compound investment table
 * from `InvestmentService.results` formatted with `CurrencyPipe`.
 */
@Component({
  selector: 'app-investment-results',
  imports: [CurrencyPipe],
  templateUrl: './investment-results.html',
})
export class InvestmentResultsComponent {
  private readonly investmentService = inject(InvestmentService);

  /** Read-only signal of annual investment projection rows. */
  readonly results = this.investmentService.results;
}
