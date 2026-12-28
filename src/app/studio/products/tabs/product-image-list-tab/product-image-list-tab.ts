import { CdkDrag, CdkDropList, moveItemInArray } from '@angular/cdk/drag-drop';
import { NgOptimizedImage } from '@angular/common';
import { Component, inject, input, linkedSignal, numberAttribute } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoDirective } from '@jsverse/transloco';
import { ConfirmDialog, ConfirmDialogData } from '@shared/components/confirm-dialog';
import { tryCatch } from '@shared/utils/try-catch';
import { ProductImageService } from '@studio/products/_data-access/product-image.service';
import { ProductQueries } from '@studio/products/_data-access/product.queries';
import { injectMutation, injectQuery } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';

@Component({
  imports: [MatButtonModule, TranslocoDirective, MatIconModule, CdkDrag, CdkDropList, NgOptimizedImage],
  selector: 'app-product-image-list-tab',
  styleUrl: './product-image-list-tab.scss',
  templateUrl: './product-image-list-tab.html'
})
export class ProductImageListTab {
  private productQueries = inject(ProductQueries);
  private dialog = inject(MatDialog);
  protected productImageService = inject(ProductImageService);

  public productId = input.required({ transform: numberAttribute });

  private product = injectQuery(() => this.productQueries.detail(this.productId()));

  private update = injectMutation(() => this.productQueries.update());
  private upload = injectMutation(() => ({
    mutationFn: (files: File[]) => Promise.all(files.map((file) => this.productImageService.upload(file))),
    meta: { errorMessage: 'UploadFailed' }
  }));

  imagePaths = linkedSignal(() => this.product.data()?.imagePaths ?? []);

  async move(from: number, to: number) {
    const paths = [...this.imagePaths()];
    moveItemInArray(paths, from, to);
    await this.save(paths);
  }

  async add(input: HTMLInputElement) {
    const files = Array.from(input.files ?? []);
    input.value = '';
    if (!files.length) return;

    const { data, error } = await tryCatch(this.upload.mutateAsync(files));
    if (error) return;

    await this.save([...this.imagePaths(), ...data]);
  }

  async remove(path: string) {
    const dialogRef = this.dialog.open<ConfirmDialog, ConfirmDialogData, boolean>(ConfirmDialog, {
      data: {
        title: 'DeleteImage',
        message: 'DeleteImageConfirm',
        confirmLabel: 'Delete',
        kind: 'destructive'
      }
    });

    const confirmed = await firstValueFrom(dialogRef.afterClosed());
    if (!confirmed) return;

    const saved = await this.save(this.imagePaths().filter((other) => other !== path));
    if (saved) await this.productImageService.delete([path]);
  }

  private async save(imagePaths: string[]) {
    const before = this.imagePaths();
    this.imagePaths.set(imagePaths);

    const { error } = await tryCatch(this.update.mutateAsync({ id: this.productId(), payload: { imagePaths } }));
    if (error) {
      this.imagePaths.set(before);
    }

    return !error;
  }
}
