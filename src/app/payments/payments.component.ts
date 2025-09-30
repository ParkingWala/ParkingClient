import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-payments',
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.css']
})
export class PaymentsComponent implements OnInit {
  payments: any[] = [];
  loading = true;
  error: string | null = null;

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.http.get<any[]>('https://parkingserver-1.onrender.com/api/slots/all')
      .subscribe({
        next: (data) => {
          // bookings include status → treat as payments
          this.payments = data;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Failed to load payments/bookings';
          this.loading = false;
          console.error(err);
        }
      });
  }
}
