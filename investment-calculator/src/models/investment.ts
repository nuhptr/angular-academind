/**
 * User-supplied parameters for simulating compound investment growth.
 */
export interface InvestmentInput {
  /** Starting lump-sum capital invested at year zero. */
  initialInvestment: number;
  /** Recurring contribution added at the end of each year. */
  annualInvestment: number;
  /** Expected annual rate of return expressed as a percentage (e.g., 6 for 6%). */
  expectedReturn: number;
  /** Total number of years to project compound growth. */
  duration: number;
}

/**
 * Computed financial snapshot for a single year of the investment horizon.
 */
export interface AnnualInvestmentResult {
  /** 1-based year index in the projection table. */
  year: number;
  /** Interest earned during this specific year. */
  interest: number;
  /** Total portfolio value at the end of this year. */
  valueEndOfYear: number;
  /** Recurring contribution deposited during this year. */
  annualInvestment: number;
  /** Cumulative interest earned from year 1 through this year. */
  totalInterest: number;
  /** Cumulative principal contributed (initial + recurring deposits). */
  totalAmountInvested: number;
}
