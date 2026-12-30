import { Component } from '@angular/core';
import { ContentTextForm } from '@studio/content/components/content-text-form/content-text-form';

@Component({
  imports: [ContentTextForm],
  selector: 'app-returns-tab',
  template: ` <app-content-text-form name="returns" /> `
})
export class ReturnsTab {}
