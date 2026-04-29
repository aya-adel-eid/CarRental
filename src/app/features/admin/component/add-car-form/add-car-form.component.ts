import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ReusableInputComponent } from '../../../auth/components/reusable-input/reusable-input.component';
import { AdminService } from '../../services/admin.service';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-add-car-form',
  imports: [ReactiveFormsModule, ReusableInputComponent],
  templateUrl: './add-car-form.component.html',
  styleUrl: './add-car-form.component.css',
})
export class AddCarFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly adminService = inject(AdminService);
  private readonly toaster = inject(ToastrService);
  private readonly matDialog = inject(MatDialog);

  addCarForm: FormGroup = this.fb.group({
    name: [null, [Validators.required]],
    brand: [null, [Validators.required]],
    model: [null, [Validators.required]],
    price_per_day: [null, [Validators.required]],
    kilometers: [null, [Validators.required]],
  });
  addCar() {
    this.adminService.addCar(this.addCarForm.value).subscribe({
      next: (resp) => {
        this.toaster.success('Add Car Successfully!', '', {
          progressBar: true,
          timeOut: 4000,
        });
        this.adminService.getAllCars(false);
        this.cancel();
      },
      error: (error: HttpErrorResponse) => {
        this.toaster.error('error.error.message', '', {
          timeOut: 4000,
          progressBar: true,
        });
      },
    });
  }
  cancel() {
    this.matDialog.closeAll();
  }
}
