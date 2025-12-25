import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { catchError, map, of, startWith, switchMap } from 'rxjs';

import { DataService } from '../shared/services/data.service';
import { Gadget } from '../shared/models/gadget.model';

type DetailsState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; item: Gadget };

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

  state$ = this.route.paramMap.pipe(
    map((params) => Number(params.get('id'))),
    switchMap((id) =>
      this.dataService.getItemById(id).pipe(
        map((item) => ({ status: 'success', item } as DetailsState)),
        catchError((err) => {
          console.error('Details error:', err);
          return of({
            status: 'error',
            message: 'Елемент не знайдено або сталася помилка завантаження.',
          } as DetailsState);
        })
      )
    ),
    startWith({ status: 'loading' } as DetailsState)
  );
}
