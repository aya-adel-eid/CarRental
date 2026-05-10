import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AdminService } from '../../services/admin.service';
import { HttpErrorResponse } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-edit-statues',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-statues.component.html',
  styleUrl: './edit-statues.component.css',
})
export class EditStatuesComponent {
  data = inject(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<EditStatuesComponent>);
  private readonly toaster = inject(ToastrService);
  fb = inject(FormBuilder);
  private readonly adminServices = inject(AdminService);

  statuses = ['success', 'pending', 'failed'] as const;

  form: FormGroup = this.fb.group({
    payment_status: [this.data.status, Validators.required],
  });

  save() {
    if (this.form.invalid) return;

    this.adminServices.updatePaymentStatus(this.data.id, this.form.value).subscribe({
      next: (resp) => {
        this.adminServices.orders.update((orders) =>
          orders
            ? orders.map((order) =>
                order.id === resp.id
                  ? {
                      ...order,
                      payment_status: resp.payment_status,
                      installments: order.installments ?? [],
                    }
                  : order,
              )
            : null,
        );

        console.log(this.adminServices.orders());

        this.dialogRef.close(true);
      },
      error: (error: HttpErrorResponse) => {
        this.toaster.error(error.error.message);
      },
    });
  }

  cancel() {
    this.dialogRef.close(null);
  }
  statusBadgeClass(status: string) {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'failed':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  }
  statusTextClass(status: string) {
    switch (status) {
      case 'success':
        return 'text-green-700';
      case 'pending':
        return 'text-yellow-700';
      case 'failed':
        return 'text-red-700';
      default:
        return 'text-stone-700';
    }
  }
  statusDotClass(status: string) {
    switch (status) {
      case 'success':
        return 'bg-green-500';
      case 'pending':
        return 'bg-yellow-500';
      case 'failed':
        return 'bg-red-500';
      default:
        return 'bg-gray-400';
    }
  }
  statusSelectedClass(status: string) {
    switch (status) {
      case 'success':
        return 'border-green-300 bg-green-50';
      case 'pending':
        return 'border-yellow-300 bg-yellow-50';
      case 'failed':
        return 'border-red-300 bg-red-50';
      default:
        return 'border-stone-200';
    }
  }
}
