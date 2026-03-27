import { Component, OnInit, signal, inject } from '@angular/core';
import { ToolbarComponent } from 'components/toolbar/toolbar.component';
import { SidenavComponent } from 'components/sidenav/sidenav.component';
import { BottomNavComponent } from 'components/bottom-nav/bottom-nav.component';
import { EntityService } from 'services/entity.service';

@Component({
  selector: 'app-main-navigation',
  standalone: true,
  imports: [ToolbarComponent, SidenavComponent, BottomNavComponent],
  template: `<div class="flex flex-col min-h-screen bg-secondary_color">
  <app-toolbar class="bg-primary_color text-white"></app-toolbar>
  <div class="flex flex-1">
    <app-sidenav class="hidden md:block w-64 bg-primary_color text-white"></app-sidenav>
    <div class="flex-1 p-4">
      <ng-content></ng-content>
    </div>
  </div>
  <app-bottom-nav class="block md:hidden bg-primary_color text-white"></app-bottom-nav>
</div>`
})
export class MainNavigationComponent implements OnInit {
  private entityService = inject(EntityService);
  entities = signal<any[]>([]);

  ngOnInit(): void {
    this.entityService.getAll().subscribe(data => this.entities.set(data));
  }
}
