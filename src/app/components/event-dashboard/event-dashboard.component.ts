import { Component } from '@angular/core';
import { signal } from '@angular/core';

@Component({
  standalone: true,
  imports: [],
  selector: 'app-event-dashboard',
  template: `<div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold text-primary_color">Event Dashboard</h1>
    <div class="mt-4">
      <p class="text-secondary_color">Welcome to the Event Dashboard. Here you can manage all your events efficiently.</p>
    </div>
  </div>`
})
export class EventDashboardComponent {
  // No additional logic needed as per the provided template and context
}
