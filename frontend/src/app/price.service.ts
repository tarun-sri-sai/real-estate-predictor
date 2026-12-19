import { HttpClient, HttpParams } from '@angular/common/http';
import { Service, inject, signal } from '@angular/core';

@Service()
export class PriceService {
  private readonly http = inject(HttpClient);

  readonly price = signal(0);

  predictPrice(inputData: { [column: string]: any }): void {
    let params = new HttpParams();
    for (const key in inputData) {
      params = params.append(key, JSON.stringify(inputData[key]));
    }

    this.http.get<any>('http://localhost/api/prediction', { params }).subscribe({
      next: (response) => {
        this.price.set(response['price_in_lacs']);
      },
      error: (error) => {
        console.log("Couldn't predict price due to ", error);
      },
    });
  }
}
