import { Component } from '@angular/core';
import { ContentTextForm } from '../components/content-text-form/content-text-form';

@Component({
  imports: [ContentTextForm],
  selector: 'app-shipping-tab',
  template: ` <app-content-text-form name="shipping" /> `
})
export class ShippingTab {}
