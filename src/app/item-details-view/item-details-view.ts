import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { switchMap, map, tap } from 'rxjs';
import { DataService } from '../shared/services/data.service';

@Component({
  selector: 'app-item-details-view',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './item-details-view.html',
  styleUrls: ['./item-details-view.css'],
})
export class ItemDetailsViewComponent {
  private route = inject(ActivatedRoute);
  private dataService = inject(DataService);

  item$ = this.route.paramMap.pipe(
    map(params => Number(params.get('id'))),
    tap(id => console.log('ROUTE id =', id)),
    switchMap(id => this.dataService.getItemById(id)),
    tap(item => console.log('ITEM =', item))
  );
}
