// Complete Angular TypeScript component
import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InventoryService, InventoryItem } from './inventory.service';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-entity-list',
  template: `
    <div class="container mx-auto p-4">
      <h1 class="text-2xl font-bold text-primary_color">Inventory</h1>
      <div class="mt-4">
        <ul>
          <li *ngFor="let item of inventoryItems()">
            {{ item.name }} - {{ item.quantity }} in stock
          </li>
        </ul>
      </div>
    </div>
  `
})
export class EntityListComponent implements OnInit {
  private inventoryService = inject(InventoryService);
  inventoryItems = signal<InventoryItem[]>([]);

  ngOnInit(): void {
    this.loadInventory();
  }

  private loadInventory(): void {
    this.inventoryService.getAll().subscribe(
      items => this.inventoryItems(items),
      error => console.error('Error loading inventory:', error)
    );
  }
}
