import { Component, inject, input } from '@angular/core';
import { Car } from '../../interfaces/IAllCars';
import { RouterLink } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ToRendCarComponent } from '../to-rend-car/to-rend-car.component';
@Component({
  selector: 'app-card-car',
  imports: [RouterLink],
  templateUrl: './card-car.component.html',
  styleUrl: './card-car.component.css',
})
export class CardCarComponent {
  private readonly matDialog = inject(MatDialog);
  car = input<Car>();
  openDialog() {
    this.matDialog.open(ToRendCarComponent, {
      width: '480px',
      panelClass: 'rounded-dialog',
    });
  }
}
