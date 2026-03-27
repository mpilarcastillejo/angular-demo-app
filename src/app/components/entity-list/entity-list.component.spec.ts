import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { EntityListComponent } from './entity-list.component';
import { ShoppingListService } from '../../services/shopping-list.service';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';

interface ShoppingListItem {
  id: number;
  name: string;
  quantity: number;
}

const MOCK_SHOPPING_LIST: ShoppingListItem[] = [
  { id: 1, name: 'Apples', quantity: 3 },
  { id: 2, name: 'Bananas', quantity: 5 }
];

describe('EntityListComponent', () => {
  let component: EntityListComponent;
  let fixture: ComponentFixture<EntityListComponent>;
  let shoppingListServiceSpy: jasmine.SpyObj<ShoppingListService>;

  beforeEach(async () => {
    shoppingListServiceSpy = jasmine.createSpyObj('ShoppingListService', ['getAll']);
    shoppingListServiceSpy.getAll.and.returnValue(of(MOCK_SHOPPING_LIST));

    await TestBed.configureTestingModule({
      declarations: [EntityListComponent],
      providers: [
        { provide: ShoppingListService, useValue: shoppingListServiceSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EntityListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load shopping list on init', fakeAsync(() => {
    component.ngOnInit();
    tick();
    expect(shoppingListServiceSpy.getAll).toHaveBeenCalled();
    expect(component.shoppingList()).toEqual(MOCK_SHOPPING_LIST);
  }));

  // No user interaction or @Input properties to test in this component
});
