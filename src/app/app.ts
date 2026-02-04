import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { CountdownCard } from "./countdown-card/countdown-card";

@Component({
  selector: 'app-root',
  imports: [Header, CountdownCard],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('countdown');

  now = new Date();

  tomorrow = new Date();
  weekend = new Date();
  nextMonth = new Date();
  nextYear = new Date();
  constructor() {
    this.setupdates();
  } 
  setupdates() {
    const now = new Date();

    this.tomorrow = new Date(now);
    this.tomorrow.setDate(now.getDate() + 1);
    this.tomorrow.setHours(0, 0, 0, 0);

    const day = now.getDay();
    const daysToSaturday =(6 - day + 7) % 7 || 7;

    this.weekend = new Date(now);
    this.weekend.setDate(now.getDate() + daysToSaturday);
    this.weekend.setHours(0, 0, 0, 0);
    

    this.nextMonth = new Date(now.getFullYear() + 1, 0, 1);

  }
}
