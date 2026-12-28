import { Service } from '@angular/core';
import { BaseImageService } from '@shared/services/base-image.service';

@Service()
export class ProductImageService extends BaseImageService {
  override bucketName = 'product-images';
}
