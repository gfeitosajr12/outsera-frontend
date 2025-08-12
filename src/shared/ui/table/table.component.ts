import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss'],
})
export class TableComponent {
  @Input() headers: {
    key: string;
    label: string;
    filterType?: 'text' | 'select';
    options?: string[];
  }[] = [];
  @Input() rows = [];
  @Input() filters: Record<string, string> = {};
  @Output() filterChange = new EventEmitter<Record<string, string>>();

  onFilterChange(key: string, e: any): void {
    this.filters[key] = e.target.value;
    this.filterChange.emit(this.filters);
  }
}
