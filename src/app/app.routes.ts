import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout';
import { ItemsListComponent } from './items-list/items-list';
import { ItemFormComponent } from './item-form/item-form';
import { ItemDetailsViewComponent } from './item-details-view/item-details-view';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'items', pathMatch: 'full' },
      { path: 'items/new', component: ItemFormComponent },
      { path: 'items', component: ItemsListComponent },
      { path: 'items/:id', component: ItemDetailsViewComponent },
    ],
  },
];
