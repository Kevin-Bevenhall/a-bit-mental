import { inject, Service } from '@angular/core';
import { SupabaseService } from '@core/services/supabase.service';
import { shrinkImage } from '@shared/utils/shrink-image';

const IMAGE_SIZES = { small: 600, large: 1600 };
type ImageSize = keyof typeof IMAGE_SIZES;

@Service()
export abstract class BaseImageService {
  private readonly bucket = inject(SupabaseService).client.storage;

  abstract bucketName: string;

  getUrl(path: string, size: ImageSize): string {
    return this.bucket.from(this.bucketName).getPublicUrl(`${size}/${path}`).data.publicUrl;
  }

  async upload(file: File): Promise<string> {
    const path = `${crypto.randomUUID()}.webp`;

    await Promise.all([this.uploadWithSize(file, path, 'small'), this.uploadWithSize(file, path, 'large')]);

    return path;
  }

  async delete(paths: string[]): Promise<void> {
    if (!paths.length) return;

    await this.bucket.from(this.bucketName).remove(paths.flatMap((path) => [`small/${path}`, `large/${path}`]));
  }

  private async uploadWithSize(file: File, path: string, size: ImageSize): Promise<void> {
    const image = await shrinkImage(file, IMAGE_SIZES[size]);

    const { error } = await this.bucket.from(this.bucketName).upload(`${size}/${path}`, image, {
      contentType: 'image/webp',
      cacheControl: '31536000'
    });

    if (error) throw error;
  }
}
