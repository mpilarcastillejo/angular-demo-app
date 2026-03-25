import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { OrderListComponent } from './order-list.component';
import { OrderService } from '../services/order.service';
import { Order, PaginatedOrders } from '../models/order.model';

const MOCK_ORDERS: Order[] = [
  { orderNumber: '123', date: '2023-10-01', total: 100, status: 'Pending' },
  { orderNumber: '124', date: '2023-10-02', total: 200, status: 'Shipped' }
];

const MOCK_PAGINATED_ORDERS: PaginatedOrders = {
  orders: MOCK_ORDERS,
  currentPage: 1,
  totalPages: 1,
  pageSize: 10,
  totalItems: 2
};

describe('OrderListComponent', () => {
  let component: OrderListComponent;
  let fixture: ComponentFixture<OrderListComponent>;
  let orderServiceSpy: jasmine.SpyObj<OrderService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    orderServiceSpy = jasmine.createSpyObj('OrderService', ['getAll']);
    orderServiceSpy.getAll.and.returnValue(of(MOCK_PAGINATED_ORDERS));

    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      declarations: [OrderListComponent],
      providers: [
        { provide: OrderService, useValue: orderServiceSpy },
        { provide: Router, useValue: routerSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load orders on init', fakeAsync(() => {
    component.ngOnInit();
    tick();
    expect(orderServiceSpy.getAll).toHaveBeenCalled();
    expect(component.orders()).toEqual(MOCK_ORDERS);
  }));

  it('should navigate to order detail on row click', () => {
    const order: Order = MOCK_ORDERS[0];
    component.navigateToDetail(order);
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/order-detail', order.orderNumber]);
  });

  it('should have columns set correctly', () => {
    expect(component.columns).toEqual([
      { field: 'orderNumber', header: 'Order Number' },
      { field: 'date', header: 'Date' },
      { field: 'total', header: 'Total' },
      { field: 'status', header: 'Status' }
    ]);
  });
});
