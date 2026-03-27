import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShoppingListService } from '../../services/shopping-list.service';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-entity-list',
  template: `<div class="container mx-auto p-4">
  <h1 class="text-2xl font-bold text-primary mb-4">Shopping List</h1>
  <div class="bg-secondary p-4 rounded-lg shadow-md">
    <p class="text-center text-gray-700">Your shopping list is currently empty.</p>
  </div>
</div>`
})
export class EntityListComponent implements OnInit {
  private shoppingListService = inject(ShoppingListService);
  shoppingList = signal<ShoppingListItem[]>([]);

  ngOnInit(): void {
    this.loadShoppingList();
  }

  private loadShoppingList(): void {
    this.shoppingListService.getAll().subscribe(
      items => this.shoppingList.set(items),
      error => console.error('Failed to load shopping list', error)
    );
  }
}
