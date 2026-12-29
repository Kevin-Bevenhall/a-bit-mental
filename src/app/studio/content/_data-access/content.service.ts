import { Service } from '@angular/core';
import { Content, ContentCreate, ContentUpdate } from '@shared/api/content.types';
import { BaseDataService } from '@shared/services/base-data.service';

@Service()
export class ContentService extends BaseDataService<Content, ContentCreate, ContentUpdate> {
  protected override tableName = 'content' as const;
}
