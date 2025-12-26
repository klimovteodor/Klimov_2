import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../shared/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  error = '';

  form = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(4)] }),
  });

  submit(): void {
    this.error = '';
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const ok = this.auth.register(this.form.controls.email.value, this.form.controls.password.value);

    if (!ok) {
      this.error = 'Не вдалося зареєструвати (можливо, email вже існує або пароль занадто короткий).';
      return;
    }

    this.router.navigate(['/items']);
  }
}
