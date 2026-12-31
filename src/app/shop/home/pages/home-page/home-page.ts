import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { HomeCard } from '@shop/home/components/home-card/home-card';

@Component({
  imports: [TranslocoDirective, RouterLink, HomeCard],
  selector: 'app-home-page',
  styleUrl: './home-page.scss',
  templateUrl: './home-page.html'
})
export class HomePage {
  tiles = [
    { link: '/products/accessories', title: 'Accessories', image: '/images/accessory-bunny.webp' },
    { link: '/products/bags', title: 'Bags', image: 'images/bag.webp' },
    { link: '/products/decor', title: 'Decor', image: 'images/decor.webp' },
    { link: '/about', title: 'AboutMe', image: undefined },
    { link: '/gallery', title: 'Gallery', image: undefined }
  ] as const;
}
