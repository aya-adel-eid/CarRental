import { Component, inject, OnInit } from '@angular/core';
import { OrderCardComponent } from '../../components/order-card/order-card.component';
import { CustomerService } from '../../services/customer.service';
import { SkeltoneLoaderComponent } from '../../components/skeltone-loader/skeltone-loader.component';

@Component({
  selector: 'app-orders-page',
  imports: [OrderCardComponent, SkeltoneLoaderComponent],
  templateUrl: './orders-page.component.html',
  styleUrl: './orders-page.component.css',
})
export class OrdersPageComponent implements OnInit {
  private readonly customerService = inject(CustomerService);
  allOrders = this.customerService.allOrders;
  isLoading = this.customerService.isLoading;
  ngOnInit(): void {
    this.getAllOrders();
  }
  getAllOrders() {
    this.customerService.getOrders();
  }
}
