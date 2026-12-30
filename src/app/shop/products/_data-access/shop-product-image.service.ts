import { Service } from '@angular/core';
import { BaseImageService } from '@shared/services/base-image.service';

@Service()
export class ShopProductImageService extends BaseImageService {
  protected override bucketName = 'product-images';
}
