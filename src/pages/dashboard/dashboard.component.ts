import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { map } from 'rxjs/operators';
import { MoviesService } from '../../shared/api/movies.service';
import { TableComponent } from '../../shared/ui/table/table.component';
import { MovieListComponent } from './ui/movie-list/movie-list.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, TableComponent, MovieListComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  yearsWithMultipleWinners: { year: number; winCount: number }[] = [];
  topStudiosWithWinners: { name: string; winCount: number }[] = [];
  producersWithLongestInterval: {
    producer: string;
    interval: number;
    previousWin: number;
    followingWin: number;
  }[] = [];
  producersWithShortestInterval: {
    producer: string;
    interval: number;
    previousWin: number;
    followingWin: number;
  }[] = [];
  filteredMovies: { id: number; year: number; title: string }[] = [];
  searchYear = '';

  constructor(private readonly moviesService: MoviesService) {}

  ngOnInit(): void {
    this.loadYearsWithMultipleWinners();
    this.loadTopStudiosWithWinners();
    this.loadProducersWinIntervals();
  }

  private loadYearsWithMultipleWinners(): void {
    this.moviesService.getYearsWithMultipleWinners().subscribe({
      next: (data) => (this.yearsWithMultipleWinners = data),
      error: (err) =>
        console.error('Error fetching years with multiple winners:', err),
    });
  }

  private loadTopStudiosWithWinners(): void {
    this.moviesService
      .getStudiosWithWinCount()
      .pipe(
        map((studios) =>
          studios.sort((a, b) => b.winCount - a.winCount).slice(0, 3)
        )
      )
      .subscribe({
        next: (data) => (this.topStudiosWithWinners = data),
        error: (err) =>
          console.error('Error fetching studios with win count:', err),
      });
  }

  private loadProducersWinIntervals(): void {
    this.moviesService.getMaxMinWinIntervalForProducers().subscribe({
      next: (data) => {
        this.producersWithLongestInterval = data.max.map((item) =>
          this.mapWinInterval(item)
        );
        this.producersWithShortestInterval = data.min.map((item) =>
          this.mapWinInterval(item)
        );
      },
      error: (err) =>
        console.error('Error fetching producers with win intervals:', err),
    });
  }

  private mapWinInterval(interval: {
    producer: string;
    interval: number;
    previousWin: number;
    followingWin: number;
  }): {
    producer: string;
    interval: number;
    previousWin: number;
    followingWin: number;
  } {
    return {
      producer: interval.producer,
      interval: interval.interval,
      previousWin: interval.previousWin,
      followingWin: interval.followingWin,
    };
  }
}
