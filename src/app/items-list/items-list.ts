import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { ItemCardComponent } from '../item-card/item-card';
import { DataService } from '../shared/services/data.service';
import { Gadget } from '../shared/models/gadget.model';
import { Observable } from 'rxjs';
import { AuthService } from '../shared/services/auth.service';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, ItemCardComponent],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.css'],
})
export class ItemsListComponent implements OnInit {
  private dataService = inject(DataService);
  private auth = inject(AuthService);

  search = new FormControl<string>('', { nonNullable: true });

  items$: Observable<Gadget[]> = this.dataService.items$;

  ngOnInit(): void {

    this.dataService.loadItems().subscribe();

    this.search.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((value) => {
        const q = value.trim();
        if (!q) this.dataService.loadItems().subscribe();
        else this.dataService.searchItems(q).subscribe();
      });
  }
  isLoggedIn(): boolean {
    return this.auth.isAuthenticated();
  }
}
