import { Component, OnInit, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { PageHeaderComponent } from '@shared/components/page-header/page-header.component';
import { SharedTableComponent } from '@shared/components/table/shared-table.component';
import { OrderService } from '../services/order.service';
import { Order, PaginatedOrders } from '../models/order.model';

@Component({
  standalone: true,
  imports: [PageHeaderComponent, SharedTableComponent],
  selector: 'app-order-list',
  template: `<div class="container mx-auto p-4">
  <app-page-header title="Order List" class="mb-4"></app-page-header>
  <app-shared-table 
    [data]="orders()" 
    [columns]="columns" 
    [pageSize]="10" 
    (rowClick)="navigateToDetail($event)" 
    class="w-full">
  </app-shared-table>
</div>`
})
export class OrderListComponent implements OnInit {
  private orderService = inject(OrderService);
  private router = inject(Router);

  orders = signal<Order[]>([]);
  columns = [
    { field: 'orderNumber', header: 'Order Number' },
    { field: 'date', header: 'Date' },
    { field: 'total', header: 'Total' },
    { field: 'status', header: 'Status' }
  ];

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orderService.getAll().subscribe({
      next: (data: PaginatedOrders) => this.orders(data.orders),
      error: (err) => console.error('Failed to load orders', err)
    });
  }

  navigateToDetail(order: Order): void {
    this.router.navigate(['/order-detail', order.orderNumber]);
  }
}
