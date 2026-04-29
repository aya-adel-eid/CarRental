import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-confimed-delete',
  imports: [],
  templateUrl: './confimed-delete.component.html',
  styleUrl: './confimed-delete.component.css',
})
export class ConfimedDeleteComponent {
  public readonly matDialogDate = inject(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<ConfimedDeleteComponent>);
  confirm() {
    this.dialogRef.close(true);
  }
  cancel() {
    this.dialogRef.close(false);
  }
}
