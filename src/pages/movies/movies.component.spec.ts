import { HttpClientModule } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { jest } from '@jest/globals';
import { of } from 'rxjs';
import { MoviesService } from '../../shared/api/movies.service';
import { MoviesComponent } from './movies.component';

describe('MoviesComponent', () => {
  let component: MoviesComponent;
  let fixture: ComponentFixture<MoviesComponent>;
  let moviesServiceMock: Partial<MoviesService>;

  beforeEach(async () => {
    moviesServiceMock = {
      getMovies: () =>
        of({
          content: [
            {
              id: 1,
              title: 'Movie 1',
              year: 2020,
              studios: ['Studio 1'],
              producers: ['Producer 1'],
              winner: 'yes',
            },
          ],
          totalPages: 1,
        }),
    };

    await TestBed.configureTestingModule({
      imports: [HttpClientModule, MoviesComponent],
      providers: [
        provideRouter([]),
        { provide: MoviesService, useValue: moviesServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MoviesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch movies on init', () => {
    const getMoviesSpy = jest.spyOn(moviesServiceMock, 'getMovies');
    component.ngOnInit();
    fixture.detectChanges();
    expect(getMoviesSpy).toHaveBeenCalled();
    expect(component.movies().length).toBeGreaterThan(0);
  });

  it('should render movie list', () => {
    component.movies.set([
      {
        id: 1,
        title: 'Movie 1',
        year: 2020,
        studios: ['Studio 1'],
        producers: ['Producer 1'],
        winner: 'yes',
      },
    ]);
    fixture.detectChanges();
    const tableElement = fixture.nativeElement.querySelector('app-table');
    expect(tableElement).toBeTruthy();
  });
});
