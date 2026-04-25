import { Component, inject, OnInit } from '@angular/core';
import { CarInfoBannerComponent } from '../../components/car-info-banner/car-info-banner.component';
import { InstallmentsSummaryComponent } from '../../components/installments-summary/installments-summary.component';
import { InstallmentsListComponent } from '../../components/installments-list/installments-list.component';
import { CustomerService } from '../../services/customer.service';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-installments-page',
  imports: [
    CarInfoBannerComponent,
    InstallmentsSummaryComponent,
    InstallmentsListComponent,
    RouterLink,
  ],
  templateUrl: './installments-page.component.html',
  styleUrl: './installments-page.component.css',
})
export class InstallmentsPageComponent implements OnInit {
  private readonly customerService = inject(CustomerService);
  private readonly toater = inject(ToastrService);
  installmentsData = this.customerService.installments;
  ngOnInit(): void {
    this.getInstallments();
  }
  getInstallments() {
    this.customerService.getInstallments();
  }
  payInstallment(id: number) {
    this.customerService.payInstallments(id).subscribe({
      next: (resp) => {
        this.toater.success('Payment successful', '', {
          progressBar: true,
          timeOut: 4000,
        });

        this.getInstallments();
      },
      error: (error: HttpErrorResponse) => {
        this.toater.error(error.error.message);
      },
    });
  }
}
