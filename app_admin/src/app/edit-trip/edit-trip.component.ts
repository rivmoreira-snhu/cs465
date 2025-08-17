import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './edit-trip.component.html'
})
export class EditTripComponent implements OnInit {
  form = this.fb.group({
    code: [{ value: '', disabled: true }, Validators.required],
    name: ['', Validators.required],
    length: [7, Validators.required],
    start: ['', Validators.required],
    endDate: ['', Validators.required],
    resort: [''],
    perPerson: [''],
    image: [''],
    description: ['']
  });

  saving = false;
  error = '';
  code = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private svc: TripDataService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.code = this.route.snapshot.paramMap.get('code') || '';
    if (!this.code) { this.error = 'Missing trip code'; return; }

    this.svc.getTrip(this.code).subscribe({
      next: (trip: Trip) => {
        // input[type=date] wants yyyy-MM-dd
        const isoToDate = (v?: string) => v ? new Date(v).toISOString().slice(0,10) : '';
        this.form.patchValue({
          code: trip.code,
          name: trip.name,
          length: trip.length as any,
          start: isoToDate(trip.start),
          endDate: isoToDate(trip.endDate),
          resort: trip.resort || '',
          perPerson: trip.perPerson as any,
          image: trip.image || '',
          description: trip.description || ''
        });
      },
      error: (err) => {
        this.error = 'Failed to load trip';
        console.error(err);
      }
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.saving = true; this.error = '';

    const payload: Trip = {
      ...(this.form.getRawValue() as any)
    };

    this.svc.updateTrip(payload).subscribe({
      next: () => this.router.navigate(['/trips']),
      error: (err) => {
        this.error = 'Failed to update trip';
        this.saving = false;
        console.error(err);
      }
    });
  }
}
