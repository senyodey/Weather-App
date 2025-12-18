import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// 1. Define what the data looks like (Interface)
export interface WeatherData {
  name: string;
  main: {
    temp: number;
    humidity: number;
    pressure: number;
  };
  weather: {
    main: string;
    description: string;
    icon: string;
  }[];
  wind: {
    speed: number;
  };
}

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private http = inject(HttpClient);

  // Your actual API key
  private apiKey = '6786f24f73253840db80673556d939fc';
  private apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

  // 2. The Fetch Function
  getWeather(city: string): Observable<WeatherData> {
    // We add '&units=metric' to get Celsius
    return this.http.get<WeatherData>(`${this.apiUrl}?q=${city}&appid=${this.apiKey}&units=metric`);
  }
}
