import { CommonModule } from '@angular/common';
import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { debounceTime, Subject } from 'rxjs';
import { Movie, MoviesService } from '../../shared/api/movies.service';
import { TableComponent } from '../../shared/ui/table/table.component';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, TableComponent],
  templateUrl: './movies.component.html',
  styleUrls: ['./movies.component.scss'],
})
export class MoviesComponent implements OnInit {
  movies: WritableSignal<Movie[]> = signal([]);
  currentPage: WritableSignal<number> = signal(1);
  totalPages: WritableSignal<number[]> = signal([]);
  readonly pageSize: number = 15;
  yearFilter: WritableSignal<string> = signal('');
  winnerFilter: WritableSignal<string> = signal('Yes/No');
  private filterSubject = new Subject<Record<string, string>>();

  constructor(private readonly moviesService: MoviesService) {}

  ngOnInit(): void {
    this.loadMovies(this.currentPage());
  }

  private loadMovies(page: number, filters: Record<string, string> = {}): void {
    const params: Record<string, string | number> = {
      page: page - 1,
      size: this.pageSize,
      ...filters,
    };

    this.moviesService.getMovies(params).subscribe({
      next: (response) => {
        this.movies.set(
          response.content.map((movie) => ({
            ...movie,
            winner: movie.winner ? 'Yes' : 'No',
          }))
        );
        this.totalPages.set(this.generatePageNumbers(response.totalPages));
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  private generatePageNumbers(totalPages: number): number[] {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages().length) {
      this.currentPage.set(page);
      const filters: Record<string, string> = {
        year: this.yearFilter(),
        winner:
          this.winnerFilter() !== 'Yes/No'
            ? this.winnerFilter() === 'Yes'
              ? 'true'
              : 'false'
            : '',
      };
      this.loadMovies(page, filters);
    }
  }

  updateFilters(e: Record<string, string>): void {
    const filters: Record<string, string> = {
      year: e['year'] || this.yearFilter(),
      winner: e['winner'] || this.winnerFilter(),
    };
    this.yearFilter.set(filters['year']);
    this.winnerFilter.set(filters['winner']);
    if (!e['year']) {
      filters['year'] = '';
      this.yearFilter.set('');
    }
    if (!e['winner']) {
      filters['winner'] = 'Yes/No';
      this.winnerFilter.set('Yes/No');
    }
    this.filterSubject.next(filters);
    this.filterSubject.pipe(debounceTime(500)).subscribe((filters) => {
      this.applyFilters(filters);
    });
  }

  applyFilters(filters: Record<string, string>): void {
    const apiFilters: Record<string, string> = {};
    if (filters['year']) {
      apiFilters['year'] = filters['year'];
    }
    if (filters['winner'] && filters['winner'] !== 'Yes/No') {
      apiFilters['winner'] = filters['winner'] === 'Yes' ? 'true' : 'false';
    }
    this.loadMovies(this.currentPage(), apiFilters);
  }
}
