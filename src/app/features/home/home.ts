import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '@shared/components/button/button';
import { Card } from '@shared/components/card/card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Button, Card],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  protected readonly counter = signal(0);
  
  increment(): void {
    this.counter.update(v => v + 1);
  }
  
  decrement(): void {
    if (this.counter() > 0) {
      this.counter.update(v => v - 1);
    }
  }
}
