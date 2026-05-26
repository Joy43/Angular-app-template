import { Component, inject, signal } from '@angular/core';
import { AuthService } from '@core/services/auth.service';
import { Button } from '@shared/components/button/button';
import { Card } from '@shared/components/card/card';

@Component({
  selector: 'app-dashboard',
  imports: [Button, Card],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  protected readonly authService = inject(AuthService);
  
  protected readonly stats = signal([
    { title: 'Core Services', count: 2, desc: 'AuthService & AuthGuard' },
    { title: 'Shared Widgets', count: 2, desc: 'Button & Card components' },
    { title: 'Feature Routes', count: 3, desc: 'Home, Login & Dashboard' }
  ]);
  
  protected readonly files = signal([
    { name: 'tsconfig.json', type: 'Config', status: 'Mapped', info: 'Alias paths configured' },
    { name: 'src/styles.scss', type: 'Styles', status: 'Configured', info: 'Design variables & orbs' },
    { name: 'auth.service.ts', type: 'Core Service', status: 'Singleton', info: 'Signals session state' },
    { name: 'auth.guard.ts', type: 'Core Guard', status: 'Active', info: 'Protects route boundaries' },
    { name: 'button.ts', type: 'Shared UI', status: 'Reusable', info: 'Standard interactive controls' },
    { name: 'card.ts', type: 'Shared UI', status: 'Reusable', info: 'Glassmorphic box containers' }
  ]);
}
