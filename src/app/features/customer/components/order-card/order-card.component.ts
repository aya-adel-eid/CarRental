import { Component, input } from '@angular/core';
import { Order } from '../../interfaces/IAllOrders';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-card',
  imports: [DatePipe, RouterLink],
  templateUrl: './order-card.component.html',
  styleUrl: './order-card.component.css',
})
export class OrderCardComponent {
  order = input<Order>();
}
