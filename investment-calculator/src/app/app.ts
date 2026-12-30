import { Component } from '@angular/core';
import {
  HeaderComponent,
  InvestmentResultsComponent,
  UserInputComponent,
} from '@/components';

/**
 * Root standalone component composing the header, parameter form,
 * and annual compound results table.
 */
@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UserInputComponent, InvestmentResultsComponent],
  templateUrl: './app.html',
})
export class App {}
