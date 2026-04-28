import { Component, inject, NgModule, OnInit, signal } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { CardCarComponent } from '../../components/card-car/card-car.component';
import { FormBuilder, FormGroup, FormsModule, NgModel, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { Car } from '../../interfaces/IAllCars';
import { HttpErrorResponse } from '@angular/common/http';
import { SkeltoneLoaderComponent } from '../../components/skeltone-loader/skeltone-loader.component';

@Component({
  selector: 'app-browse-cars-page',
  imports: [CardCarComponent, FormsModule, ReactiveFormsModule, SkeltoneLoaderComponent],
  templateUrl: './browse-cars-page.component.html',
  styleUrl: './browse-cars-page.component.css',
})
export class BrowseCarsPageComponent implements OnInit {
  private readonly customerService = inject(CustomerService);
  private readonly fb = inject(FormBuilder);
  isLoading = signal<boolean>(false);
  brands = signal<string[]>([]);
  // form filters
  filterForm: FormGroup = this.fb.group({
    search: [''],
    brand: [''],
    min_price: [null],
    max_price: [null],
    per_page: [15],
  });
  allCars = signal<Car[] | null>(null);
  ngOnInit(): void {
    this.getAllCars(true);

    this.filterForm.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged())
      .subscribe(() => this.getAllCars(false, this.filterForm.value));
  }
  getAllCars(isFirstLoad: boolean, obj?: {}) {
    console.log(obj, 555);
    this.isLoading.set(true);
    this.customerService.getAllCarsBrowse(obj).subscribe({
      next: (resp) => {
        this.isLoading.set(false);
        this.allCars.set(resp.data);
        // selected all brands to show
        if (isFirstLoad) {
          const uniqueBrands = [...new Set(resp.data.map((car: Car) => car.brand))];
          this.brands.set(uniqueBrands);
          console.log(uniqueBrands);
        }
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading.set(false);
      },
    });
  }
  clearFilters() {
    this.filterForm.reset({
      search: '',
      brand: '',
      min_price: null,
      max_price: null,
      per_page: 12,
    });
  }
}
