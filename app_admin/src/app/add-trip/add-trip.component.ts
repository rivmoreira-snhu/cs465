import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './add-trip.component.html'
})
export class AddTripComponent {
  form = this.fb.group({
    code: ['', Validators.required],
    name: ['', Validators.required],
    length: [7, Validators.required],
    start: ['', Validators.required],     // yyyy-MM-dd
    endDate: ['', Validators.required],   // yyyy-MM-dd
    resort: [''],
    perPerson: [''],
    image: [''],
    description: ['']
  });

  saving = false;
  error = '';

  constructor(private fb: FormBuilder, private svc: TripDataService, private router: Router) {}

  submit() {
    if (this.form.invalid) return;
    this.saving = true;
    this.error = '';

    // HttpClient sends JSON; Express accepts JSON (enabled body parsers)
    this.svc.addTrip(this.form.value as any).subscribe({
      next: () => this.router.navigate(['/trips']),
      error: (err) => {
        this.error = 'Failed to add trip';
        this.saving = false;
        console.error(err);
      }
    });
  }
}
