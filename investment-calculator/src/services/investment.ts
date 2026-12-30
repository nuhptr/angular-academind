import { Injectable, signal } from '@angular/core';
import type { AnnualInvestmentResult, InvestmentInput } from '@/models';

/**
 * Application service that computes compound annual investment projections
 * and exposes the calculated rows as a read-only Angular Signal.
 */
@Injectable({ providedIn: 'root' })
export class InvestmentService {
  private readonly resultsSignal = signal<AnnualInvestmentResult[] | undefined>(
    undefined
  );

  /** Read-only signal emitting the latest computed annual investment rows. */
  readonly results = this.resultsSignal.asReadonly();

  /**
   * Computes year-by-year compound growth from the given parameters
   * and updates the reactive results signal.
   */
  calculateInvestmentResults(input: InvestmentInput): void {
    const annualRows: AnnualInvestmentResult[] = [];
    let investmentValue = input.initialInvestment;

    for (let yearIndex = 0; yearIndex < input.duration; yearIndex++) {
      const year = yearIndex + 1;
      const interestEarnedInYear =
        investmentValue * (input.expectedReturn / 100);
      investmentValue += interestEarnedInYear + input.annualInvestment;

      const totalInterest =
        investmentValue -
        input.annualInvestment * year -
        input.initialInvestment;

      annualRows.push({
        year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: input.annualInvestment,
        totalInterest,
        totalAmountInvested:
          input.initialInvestment + input.annualInvestment * year,
      });
    }

    this.resultsSignal.set(annualRows);
  }
}
