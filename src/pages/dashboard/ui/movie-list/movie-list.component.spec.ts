import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { MoviesService } from '../../../../shared/api/movies.service';
import { MovieListComponent } from './movie-list.component';

describe('MovieListComponent', () => {
  let component: MovieListComponent;
  let fixture: ComponentFixture<MovieListComponent>;
  let moviesServiceMock: Partial<MoviesService>;

  beforeEach(async () => {
    moviesServiceMock = {
      getMoviesByYear: (year: string) =>
        of([
          {
            id: 1,
            title: 'Movie 1',
            year: 2020,
            winner: 'Yes',
            studios: ['Studio 1'],
            producers: ['Producer 1'],
          },
          {
            id: 2,
            title: 'Movie 2',
            year: 2020,
            winner: 'No',
            studios: ['Studio 2'],
            producers: ['Producer 2'],
          },
        ]),
    };

    await TestBed.configureTestingModule({
      imports: [MovieListComponent],
      providers: [{ provide: MoviesService, useValue: moviesServiceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(MovieListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch movies by year', () => {
    const fetchMoviesSpy = jest.spyOn(moviesServiceMock, 'getMoviesByYear');
    component.fetchMoviesByYear('2020');
    fixture.detectChanges();
    expect(fetchMoviesSpy).toHaveBeenCalledWith('2020');
    expect(component.movies.length).toBe(2);
  });

  it('should validate year input', () => {
    component.fetchMoviesByYear('invalid-year');
    expect(component.validYear).toBe(false);

    component.fetchMoviesByYear('2020');
    expect(component.validYear).toBe(true);
  });
});
