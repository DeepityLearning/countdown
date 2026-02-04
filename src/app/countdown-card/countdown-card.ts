import { Component, Input, input } from '@angular/core';


type TimeUnit = 'secondi' | 'minuti' | 'ore';

@Component({
  selector: 'app-countdown-card',
  templateUrl: './countdown-card.html',
})
export class CountdownCard {

  @Input() title!:string;
  @Input() targetDate!: Date;

  unit: TimeUnit = 'secondi';
  value = 0;
  timer: any;

  ngOnInit() {
    this.update();
    this.timer = setInterval(() => this.update(), 1000);

  }
  
  ngOnDestroy() {
    clearInterval(this.timer);
  }
  update() {
    const diff = this.targetDate.getTime() - new Date().getTime();
    const seconds = Math.max(0, Math.floor(diff / 1000));
    
    if (this.unit === 'secondi') this.value = seconds;
    if (this.unit === 'minuti') this.value = Math.floor(seconds / 60);
    if (this.unit === 'ore') this.value = Math.floor(seconds / 3600);
  }

  setUnit(unit: TimeUnit) {
    this.unit = unit;
    this.update();
  }
}
