import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent) },
  { path: 'trips', loadComponent: () => import('./trip-listing/trip-listing.component').then(m => m.TripListingComponent) },
  { path: 'add', loadComponent: () => import('./add-trip/add-trip.component').then(m => m.AddTripComponent) },
  { path: 'edit/:code', loadComponent: () => import('./edit-trip/edit-trip.component').then(m => m.EditTripComponent) },
  { path: 'rooms', loadComponent: () => import('./rooms/rooms.component').then(m => m.RoomsComponent) },
  { path: 'meals', loadComponent: () => import('./meals/meals.component').then(m => m.MealsComponent) },
  { path: 'news', loadComponent: () => import('./news/news.component').then(m => m.NewsComponent) },
  { path: 'about', loadComponent: () => import('./about/about.component').then(m => m.AboutComponent) },
  { path: 'contact', loadComponent: () => import('./contact/contact.component').then(m => m.ContactComponent) },
  { path: 'admin', loadComponent: () => import('./admin/admin.component').then(m => m.AdminComponent) },
  { path: '**', redirectTo: 'dashboard' },
];