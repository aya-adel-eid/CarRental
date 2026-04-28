import { Component, inject, OnInit, signal } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { TableComponent } from '../../component/table/table.component';
import { MatDialog } from '@angular/material/dialog';
import { CardUserDetailsComponent } from '../../component/card-user-details/card-user-details.component';
import { User } from '../../interfaces/IAllUsers';

@Component({
  selector: 'app-users-page',
  imports: [TableComponent],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.css',
})
export class UsersPageComponent implements OnInit {
  private readonly adminService = inject(AdminService);
  private readonly matDialog = inject(MatDialog);
  userDetails = signal<User | null>(null);
  columnsData = ['ID', 'Name', 'Email', 'Phone', 'Country', 'Wallet', 'Created_at', 'Update_at'];
  actions = [
    {
      name: 'View',
      icon: 'fa-solid fa-eye',
    },
  ];
  usersData = this.adminService.usersData;
  ngOnInit(): void {
    this.getAllUsers();
  }
  getAllUsers(per_page = 10, page = 1) {
    this.adminService.getAllUsers(per_page, page);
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
}
