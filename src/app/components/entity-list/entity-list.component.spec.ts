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
  total: 2
};

describe('OrderListComponent', () => {
  let component: OrderListComponent;
  let fixture: ComponentFixture<OrderListComponent>;
  let orderServiceSpy: jasmine.SpyObj<OrderService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    const orderServiceMock = jasmine.createSpyObj('OrderService', ['getAll']);
    const routerMock = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      declarations: [OrderListComponent],
      providers: [
        { provide: OrderService, useValue: orderServiceMock },
        { provide: Router, useValue: routerMock }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(OrderListComponent);
    component = fixture.componentInstance;
    orderServiceSpy = TestBed.inject(OrderService) as jasmine.SpyObj<OrderService>;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load orders on init', fakeAsync(() => {
    orderServiceSpy.getAll.and.returnValue(of(MOCK_PAGINATED_ORDERS));

    component.ngOnInit();
    tick();

    expect(orderServiceSpy.getAll).toHaveBeenCalled();
    expect(component.orders()).toEqual(MOCK_ORDERS);
  }));

  it('should navigate to order detail on row click', () => {
    const mockOrder: Order = { orderNumber: '123', date: '2023-10-01', total: 100, status: 'Pending' };

    component.navigateToDetail(mockOrder);

    expect(routerSpy.navigate).toHaveBeenCalledWith(['/order-detail', mockOrder.orderNumber]);
  });

  it('should have correct columns defined', () => {
    expect(component.columns).toEqual([
      { field: 'orderNumber', header: 'Order Number' },
      { field: 'date', header: 'Date' },
      { field: 'total', header: 'Total' },
      { field: 'status', header: 'Status' }
    ]);
  });
});
