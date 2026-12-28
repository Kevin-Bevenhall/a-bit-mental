import { Service } from '@angular/core';
import { BaseImageService } from '@shared/services/base-image.service';

@Service()
export class ProductImageService extends BaseImageService {
  protected override bucketName = 'product-images';
}
