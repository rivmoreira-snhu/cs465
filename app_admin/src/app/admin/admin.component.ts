import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AdminAuthService } from '../services/admin-auth.services';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './admin.component.html',
})
export class AdminComponent {
  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  loggingIn = false;
  error = '';

  constructor(private fb: FormBuilder, private router: Router,  private authService: AdminAuthService) {}
  

  submit() {
    if (this.form.invalid) return;
    this.loggingIn = true;
    this.error = '';

    const { username, password } = this.form.getRawValue();

    this.authService.login(username ?? '', password ?? '').subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err: any) => {
        this.error = 'Login failed';
        this.loggingIn = false;
        console.error(err);
      }
    });
  }

  logout() {
    localStorage.removeItem('isAdmin');
    this.router.navigate(['/']);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('isAdmin') === 'true';
  }
}
