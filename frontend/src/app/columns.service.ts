import { HttpClient } from '@angular/common/http';
import { Service, inject, signal } from '@angular/core';

@Service()
export class ColumnsService {
  private readonly http = inject(HttpClient);

  readonly columns = signal<string[]>([]);

  constructor() {
    this.makeRequest();
  }

  makeRequest(): void {
    this.http.get<any>('http://localhost/api/column_names').subscribe({
      next: (response) => {
        this.columns.set(response['column_names']);
      },
      error: (err) => {
        console.error('Unable to receive columns due to ', err);
      },
    });
  }
}
