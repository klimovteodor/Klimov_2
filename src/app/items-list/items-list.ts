import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';

import { Gadget } from '../shared/models/gadget.model';
import { ItemCardComponent } from '../item-card/item-card';
import { DataService } from '../shared/services/data.service';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ItemCardComponent],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.css'],
})
export class ItemsListComponent implements OnInit, OnDestroy {
  searchTerm = '';
  items: Gadget[] = [];

  private readonly destroy$ = new Subject<void>();

  constructor(private readonly dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getItems()
      .pipe(takeUntil(this.destroy$))
      .subscribe(list => {

        this.items = list;
      });

    this.dataService.items$
      .pipe(takeUntil(this.destroy$))
      .subscribe(list => {
        this.items = list;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }


  onSearchChange(value: string): void {
    this.searchTerm = value;
    this.dataService.filterItems(value);
  }

  onItemSelected(item: Gadget): void {
    console.log('Обраний елемент:', item);
  }
}
