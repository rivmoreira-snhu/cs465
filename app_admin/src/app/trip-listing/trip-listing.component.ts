import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';
import { TripCardComponent } from '../trip-card/trip-card.component';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCardComponent],
  templateUrl: './trip-listing.component.html'
})
export class TripListingComponent implements OnInit {
  trips$!: Observable<Trip[]>;

  constructor(private tripsSvc: TripDataService, private router: Router) {}

  ngOnInit(): void {
    this.trips$ = this.tripsSvc.getTrips();
  }

  addTrip(): void {
    this.router.navigate(['/add']);
  }
}