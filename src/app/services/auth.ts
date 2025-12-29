import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:3000/login';
  private role: string = '';

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  login(email: string, password: string) {
    return this.http.post<{ token: string }>(this.apiUrl, { email, password });
  }

  saveToken(token: string): void {
    localStorage.setItem('token', token);

    // Decode role from token payload
    const payload = JSON.parse(atob(token.split('.')[1]));
    this.role = payload.role;
    localStorage.setItem('role', this.role);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    return localStorage.getItem('role') === 'admin';
  }

  isManager(): boolean {
    return localStorage.getItem('role') === 'manager';
  }

  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
