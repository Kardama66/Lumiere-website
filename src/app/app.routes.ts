import { Routes } from '@angular/router';
import { AppointmentPageComponent } from './pages/appointment/appointment.page';
import { HomePageComponent } from './pages/home/home.page';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'appointment', component: AppointmentPageComponent },
  { path: '**', redirectTo: '' },
];
