import { Component, inject, signal } from '@angular/core';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '@core/services/auth.service';
import { Button } from '@shared/components/button/button';
import { Card } from '@shared/components/card/card';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink, Button, Card],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  
  protected readonly username = signal('');
  protected readonly name = signal('');
  protected readonly errorMessage = signal('');
  protected readonly loading = signal(false);
  
  onSubmit(): void {
    const userVal = this.username().trim();
    if (!userVal) {
      this.errorMessage.set('Please enter a username');
      return;
    }
    
    this.loading.set(true);
    this.errorMessage.set('');
    
    // Mock network lag
    setTimeout(() => {
      const displayName = this.name().trim() || 'Demo Architect';
      const success = this.authService.login(userVal, displayName);
      
      if (success) {
        const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
        this.router.navigateByUrl(returnUrl);
      } else {
        this.errorMessage.set('Invalid credentials. Hint: any username works!');
      }
      this.loading.set(false);
    }, 800);
  }
}
