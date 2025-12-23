import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Gadget } from '../shared/models/gadget.model';
import { DataService } from '../shared/services/data.service';

@Component({
  selector: 'app-item-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './item-details.html',
})
export class ItemDetailsComponent implements OnInit {
  item?: Gadget;

  constructor(private readonly route: ActivatedRoute, private readonly  dataService: DataService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.dataService.getItemById(id).subscribe((res) => {
      this.item = res;
    });
  }
}
