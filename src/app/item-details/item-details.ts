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

  constructor(private route: ActivatedRoute, private data: DataService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.item = this.data.getItemById(id);
  }
}
