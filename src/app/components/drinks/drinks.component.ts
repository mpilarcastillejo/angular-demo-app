import { Component, OnInit, signal, inject } from '@angular/core';
import { EntityService } from './entity.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  standalone: true,
  imports: [HttpClientModule],
  selector: 'app-entity-list',
  template: `<div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold text-primary-color mb-4">Drinks</h1>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      <ng-container *ngIf="drinks().length; else noDrinks">
        <div *ngFor="let drink of drinks()" class="bg-secondary-color p-4 rounded-lg shadow-md">
          <h2 class="text-xl font-semibold text-primary-color">{{ drink.name }}</h2>
          <p class="text-gray-700">{{ drink.description }}</p>
          <button class="mt-2 bg-primary-color text-white py-1 px-4 rounded hover:bg-opacity-90">
            View Details
          </button>
        </div>
      </ng-container>
      <ng-template #noDrinks>
        <p class="text-error-color">No drinks available.</p>
      </ng-template>
    </div>
  </div>`
})
export class EntityListComponent implements OnInit {
  private entityService = inject(EntityService);
  drinks = signal<any[]>([]);

  ngOnInit(): void {
    this.loadDrinks();
  }

  private loadDrinks(): void {
    this.entityService.getAll<any>('drinks').subscribe(
      data => this.drinks(data),
      error => console.error('Error loading drinks:', error)
    );
  }
}
