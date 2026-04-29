import { Component, inject } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { HttpErrorResponse } from '@angular/common/http';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { DatePipe, SlicePipe, UpperCasePipe } from '@angular/common';
import { User } from '../../interfaces/IAllUsers';

@Component({
  selector: 'app-card-user-details',
  imports: [DatePipe, UpperCasePipe, SlicePipe],
  templateUrl: './card-user-details.component.html',
  styleUrl: './card-user-details.component.css',
})
export class CardUserDetailsComponent {
  private readonly adminService = inject(AdminService);
  private readonly matDialog = inject(MatDialog);
  user = inject<User>(MAT_DIALOG_DATA);
  userDetails = this.adminService.userDetails;
  cancelDialog() {
    this.matDialog.closeAll();
  }
}
