import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink, NgOptimizedImage],
  selector: 'app-home-card',
  styleUrl: './home-card.scss',
  templateUrl: './home-card.html'
})
export class HomeCard {
  link = input.required<string>();
  title = input.required<string>();
  image = input<string>();
}
