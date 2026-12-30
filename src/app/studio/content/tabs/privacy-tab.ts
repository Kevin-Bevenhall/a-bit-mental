import { Component } from '@angular/core';
import { ContentTextForm } from '../components/content-text-form/content-text-form';

@Component({
  imports: [ContentTextForm],
  selector: 'app-privacy-tab',
  styles: ``,
  template: ` <app-content-text-form name="privacy" /> `
})
export class PrivacyTab {}
