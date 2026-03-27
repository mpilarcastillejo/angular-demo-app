import { Component, signal } from '@angular/core';

@Component({
  standalone: true,
  imports: [],
  selector: 'app-entity-list',
  template: `
    <div class="container mx-auto p-4">
      <h1 class="text-2xl font-bold text-primary_color">Events</h1>
      <div class="mt-4">
        <p class="text-secondary_color">Explore our upcoming events and activities.</p>
      </div>
    </div>
  `
})
export class EntityListComponent {
  // No additional logic or state is required as per the provided template and context
}
