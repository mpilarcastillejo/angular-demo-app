import { Component, OnInit, inject, signal } from '@angular/core';
import { EntityService } from './entity.service';

@Component({
  standalone: true,
  imports: [],
  selector: 'app-entity-list',
  template: `<div class="container mx-auto p-4">
  <h1 class="text-2xl font-bold text-primary mb-4">Reports</h1>
  <div class="bg-secondary p-6 rounded-lg shadow-md">
    <p class="text-gray-700">No reports available at the moment.</p>
  </div>
</div>`
})
export class EntityListComponent implements OnInit {
  private entityService = inject(EntityService);
  entities = signal<any[]>([]);

  ngOnInit(): void {
    this.loadEntities();
  }

  private loadEntities(): void {
    this.entityService.getAllEntities().subscribe(
      data => this.entities.set(data),
      error => console.error('Error loading entities', error)
    );
  }
}
