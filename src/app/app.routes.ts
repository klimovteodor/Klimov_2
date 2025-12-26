import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout';
import { ItemsListComponent } from './items-list/items-list';
import { ItemFormComponent } from './item-form/item-form';
import { ItemDetailsViewComponent } from './item-details-view/item-details-view';
import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';
import { authGuard } from './shared/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'items', pathMatch: 'full' },

      // ✅ перегляд без авторизації
      { path: 'items', component: ItemsListComponent },

      // ✅ додавання лише після логіну (ВАЖЛИВО: до items/:id)
      { path: 'items/new', component: ItemFormComponent, canActivate: [authGuard] },

      // ✅ деталі без авторизації
      { path: 'items/:id', component: ItemDetailsViewComponent },

      // ✅ сторінки логіну/реєстрації доступні всім
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },

      { path: '**', redirectTo: 'items' },
    ],
  },
];
