import { CdkDrag, CdkDropList, moveItemInArray } from '@angular/cdk/drag-drop';
import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoDirective } from '@jsverse/transloco';
import { ConfirmDialog, ConfirmDialogData } from '@shared/components/confirm-dialog';
import { BaseDataQueries } from '@shared/queries/base-data.queries';
import { BaseImageService } from '@shared/services/base-image.service';
import { tryCatch } from '@shared/utils/try-catch';
import { injectMutation } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';

@Component({
  imports: [MatIconModule, TranslocoDirective, MatButtonModule, CdkDrag, CdkDropList, NgOptimizedImage],
  selector: 'app-image-list',
  styleUrl: './image-list.scss',
  templateUrl: './image-list.html'
})
export class ImageList<
  T extends { id: number; imagePaths: string[] },
  TCreate extends object,
  TUpdate extends { imagePaths?: string[] }
> {
  private dialog = inject(MatDialog);

  queries = input.required<BaseDataQueries<T, TCreate, TUpdate>>();
  imageService = input.required<BaseImageService>();
  detailData = input.required<T>();

  private update = injectMutation(() => this.queries().update());
  private upload = injectMutation(() => ({
    mutationFn: (files: File[]) => Promise.all(files.map((file) => this.imageService().upload(file))),
    meta: { errorMessage: 'UploadFailed' }
  }));

  private imagePaths = linkedSignal(() => this.detailData().imagePaths);
  images = computed(() => this.imagePaths().map((path) => ({ path, url: this.imageService().getUrl(path, 'small') })));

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

    const paths = this.imagePaths().filter((x) => x !== path);
    const saved = await this.save(paths);
    if (saved) {
      await this.imageService().delete([path]);
    }
  }

  private async save(imagePaths: string[]) {
    const previous = this.imagePaths();
    this.imagePaths.set(imagePaths);

    const payload = { imagePaths } as TUpdate;
    const { error } = await tryCatch(this.update.mutateAsync({ id: this.detailData().id, payload }));
    if (error) {
      this.imagePaths.set(previous);
    }

    return !error;
  }
}
