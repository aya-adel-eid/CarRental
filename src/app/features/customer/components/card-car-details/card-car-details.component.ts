import { Component, inject, input } from '@angular/core';
import { IDetailsCar } from '../../interfaces/IDetalsCar';
import { DatePipe } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-card-car-details',
  imports: [DatePipe],
  templateUrl: './card-car-details.component.html',
  styleUrl: './card-car-details.component.css',
})
export class CardCarDetailsComponent {
  carDetails = input<IDetailsCar>();
  private readonly matDateDialog = inject<IDetailsCar>(MAT_DIALOG_DATA, { optional: true });
  private readonly matDialog = inject(MatDialog);
  get car(): IDetailsCar | undefined {
    return this.carDetails() ?? this.matDateDialog ?? undefined;
  }
  close() {
    this.matDialog.closeAll();
  }
}
