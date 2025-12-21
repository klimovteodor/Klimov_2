import { Injectable } from '@angular/core';
import { Gadget } from '../models/gadget.model';

@Injectable({ providedIn: 'root' })
export class DataService {
  private items: Gadget[] = [
    { id: 1, name: 'Smart Watch X', brand: 'Apple', price: 1999, inStock: true,  imageUrl: 'https://picsum.photos/seed/watch/400/220' },
    { id: 2, name: 'Wireless Headphones Pro', brand: 'Sony', price: 4999, inStock: false, imageUrl: 'https://picsum.photos/seed/headphones/400/220' },
    { id: 3, name: 'Power Bank 20000mAh', brand: 'Anker', price: 1299, inStock: true,  imageUrl: 'https://picsum.photos/seed/powerbank/400/220' },
    { id: 4, name: 'iPhone 13', brand: 'Apple', price: 20000, inStock: false, imageUrl: 'https://picsum.photos/seed/iphone/400/220' },
  ];

  getItemById(id: number): Gadget | undefined {
    return this.items.find(x => x.id === id);
  }
}
