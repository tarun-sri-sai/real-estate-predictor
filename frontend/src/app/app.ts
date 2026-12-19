import { Component } from '@angular/core';
import { PageTitle } from './page-title/page-title';
import { PropertyInput } from './property-input/property-input';
import { PriceResult } from './price-result/price-result';

@Component({
  imports: [PageTitle, PropertyInput, PriceResult],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
