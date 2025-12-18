import { Injectable, signal, inject } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private router = inject(Router);

  // 1. SIGNAL: Holds the current logged-in user (null if logged out)
  currentUser = signal<any>(null);

  constructor() {
    // Check if user is already logged in when app starts
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      this.currentUser.set(JSON.parse(savedUser));
    }
  }

  // 2. REGISTER: Save new user to Local Storage
  register(userData: any) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push(userData);
    localStorage.setItem('users', JSON.stringify(users));

    // Auto-login after register
    this.login(userData);
  }

  // 3. LOGIN: Check credentials
  login(credentials: any) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const validUser = users.find(
      (u: any) => u.email === credentials.email && u.password === credentials.password
    );

    if (validUser) {
      this.currentUser.set(validUser);
      localStorage.setItem('currentUser', JSON.stringify(validUser));
      this.router.navigate(['/weather']); // Send to Dashboard
      return true;
    } else {
      return false;
    }
  }

  // 4. LOGOUT
  logout() {
    this.currentUser.set(null);
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}
