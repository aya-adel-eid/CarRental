import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { HttpErrorResponse } from '@angular/common/http';
import { OrderDetails } from '../../component/interfaces/IOrderDetails';
import { CurrencyPipe, DatePipe, SlicePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-order-details-page',
  imports: [DatePipe, CurrencyPipe, UpperCasePipe, SlicePipe],
  templateUrl: './order-details-page.component.html',
  styleUrl: './order-details-page.component.css',
})
export class OrderDetailsPageComponent implements OnInit {
  private readonly activeRouter = inject(ActivatedRoute);
  private readonly adminService = inject(AdminService);
  order = signal<OrderDetails | null>(null);
  id!: string;
  ngOnInit(): void {
    this.activeRouter.paramMap.subscribe((param) => (this.id = param.get('id')!));
    if (this.id) {
      this.getOrderById(this.id);
    }
  }
  getOrderById(id: string) {
    this.adminService.getOrderById(id).subscribe({
      next: (resp) => {
        this.order.set(resp);
      },
      error: (error: HttpErrorResponse) => {},
    });
  }
}
