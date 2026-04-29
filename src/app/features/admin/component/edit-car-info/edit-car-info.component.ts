import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ReusableInputComponent } from '../../../auth/components/reusable-input/reusable-input.component';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-edit-car-info',
  imports: [ReactiveFormsModule, ReusableInputComponent],
  templateUrl: './edit-car-info.component.html',
  styleUrl: './edit-car-info.component.css',
})
export class EditCarInfoComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly matDataDialog = inject(MAT_DIALOG_DATA);
  private readonly matDialog = inject(MatDialog);
  private readonly matDialogRef = inject(MatDialogRef<EditCarInfoComponent>);
  private readonly adminServices = inject(AdminService);
  ngOnInit(): void {
    this.editCarInfoForm.setValue({
      kilometers: this.matDataDialog.kilometers,
      price_per_day: this.matDataDialog.price_per_day,
    });
  }
  editCarInfoForm: FormGroup = this.fb.group({
    price_per_day: [null, [Validators.required]],
    kilometers: [null, [Validators.required]],
  });
  editInfoCar() {
    console.log(this.editCarInfoForm.value);
    if (this.editCarInfoForm.valid) {
      this.adminServices.editInfoCar(this.matDataDialog.id, this.editCarInfoForm.value).subscribe({
        next: (resp) => {
          console.log(resp);
          this.adminServices.allCarsAdmin.update(
            (cars) =>
              cars?.map((car) => (car.id === this.matDataDialog.id ? { ...car, ...resp } : car))!,
          );

          this.cancel();
        },
      });
    }
  }
  cancel() {
    this.matDialog.closeAll();
  }
}
