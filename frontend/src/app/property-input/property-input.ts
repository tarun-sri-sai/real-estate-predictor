import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { ColumnsService } from '../columns.service';
import { DataValuesService } from '../data-values.service';
import { PriceService } from '../price.service';

@Component({
  selector: 'app-input',
  imports: [FormsModule, NgSelectModule],
  templateUrl: './property-input.html',
  styleUrl: './property-input.css',
})
export class PropertyInput {
  private readonly priceService = inject(PriceService);

  protected readonly columnsService = inject(ColumnsService);
  protected readonly dataValuesService = inject(DataValuesService);

  protected inputData: { [column: string]: any } = {};
  protected selectedOption: { [column: string]: any } = {};

  protected transformColumnName(column: string): string {
    return column
      .split('_')
      .map((word) => {
        if (word.includes('/')) {
          return word.toUpperCase();
        }
        return word.charAt(0).toUpperCase() + word.slice(1);
      })
      .join(' ');
  }

  protected sendInput(): void {
    this.getInputData();
    for (let column of this.columnsService.columns()) {
      if (!this.inputData[column]) {
        return;
      }
    }
    this.priceService.predictPrice(this.inputData);
  }

  protected getInputData(): void {
    for (let column of this.columnsService.columns()) {
      this.inputData[column] = this.selectedOption[column];
    }
  }

  protected customSearch(term: string, item: any): boolean {
    return item.toString().toLowerCase().includes(term.toLowerCase());
  }

  protected isEncoded(column: string): boolean {
    return Object.hasOwn(this.dataValuesService.dataValues(), column);
  }
}
