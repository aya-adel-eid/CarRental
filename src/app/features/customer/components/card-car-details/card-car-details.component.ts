import { Component, input } from '@angular/core';
import { IDetailsCar } from '../../interfaces/IDetalsCar';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-card-car-details',
  imports: [DatePipe],
  templateUrl: './card-car-details.component.html',
  styleUrl: './card-car-details.component.css',
})
export class CardCarDetailsComponent {
  carDetails = input<IDetailsCar>();
}
