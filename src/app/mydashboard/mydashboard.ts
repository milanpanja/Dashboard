import { CommonModule, NgIf } from '@angular/common';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';

import { Weather } from '../services/weather';
import { TimeTrackerService } from '../services/time-tracker';
import { Observable } from 'rxjs';
import { MsToHmsPipe } from '../pipes/ms-to-hms-pipe';

@Component({
  selector: 'app-mydashboard',
  standalone: true,
  imports: [RouterModule, CommonModule, NgIf,MsToHmsPipe],
  templateUrl: './mydashboard.html',
  styleUrls: ['./mydashboard.scss'],
})
export class Mydashboard implements OnInit, OnDestroy {

  totalTime$: Observable<number>;

  weather: any;
  currentTime: string = '';
  greeting: string = '';
  locationError: string = '';

  constructor(private weatherService: Weather, private tracker: TimeTrackerService) { 
    this.totalTime$ = this.tracker.totalTime$;
  }
 
  ngOnInit(): void {
     this.tracker.startNewSession(); 

    this.updateTime();
    this.detectUserLocation();

    // update every minute
    setInterval(() => {
      this.updateTime();
      this.updateGreeting();
    }, 1000);
    

  }

   ngOnDestroy(): void {


    this.totalTime$ = this.tracker.totalTime$;
    
    // end session if app is destroyed
    this.tracker.endActiveSession();
    
  }


  // ngOnDestroy(): void {
  //   this.tracker.endActiveSession();
  // }

  updateGreeting() {
    throw new Error('Method not implemented.');
  }


  // 🌍 Detect user’s location using browser API
  detectUserLocation(): void {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          console.log('Detected Location:', latitude, longitude);

          this.weatherService.getWeatherByCoords(latitude, longitude).subscribe(
            (data) => {
              this.weather = data;
              console.log('Weather data:', this.weather);
            },
            (error) => {
              console.error('Weather fetch error:', error);
              this.getWeather('Kolkata'); // fallback city
            }
          );
        },
        (error) => {
          console.error('Location permission denied:', error);
          this.locationError = 'Unable to get your location. Showing Kolkata weather.';
          this.getWeather('Kolkata'); // fallback
        }
      );
    } else {
      this.locationError = 'Geolocation not supported by your browser.';
      this.getWeather('Kolkata');
    }
  }

  getWeather(city: string): void {
    this.weatherService.getWeather(city).subscribe((data: any) => {
      this.weather = data;
      console.log('Weather data (city):', this.weather);
    });
  }

  updateTime(): void {
    const hours = new Date().getHours();
    this.currentTime = new Date().toLocaleTimeString();

    if (hours >= 5 && hours < 12) {
      this.greeting = 'Morning ';
    } else if (hours >= 12 && hours < 17) {
      this.greeting = 'Afternoon ';
    } else if (hours >= 17 && hours < 20) {
      this.greeting = 'Evening ';
    } else {
      this.greeting = 'Night ';
    }
  }
}
