import { NgOptimizedImage } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '@shared/api/product.types';
import { ShopProductImageService } from '@shop/products/_data-access/shop-product-image.service';

@Component({
  imports: [NgOptimizedImage, RouterLink],
  selector: 'app-shop-product-card',
  styleUrl: './shop-product-card.scss',
  templateUrl: './shop-product-card.html'
})
export class ShopProductCard {
  protected imageService = inject(ShopProductImageService);

  product = input.required<Product>();
}
