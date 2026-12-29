import { inject, Service } from '@angular/core';
import { Content, ContentCreate, ContentUpdate } from '@shared/api/content.types';
import { BaseDataQueries } from '@shared/queries/base-data.queries';
import { ContentService } from '@studio/content/_data-access/content.service';

@Service()
export class ContentQueries extends BaseDataQueries<Content, ContentCreate, ContentUpdate> {
  protected override dataService = inject(ContentService);
  protected override queryKey = 'content';
  protected override entityName = 'Content';
}
