import { Component, inject, OnInit, signal } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { TableComponent } from '../../component/table/table.component';
import { MatDialog } from '@angular/material/dialog';
import { CardUserDetailsComponent } from '../../component/card-user-details/card-user-details.component';
import { User } from '../../component/interfaces/IAllUsers';
import { PeriodicElement } from '../../component/interfaces/TableData';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-users-page',
  imports: [TableComponent, ReactiveFormsModule],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.css',
})
export class UsersPageComponent implements OnInit {
  private readonly adminService = inject(AdminService);
  private readonly matDialog = inject(MatDialog);
  private readonly fb = inject(FormBuilder);
  filterForm: FormGroup = this.fb.group({
    search: [''],
    country: [''],
    role: [''],
    per_page: [10],
    page: [1],
  });

  countries = this.adminService.allCountry; // أو من الـ API
  roles = signal(['admin', 'customer']);
  userDetails = signal<User | null>(null);

  columns: PeriodicElement[] = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'country', label: 'Country' },
    { key: 'phone', label: 'Tel' },
    { key: 'email', label: 'Email' },
    { key: 'wallet', label: 'Wallet', type: 'currency' },
    { key: 'role', label: 'Role', type: 'badge' },
    { key: 'created_at', label: 'Created', type: 'date' },
  ];
  actions = [
    {
      name: 'View',
      icon: 'fa-solid fa-eye',
    },
  ];
  usersData = this.adminService.usersData;
  ngOnInit(): void {
    this.getAllUsers();
    this.filterForm.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged())
      .subscribe(() => this.adminService.getAllUsers(false, this.filterForm.value));
  }
  getAllUsers(per_page = 10, page = 1) {
    this.adminService.getAllUsers(true, { per_page, page });
  }
  handlerActions($event: any) {
    if ($event.type === 'View') {
      this.adminService.getUserById($event.row.id).subscribe({
        next: (resp) => {
          // this.adminService.userDetails.set(resp);
          this.userDetails.set(resp);
          this.matDialog.open(CardUserDetailsComponent, {
            width: '500px',
            height: 'auto',
            data: this.userDetails(),
          });
        },
      });
    }
  }
  clearFilters() {
    this.filterForm.reset({
      search: null,
      country: null,
      role: null,
      per_page: 10,
    });
  }
}
