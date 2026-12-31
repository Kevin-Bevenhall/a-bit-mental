import { NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { LocalizationService } from '@shared/services/localization.service';
import { ShopProductImageService } from '@shop/products/_data-access/shop-product-image.service';
import { ShopProductQueries } from '@shop/products/_data-access/shop-product.queries';
import { ShopProductCard } from '@shop/products/components/shop-product-card/shop-product-card';
import { injectQuery } from '@tanstack/angular-query';

const CATEGORY_LINKS = { bag: 'bags', accessory: 'accessories', decor: 'decor' } as const;

@Component({
  imports: [
    TranslocoDirective,
    TitleCasePipe,
    RouterLink,
    NgOptimizedImage,
    MatButtonModule,
    MatExpansionModule,
    ShopProductCard
  ],
  selector: 'app-shop-product-detail-page',
  styleUrl: './shop-product-detail-page.scss',
  templateUrl: './shop-product-detail-page.html'
})
export class ShopProductDetailPage {
  private shopProductQueries = inject(ShopProductQueries);
  private localizationService = inject(LocalizationService);
  protected imageService = inject(ShopProductImageService);

  productId = input.required<string>();

  detail = injectQuery(() => this.shopProductQueries.detail(Number(this.productId())));
  list = injectQuery(() => this.shopProductQueries.list());

  selectedImage = linkedSignal(() => this.detail.data()?.imagePaths[0]);

  categoryLink = computed(() => {
    const category = this.detail.data()?.category;
    return category ? CATEGORY_LINKS[category] : null;
  });

  texts = computed(() => {
    const product = this.detail.data();
    if (!product) return null;

    const isEnglish = this.localizationService.language() === 'en';
    const getText = (en: string | null, sv: string | null) => (isEnglish && en) || sv;

    return {
      from: getText(product.fromDescriptionEn, product.fromDescriptionSv),
      to: getText(product.toDescriptionEn, product.toDescriptionSv),
      measurements: [
        { title: 'Height', value: product.height, note: getText(product.heightNoteEn, product.heightNoteSv) },
        { title: 'Width', value: product.width, note: getText(product.widthNoteEn, product.widthNoteSv) },
        { title: 'Length', value: product.length, note: getText(product.lengthNoteEn, product.lengthNoteSv) },
        { title: 'Depth', value: product.depth, note: getText(product.depthNoteEn, product.depthNoteSv) }
      ].filter(({ value }) => value !== null)
    };
  });

  relatedProducts = computed(() =>
    (this.list.data() ?? []).filter(({ id }) => id !== this.detail.data()?.id).slice(0, 3)
  );
}
