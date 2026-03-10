import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { DestinationsComponent } from './components/destinations/destinations.component';
import { PackageDetailsComponent } from './components/package-details/package-details.component';
import { BookingFormComponent } from './components/booking-form/booking-form.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'destinations', component: DestinationsComponent },
  { path: 'packages/:id', component: PackageDetailsComponent },
  { path: 'book/:id', component: BookingFormComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: '**', redirectTo: '' }
];
