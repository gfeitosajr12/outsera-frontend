import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { TableComponent } from './table.component';

describe('TableComponent', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render headers', () => {
    component.headers = [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Name' },
    ];
    fixture.detectChanges();

    const headerElements = fixture.debugElement.queryAll(By.css('thead th'));
    expect(headerElements.length).toBe(2);
    expect(headerElements[0].nativeElement.textContent.trim()).toBe('ID');
    expect(headerElements[1].nativeElement.textContent.trim()).toBe('Name');
  });

  it('should render rows', () => {
    component.headers = [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Name' },
    ];
    component.rows = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Joao' },
    ];
    fixture.detectChanges();

    const rowElements = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(rowElements.length).toBe(2);
    expect(rowElements[0].nativeElement.textContent).toContain('John');
    expect(rowElements[1].nativeElement.textContent).toContain('Joao');
  });

  it('should emit filterChange event on filter input', () => {
    component.headers = [{ key: 'name', label: 'Name', filterType: 'text' }];
    component.filters = {};
    fixture.detectChanges();

    const inputElement = fixture.debugElement.query(By.css('thead input'));
    inputElement.nativeElement.value = 'John';
    inputElement.triggerEventHandler('input', {
      target: inputElement.nativeElement,
    });

    fixture.detectChanges();
    expect(component.filters['name']).toBe('John');
  });
});
