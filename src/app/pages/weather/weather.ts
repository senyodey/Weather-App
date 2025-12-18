import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; // needed for pipes
import { WeatherService, WeatherData } from '../../services/weather';
import { AuthService } from '../../services/auth';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './weather.html',
})
export class WeatherComponent {
  private weatherService = inject(WeatherService);
  authService = inject(AuthService); // Public so we can use logout in HTML

  // 1. Form Control for the Search Bar
  searchControl = new FormControl('');

  // 2. Signals for Data (The Modern Way)
  weather = signal<WeatherData | null>(null);
  loading = signal(false);
  error = signal('');

  constructor() {
    // 3. Setup the Observable Stream
    this.searchControl.valueChanges
      .pipe(
        debounceTime(500), // Wait 500ms after user stops typing
        distinctUntilChanged(), // Only search if value is different
        switchMap((city) => {
          if (!city) return of(null); // If empty, return null

          this.loading.set(true);
          this.error.set('');

          // Call the API
          return this.weatherService.getWeather(city).pipe(
            catchError((err) => {
              this.loading.set(false);
              this.error.set('City not found');
              return of(null); // Return null on error so stream doesn't die
            })
          );
        })
      )
      .subscribe((data) => {
        this.loading.set(false);
        if (data) {
          this.weather.set(data);
        }
      });
  }
}
