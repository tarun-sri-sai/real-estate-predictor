import { Component, inject } from '@angular/core';
import { PriceService } from '../price.service';

@Component({
  selector: 'app-result',
  templateUrl: './price-result.html',
  styleUrl: './price-result.css',
})
export class PriceResult {
  protected readonly priceService = inject(PriceService);
}
