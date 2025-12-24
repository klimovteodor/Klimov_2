import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Gadget } from '../shared/models/gadget.model';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './item-card.html',
  styleUrls: ['./item-card.css'],
})
export class ItemCardComponent {
  @Input() item!: Gadget;
  @Output() selected = new EventEmitter<Gadget>();

  onDetailsClick(event: MouseEvent): void {

    this.selected.emit(this.item);
  }
}
