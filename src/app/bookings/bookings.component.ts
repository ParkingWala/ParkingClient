import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Booking {
  id: number;
  bookingId: string;
  slotId: string;
  userId: string;
  amount: number;
  status: string;
  createdAt: string;
}

@Component({
  selector: 'app-bookings',
  templateUrl: './bookings.component.html',
  styleUrls: ['./bookings.component.css']
})
export class BookingsComponent implements OnInit {
  bookings: Booking[] = [];
  loading = true;
  error = '';

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.http.get<Booking[]>('https://parkingserver-1.onrender.com/api/slots/all')
      .subscribe({
        next: (res) => {
          this.bookings = res;
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.error = 'Failed to load bookings';
          this.loading = false;
        }
      });
  }
}
