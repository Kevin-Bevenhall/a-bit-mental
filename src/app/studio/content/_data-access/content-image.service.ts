import { Service } from '@angular/core';
import { BaseImageService } from '@shared/services/base-image.service';

@Service()
export class ContentImageService extends BaseImageService {
  protected override bucketName = 'content-images';
}
