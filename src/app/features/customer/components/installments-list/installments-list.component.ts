import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Data } from '../../interfaces/IInstallments';

@Component({
  selector: 'app-installments-list',
  imports: [DatePipe],
  templateUrl: './installments-list.component.html',
  styleUrl: './installments-list.component.css',
})
export class InstallmentsListComponent {
  installments = input.required<Data[]>();
  payInstallment = output<number>();
}
