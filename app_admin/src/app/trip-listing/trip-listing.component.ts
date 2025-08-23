import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { AdminAuthService } from '../services/admin-auth.services';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCardComponent],
  templateUrl: './trip-listing.component.html'
})
export class TripListingComponent implements OnInit {
  trips$!: Observable<Trip[]>;
  isLoggedIn$!: Observable<boolean>;

  constructor(private tripsSvc: TripDataService, private router: Router,private authService: AdminAuthService) {}

  ngOnInit(): void {
    this.trips$ = this.tripsSvc.getTrips();
    this.isLoggedIn$ = this.authService.isLoggedIn$;
  }

  addTrip(): void {
    this.router.navigate(['/add']);
  }
}