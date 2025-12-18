import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // If user IS logged in, send them to Weather and block access to Login
  if (authService.currentUser()) {
    router.navigate(['/weather']);
    return false;
  }

  // If user is NOT logged in, let them proceed
  return true;
};
