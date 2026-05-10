import { Component, inject, OnInit } from '@angular/core';
import { action, PeriodicElement } from '../../component/interfaces/TableData';
import { TableComponent } from '../../component/table/table.component';
import { AdminService } from '../../services/admin.service';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { EditStatuesComponent } from '../../component/edit-statues/edit-statues.component';

@Component({
  selector: 'app-orders-page',
  imports: [TableComponent, ReactiveFormsModule],
  templateUrl: './orders-page.component.html',
  styleUrl: './orders-page.component.css',
})
export class OrdersPageComponent implements OnInit {
  private readonly adminService = inject(AdminService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly matDialog = inject(MatDialog);
  orders = this.adminService.allOrders;
  allOrders = this.adminService.orders;
  actions: action[] = [
    { name: 'View', icon: 'fa-solid fa-eye' },

    { name: 'Edit', icon: 'fa-solid fa-pen-to-square' },
  ];
  filtersForm: FormGroup = this.fb.group({
    search: [''],
    user_id: [null],
    car_id: [null],
    payment_type: [''],
    payment_status: [''],
    per_page: [10],
    page: [1],
  });
  columns: PeriodicElement[] = [
    { key: 'id', label: 'ID' },
    { key: 'user', label: 'Customer', transform: (row) => row.user.name },
    { key: 'car', label: 'Brand', transform: (row) => row.car.brand },
    { key: 'car.name', label: 'Car', transform: (row) => row.car.brand },
    { key: 'days', label: 'Days' },
    { key: 'total_price', label: 'Total Price' },
    { key: 'payment_type', label: 'Payment' },
    { key: 'payment_status', label: 'Status' },
    { key: 'delivery_date', label: 'Delivery', type: 'date' },
    { key: 'receiving_date', label: 'Receiving', type: 'date' },
    { key: 'created_at', label: 'Created At', type: 'date' },
  ];
  ngOnInit(): void {
    this.getAllOrders();
    this.filtersForm.valueChanges
      .pipe(debounceTime(400))
      .subscribe(() => this.adminService.getAllOrders(this.filtersForm.value));
  }
  getAllOrders(per_page: number = 10, page: number = 1) {
    this.adminService.getAllOrders({ per_page, page });
  }
  handlerActions($event: any) {
    if ($event.type === 'View') {
      this.router.navigate(['/Order', $event.row.id]);
    }
    if ($event.type === 'Edit') {
      this.matDialog.open(EditStatuesComponent, {
        data: {
          id: $event.row.id,
          status: $event.row.payment_status,
        },
      });
    }
  }
  clearFilters() {
    this.filtersForm.reset({
      search: [''],
      user_id: [null],
      car_id: [null],
      payment_type: [''],
      payment_status: [''],
      per_page: [10],
    });
  }
}
