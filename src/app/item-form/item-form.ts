import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { DataService } from '../shared/services/data.service';
import { Gadget } from '../shared/models/gadget.model';

type GadgetForm = {
  name: FormControl<string>;
  brand: FormControl<string>;
  price: FormControl<number>;
  inStock: FormControl<boolean>;
  imageUrl: FormControl<string>;
};

@Component({
  selector: 'app-item-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './item-form.html',
  styleUrls: ['./item-form.css'],
})
export class ItemFormComponent {
  private dataService = inject(DataService);
  private router = inject(Router);

  form = new FormGroup<GadgetForm>({
    name: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(2)]}),
    brand: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    price: new FormControl(0, {nonNullable: true, validators: [Validators.required, Validators.min(1)]}),
    inStock: new FormControl(true, {nonNullable: true}),
    imageUrl: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/^(https?:\/\/|data:image\/).+/i),
      ],
    }),
  });

  get f() {
    return this.form.controls;
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const value = this.form.getRawValue();

    this.dataService.addItem(value).subscribe({
      next: () => this.router.navigate(['/items']),
      error: (e) => {
        console.error(e);
      },
    });
  }
}
