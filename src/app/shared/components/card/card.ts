import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.scss'
})
export class Card {
  title = input<string>('');
  subtitle = input<string>('');
  hoverable = input<boolean>(true);
}
