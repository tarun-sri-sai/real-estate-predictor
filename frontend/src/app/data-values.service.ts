import { HttpClient } from '@angular/common/http';
import { Service, inject, signal } from '@angular/core';

@Service()
export class DataValuesService {
  private readonly http = inject(HttpClient);

  readonly dataValues = signal<{ [column: string]: any[] }>({});

  constructor() {
    this.makeRequest();
  }

  makeRequest(): void {
    this.http.get<any>('http://localhost/api/data_values').subscribe({
      next: (response) => {
        this.dataValues.set(response['data_values']);
      },
      error: (err) => {
        console.error('Unable to receive data values due to ', err);
      },
    });
  }
}
