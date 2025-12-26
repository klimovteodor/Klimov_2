import { Injectable } from '@angular/core';

type User = { email: string; password: string };

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly TOKEN_KEY = 'jwt_token';
  private readonly USERS_KEY = 'auth_users';

  private loadUsers(): User[] {
    try {
      const raw = localStorage.getItem(this.USERS_KEY);
      return raw ? (JSON.parse(raw) as User[]) : [];
    } catch {
      return [];
    }
  }

  private saveUsers(users: User[]): void {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }


  register(email: string, password: string): boolean {
    const e = email.trim().toLowerCase();
    if (!e || password.length < 4) return false;

    const users = this.loadUsers();
    const exists = users.some((u) => u.email === e);
    if (exists) return false;

    users.push({ email: e, password });
    this.saveUsers(users);


    localStorage.setItem(this.TOKEN_KEY, this.makeFakeJwt(e));
    return true;
  }

  login(email: string, password: string): boolean {
    const e = email.trim().toLowerCase();
    const users = this.loadUsers();
    const ok = users.some((u) => u.email === e && u.password === password);

    if (!ok) return false;

    localStorage.setItem(this.TOKEN_KEY, this.makeFakeJwt(e));
    return true;
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  private makeFakeJwt(email: string): string {

    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(JSON.stringify({ sub: email, iat: Date.now() }));
    const signature = 'fake-signature';
    return `${header}.${payload}.${signature}`;
  }
}
