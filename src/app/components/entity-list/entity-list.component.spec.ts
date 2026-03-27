import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MainNavigationComponent } from './main-navigation.component';
import { EntityService } from 'services/entity.service';
import { of } from 'rxjs';

const MOCK_DATA = [
  { id: 1, name: 'Entity One' },
  { id: 2, name: 'Entity Two' }
];

describe('MainNavigationComponent', () => {
  let component: MainNavigationComponent;
  let fixture: ComponentFixture<MainNavigationComponent>;
  let entityServiceSpy: jasmine.SpyObj<EntityService>;

  beforeEach(async () => {
    entityServiceSpy = jasmine.createSpyObj('EntityService', ['getAll']);
    entityServiceSpy.getAll.and.returnValue(of(MOCK_DATA));

    await TestBed.configureTestingModule({
      declarations: [MainNavigationComponent],
      providers: [
        { provide: EntityService, useValue: entityServiceSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MainNavigationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load data on init', fakeAsync(() => {
    component.ngOnInit();
    tick();
    expect(entityServiceSpy.getAll).toHaveBeenCalled();
    expect(component.entities()).toEqual(MOCK_DATA);
  }));

  // Event test placeholder (no specific event interaction in the provided component)
  it('should handle user interactions correctly', () => {
    // Example: expect(component.someEvent.emit).toHaveBeenCalled();
  });

  // Input test placeholder (no @Input properties in the provided component)
  it('should set @Input properties correctly', () => {
    // Example: component.someInput = 'test';
    // fixture.detectChanges();
    // expect(component.someInput).toBe('test');
  });
});
