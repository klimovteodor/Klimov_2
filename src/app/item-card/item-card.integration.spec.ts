import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';

import { ItemCardComponent } from './item-card';
import { Gadget } from '../shared/models/gadget.model';

@Component({
  standalone: true,
  imports: [ItemCardComponent],
  template: `
    <app-item-card [item]="item" (selected)="onSelected($event)"></app-item-card>
    <div class="selected-name">{{ selectedName }}</div>
  `,
})
class HostComponent {
  item: Gadget = {
    id: 1,
    name: 'Smart Watch X',
    brand: 'Apple',
    price: 1999,
    inStock: true,
    imageUrl: 'x',
  } as Gadget;

  selectedName = '';

  onSelected(g: Gadget) {
    this.selectedName = g.name;
  }
}

describe('Integration: HostComponent + ItemCardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
      providers: [provideRouter([])],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  it('клік по "Детальніше" в ItemCard має оновити стан HostComponent', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const details = fixture.debugElement.query(By.css('a.details'));
    details.triggerEventHandler('click', new MouseEvent('click'));
    fixture.detectChanges();

    const selected = fixture.nativeElement.querySelector('.selected-name') as HTMLElement;
    expect(selected.textContent).toContain('Smart Watch X');
  });
});
