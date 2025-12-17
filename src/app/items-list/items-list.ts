import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Gadget } from '../shared/models/gadget.model';
import { ItemCardComponent } from '../item-card/item-card';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, ItemCardComponent],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.css'],
})
export class ItemsListComponent {
  items: Gadget[] = [
    { id: 1, name: 'Smart Watch X', brand: 'Apple', price: 1999, inStock: true },
    { id: 2, name: 'Wireless Headphones Pro', brand: 'Sony', price: 4999, inStock: false },
    { id: 3, name: 'Power Bank 20000mAh', brand: 'Anker', price: 1299, inStock: true },
    { id: 4, name: 'iPhone 13', brand : 'Apple' , price: 20000, inStock: false},
  ];
}
