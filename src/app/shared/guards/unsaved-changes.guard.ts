/* import { inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CanDeactivateFn } from '@angular/router';
import { ConfirmDialog, ConfirmDialogData } from '@shared/components/confirm-dialog/confirm-dialog';
import { UnsavedChangesService } from '@shared/services/unsaved-changes.service';
import { firstValueFrom } from 'rxjs';

export const unsavedChangesGuard: CanDeactivateFn<unknown> = async () => {
  const unsavedChangesService = inject(UnsavedChangesService);
  const dialog = inject(MatDialog);

  if (!unsavedChangesService.hasUnsavedChanges()) {
    return true;
  }

  const dialogRef = dialog.open<ConfirmDialog, ConfirmDialogData, boolean>(ConfirmDialog, {
    data: {
      title: 'UnsavedChanges',
      message: 'UnsavedChangesConfirmationText',
      confirmLabel: 'Yes'
    }
  });

  const confirmed = await firstValueFrom(dialogRef.afterClosed());

  return confirmed === true;
};
 */
