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
    { link: '/products/accessories', title: 'Accessories' },
    { link: '/products/bags', title: 'Bags' },
    { link: '/products/decor', title: 'Decor' },
    { link: '/about', title: 'AboutMe' },
    { link: '/gallery', title: 'Gallery' }
  ] as const;
}
