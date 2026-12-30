import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentService } from '@/services';

/**
 * Standalone form component capturing investment parameters via signal-backed
 * `[(ngModel)]` two-way binding and triggering calculations on submit.
 */
@Component({
  selector: 'app-user-input',
  imports: [FormsModule],
  templateUrl: './user-input.html',
})
export class UserInputComponent {
  private readonly investmentService = inject(InvestmentService);

  /** Signal bound to the initial investment input field. */
  readonly enteredInitialInvestment = signal('10000');
  /** Signal bound to the annual recurring contribution input field. */
  readonly enteredAnnualInvestment = signal('1200');
  /** Signal bound to the expected annual return percentage field. */
  readonly enteredExpectedReturn = signal('6');
  /** Signal bound to the investment duration in years field. */
  readonly enteredDuration = signal('10');

  /**
   * Parses form signals into numeric values and triggers projection calculation.
   */
  onSubmit(): void {
    this.investmentService.calculateInvestmentResults({
      initialInvestment: Number(this.enteredInitialInvestment()),
      annualInvestment: Number(this.enteredAnnualInvestment()),
      expectedReturn: Number(this.enteredExpectedReturn()),
      duration: Number(this.enteredDuration()),
    });
  }
}
