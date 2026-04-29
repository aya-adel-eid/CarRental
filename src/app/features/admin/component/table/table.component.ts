import {
  AfterViewInit,
  Component,
  computed,
  inject,
  input,
  output,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { action, PeriodicElement } from '../../interfaces/TableData';
import { User } from '../../interfaces/IAllUsers';
import { CurrencyPipe, DatePipe, UpperCasePipe, ViewportScroller } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
@Component({
  selector: 'app-table',
  imports: [
    MatTableModule,
    MatPaginatorModule,
    DatePipe,
    RouterLink,
    UpperCasePipe,
    NgxPaginationModule,
    CurrencyPipe,
  ],
  templateUrl: './table.component.html',
  styleUrl: './table.component.css',
  encapsulation: ViewEncapsulation.None,
})
export class TableComponent {
  private readonly router = inject(Router);
  private readonly viewScroller = inject(ViewportScroller);
  private readonly activatedRoute = inject(ActivatedRoute);
  displayedColumns = input<PeriodicElement[]>();
  elementData = input<any[]>();
  actions = input<action[]>();
  totalItems = input<number>();
  emitPageNumber = output<number>();
  actionTriggered = output<{ type: string; row: any }>();
  page: number = 1;
  per_page: number = 10;
  constructor() {
    this.activatedRoute.queryParams.subscribe((param) => (this.page = +param['page']));
  }

  pageChange($event: number) {
    this.page = $event;
    this.emitPageNumber.emit(this.page);
    this.viewScroller.scrollToPosition([0, 0], {
      behavior: 'smooth',
    });
    this.router.navigate([], {
      queryParams: {
        page: this.page ? this.page : 1,
      },
    });
  }
  checkAction(type: string, row: any) {
    this.actionTriggered.emit({ type, row });
  }
}
