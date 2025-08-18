import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { AdminAuthService } from '../services/admin-auth.services';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.component.html'
})
export class TripCardComponent {
  isLoggedIn$!: Observable<boolean>;

  @Input({ required: true }) trip!: Trip;

  constructor(private router: Router,private authService: AdminAuthService) {}

  ngOnInit(): void {
    this.isLoggedIn$ = this.authService.isLoggedIn$;
  }

  edit(): void {
    this.router.navigate(['/edit', this.trip.code]);
  }
}
