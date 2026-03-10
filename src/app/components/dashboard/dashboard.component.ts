import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Observable } from 'rxjs';
import { Booking } from '../../models/booking.model';
import { TravelService } from '../../services/travel.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, MatTableModule, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  bookings$!: Observable<Booking[]>;
  displayedColumns: string[] = ['id', 'customerName', 'travelDate', 'travelers', 'totalPrice'];

  constructor(private travelService: TravelService) {}

  ngOnInit(): void {
    this.bookings$ = this.travelService.getBookings();
  }
}
