import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-car-info-banner',
  imports: [DatePipe],
  templateUrl: './car-info-banner.component.html',
  styleUrl: './car-info-banner.component.css',
})
export class CarInfoBannerComponent {
  order = input.required<any>();
}
