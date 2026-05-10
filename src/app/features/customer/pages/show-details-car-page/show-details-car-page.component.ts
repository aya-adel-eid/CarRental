import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CustomerService } from '../../services/customer.service';
import { CardCarDetailsComponent } from '../../components/card-car-details/card-car-details.component';

@Component({
  selector: 'app-show-details-car-page',
  imports: [CardCarDetailsComponent, RouterLink],
  templateUrl: './show-details-car-page.component.html',
  styleUrl: './show-details-car-page.component.css',
})
export class ShowDetailsCarPageComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly customerServices = inject(CustomerService);
  carId!: string;
  carDetails = this.customerServices.carDetails;
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((param) => {
      const carId = param.get('id')!;
      this.customerServices.getCarById(carId);
    });
  }
  showDetailsCar() {
    this.customerServices.getCarById(this.carId);
  }
}
