import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login'; 
import { RegisterComponent } from './pages/register/register';
import { WeatherComponent } from './pages/weather/weather';
import { authGuard } from './guards/auth-guard';
import { guestGuard } from './guards/guest-guard';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [guestGuard], 
  },
  {
    path: 'register',
    component: RegisterComponent,
    canActivate: [guestGuard], 
  },
  {
    path: 'weather',
    component: WeatherComponent,
    canActivate: [authGuard], 
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' },
];
