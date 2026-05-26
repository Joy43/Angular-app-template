import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface User {
  username: string;
  name: string;
  email: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly platformId = inject(PLATFORM_ID);
  
  // Backing signal for the current user
  private readonly _currentUser = signal<User | null>(null);
  
  // Read-only public exposures
  public readonly currentUser = computed(() => this._currentUser());
  public readonly isAuthenticated = computed(() => this._currentUser() !== null);
  
  constructor() {
    // Only access localStorage in the browser to prevent SSR reference errors
    if (isPlatformBrowser(this.platformId)) {
      try {
        const savedUser = localStorage.getItem('app_user');
        if (savedUser) {
          this._currentUser.set(JSON.parse(savedUser));
        }
      } catch (e) {
        console.error('Error reading auth state from localStorage:', e);
      }
    }
  }
  
  public login(username: string, name: string = 'Demo User'): boolean {
    const user: User = {
      username: username.toLowerCase(),
      name: name,
      email: `${username.toLowerCase()}@example.com`,
      role: 'Administrator'
    };
    
    this._currentUser.set(user);
    
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem('app_user', JSON.stringify(user));
      } catch (e) {
        console.error('Error saving auth state to localStorage:', e);
      }
    }
    
    return true;
  }
  
  public logout(): void {
    this._currentUser.set(null);
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.removeItem('app_user');
      } catch (e) {
        console.error('Error clearing auth state from localStorage:', e);
      }
    }
  }
}
