import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Movie, MoviesService } from '../../../../shared/api/movies.service';
import { TableComponent } from '../../../../shared/ui/table/table.component';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, TableComponent, FormsModule],
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.scss'],
})
export class MovieListComponent {
  searchYear: string = '';
  movies: Movie[] = [];
  validYear: boolean = true;

  constructor(private readonly moviesService: MoviesService) {}

  fetchMoviesByYear(year: string): void {
    if (!year) return;
    this.validYear = this.isValidYear(year);
    if (!this.validYear) return;
    this.moviesService.getMoviesByYear(year).subscribe({
      next: (data) => {
        this.movies = data;
      },
      error: (err) => {
        console.error('Error fetching movies by year:', err);
      },
    });
  }

  private isValidYear(year: string): boolean {
    const currentYear = new Date().getFullYear();
    const parsedYear = parseInt(year, 10);
    return !isNaN(parsedYear) && parsedYear > 1900 && parsedYear <= currentYear;
  }
}
