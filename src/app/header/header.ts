import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  imports: [DatePipe],
})
export class Header implements OnInit {
now = new Date();
ngOnInit() {
  setInterval(() => {
    this.now = new Date();
  }, 1000);
}
}
