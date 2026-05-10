import { Component, inject, OnInit, signal } from '@angular/core';
import { TableComponent } from '../../component/table/table.component';
import { AdminService } from '../../services/admin.service';
import { action, PeriodicElement } from '../../component/interfaces/TableData';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CardCarDetailsComponent } from '../../../customer/components/card-car-details/card-car-details.component';

import { ConfimedDeleteComponent } from '../../../../shared/components/confimed-delete/confimed-delete.component';
import { ToastrService } from 'ngx-toastr';
import { HttpErrorResponse } from '@angular/common/http';
import { EditCarInfoComponent } from '../../component/edit-car-info/edit-car-info.component';
import { AddCarFormComponent } from '../../component/add-car-form/add-car-form.component';

@Component({
  selector: 'app-manage-cars-page',
  imports: [TableComponent, ReactiveFormsModule],
  templateUrl: './manage-cars-page.component.html',
  styleUrl: './manage-cars-page.component.css',
})
export class ManageCarsPageComponent implements OnInit {
  private readonly adminService = inject(AdminService);
  private readonly fb = inject(FormBuilder);
  private readonly matDialog = inject(MatDialog);
  private readonly toaster = inject(ToastrService);
  carsDate = this.adminService.CarsData;
  cars = this.adminService.allCarsAdmin;
  actions: action[] = [
    { name: 'View', icon: 'fa-solid fa-eye' },
    { icon: 'fa-solid fa-trash', name: 'Delete' },
    { name: 'Edit', icon: 'fa-solid fa-pen-to-square' },
  ];
  columns: PeriodicElement[] = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    {
      key: 'brand',
      label: 'Brand',
    },
    { key: 'model', label: 'Model' },
    { key: 'kilometers', label: 'Kilometers' },
    { key: 'price_per_day', label: 'price_per_day' },
    { key: 'created_at', label: 'CreatedAt', type: 'date' },
    { key: 'updated_at', label: 'UpdatedAt', type: 'date' },
  ];
  // search

  isLoading = signal<boolean>(false);
  brands = this.adminService.brands;
  // form filters
  filterForm: FormGroup = this.fb.group({
    search: [''],
    brand: [''],
    min_price: [null],
    max_price: [null],
    per_page: [10],
  });
  ngOnInit(): void {
    this.getAllCars();
    this.filterForm.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged())
      .subscribe(() => this.adminService.getAllCars(false, this.filterForm.value));
  }
  getAllCars(per_page = 10, page = 1) {
    this.adminService.getAllCars(true, { per_page, page });
  }
  handlerActions($event: any) {
    if ($event.type === 'View') {
      this.adminService
        .getCarByID($event.row.id)

        .subscribe({
          next: (resp) => {
            this.matDialog.open(CardCarDetailsComponent, {
              width: '500px',
              height: '650px',
              data: resp,
            });
          },
        });
    }
    if ($event.type === 'Delete') {
      const dialogRef = this.matDialog.open(ConfimedDeleteComponent, {
        data: {
          message: `Are you sure you want to delete ${$event.row.name}?`,
          title: 'Delete Date !',
        },
      });
      dialogRef.afterClosed().subscribe((confirmed) => {
        if (confirmed) {
          this.adminService.deleteCarById($event.row.id).subscribe({
            next: (resp) => {
              this.getAllCars();
              this.toaster.success('Car deleted successfully!', '', {
                timeOut: 4000,
                progressBar: true,
              });
            },
            error: (error: HttpErrorResponse) => {
              this.toaster.error(error.error.message, '', {
                timeOut: 4000,
                progressBar: true,
              });
            },
          });
        }
      });
    }
    if ($event.type === 'Edit') {
      const matDialogRef = this.matDialog.open(EditCarInfoComponent, {
        data: $event.row,
      });
      matDialogRef.afterClosed().subscribe((resp) => {
        $event.row = resp;
        console.log(resp);
      });
    }
  }
  clearFilters() {
    this.filterForm.reset({
      search: '',
      brand: '',
      min_price: null,
      max_price: null,
      per_page: 10,
    });
  }
  addCar() {
    this.matDialog.open(AddCarFormComponent);
  }
}
