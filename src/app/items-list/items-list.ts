import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Gadget } from '../shared/models/gadget.model';
import { ItemCardComponent } from '../item-card/item-card';
import { DataService } from '../shared/services/data.service';


@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, FormsModule,ItemCardComponent],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.css'],
})
export class ItemsListComponent implements OnInit {
  searchTerm = '';
  items: Gadget[] = [];

  constructor(private readonly dataService: DataService) {}

  ngOnInit(): void {
    this.items = this.dataService.getItems();
  }

  get filteredItems(): Gadget[] {
    const q = this.searchTerm.trim().toLowerCase();
    if (!q) return this.items;

    return this.items.filter(x =>
      x.name.toLowerCase().includes(q) || x.brand.toLowerCase().includes(q)
    );
  }

  onItemSelected(item: Gadget): void {
    console.log('Обраний елемент:', item); //
  }
}
