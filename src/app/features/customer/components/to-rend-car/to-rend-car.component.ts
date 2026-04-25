import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialog } from '@angular/material/dialog';
import { CustomerService } from '../../services/customer.service';
import { ToastrService } from 'ngx-toastr';
import { HttpErrorResponse } from '@angular/common/http';
@Component({
  selector: 'app-to-rend-car',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: './to-rend-car.component.html',
  styleUrl: './to-rend-car.component.css',
})
export class ToRendCarComponent {
  private readonly fb = inject(FormBuilder);
  private readonly matDialog = inject(MatDialog);
  private readonly customerService = inject(CustomerService);
  private readonly toaster = inject(ToastrService);
  payment_type = ['cash', 'visa', 'tamara'];
  order_type = ['full', 'installments'];

  addOrderForm: FormGroup = this.fb.group({
    car_id: [null, [Validators.required]],
    delivery_date: [null, [Validators.required]],
    receiving_date: [null, [Validators.required]],
    payment_type: [null, [Validators.required]],
    order_type: [null, [Validators.required]],
    down_payment: [null],
    number_of_installments: [null],
  });
  closeDialog() {
    this.matDialog.closeAll();
  }
  sendData() {
    if (this.addOrderForm.valid) {
      this.customerService.rendCar(this.addOrderForm.value).subscribe({
        next: (resp) => {
          console.log(resp);
          this.closeDialog();
          this.toaster.success('Car booked successfully.', '', {
            progressBar: true,
            timeOut: 4000,
          });
        },
        error: (error: HttpErrorResponse) => {
          this.toaster.error(error.error.message, '', {
            progressBar: true,
            timeOut: 4000,
          });
        },
      });
    }
  }
}
