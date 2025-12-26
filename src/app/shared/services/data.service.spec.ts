import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { DataService } from './data.service';
import { Gadget } from '../models/gadget.model';

describe('DataService', () => {
  let service: DataService;
  let httpMock: HttpTestingController;

  const mockItems: Gadget[] = [
    { id: 1, name: 'Smart Watch X', brand: 'Apple', price: 1999, inStock: true, imageUrl: 'x' } as Gadget,
    { id: 2, name: 'Wireless Headphones Pro', brand: 'Sony', price: 4999, inStock: false, imageUrl: 'y' } as Gadget,
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [DataService],
    });

    service = TestBed.inject(DataService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('loadItems() має робити GET /items і оновлювати items$', () => {
    let latest: Gadget[] = [];

    service.items$.subscribe((v) => (latest = v));

    service.loadItems().subscribe((items) => {
      expect(items.length).toBe(2);
      expect(items[0].brand).toBe('Apple');
    });

    const req = httpMock.expectOne('/items');
    expect(req.request.method).toBe('GET');
    req.flush(mockItems);

    expect(latest.length).toBe(2);
    expect(latest[1].inStock).toBe(false);
  });

  it('getItemById() має робити GET /items/:id', () => {
    service.getItemById(7).subscribe((item) => {
      expect(item.id).toBe(7);
      expect(item.name).toBe('Pixel');
    });

    const req = httpMock.expectOne('/items/7');
    expect(req.request.method).toBe('GET');
    req.flush({ id: 7, name: 'Pixel', brand: 'Google', price: 1, inStock: true, imageUrl: 'z' } as Gadget);
  });
});
