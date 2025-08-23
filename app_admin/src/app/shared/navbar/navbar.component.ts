import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminAuthService } from '../../services/admin-auth.services';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  isLoggedIn$!: Observable<boolean>;

  constructor(private authService: AdminAuthService, private router: Router) {
    this.isLoggedIn$ = this.authService.isLoggedIn$;
  }

    logout(): void {
    this.authService.logout();
    this.router.navigate(['/admin']);
  }
}
