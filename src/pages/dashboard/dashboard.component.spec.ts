import { HttpClientModule } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { MoviesService } from '../../shared/api/movies.service';
import { TableComponent } from '../../shared/ui/table/table.component';
import { DashboardComponent } from './dashboard.component';
import { MovieListComponent } from './ui/movie-list/movie-list.component';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientModule,
        DashboardComponent,
        MovieListComponent,
        TableComponent,
      ],
      providers: [
        provideRouter([]),
        {
          provide: MoviesService,
          useValue: {
            getYearsWithMultipleWinners: () =>
              of([
                { year: 2020, winCount: 3 },
                { year: 2021, winCount: 2 },
              ]),
            getStudiosWithWinCount: () =>
              of([
                { name: 'Studio A', winCount: 5 },
                { name: 'Studio B', winCount: 3 },
                { name: 'Studio C', winCount: 2 },
              ]),
            getMaxMinWinIntervalForProducers: () =>
              of({
                max: [
                  {
                    producer: 'Producer A',
                    interval: 5,
                    previousWin: 2015,
                    followingWin: 2020,
                  },
                  {
                    producer: 'Producer B',
                    interval: 3,
                    previousWin: 2018,
                    followingWin: 2021,
                  },
                ],
                min: [
                  {
                    producer: 'Producer C',
                    interval: 1,
                    previousWin: 2020,
                    followingWin: 2021,
                  },
                ],
              }),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    component.yearsWithMultipleWinners = [{ year: 2020, winCount: 3 }];
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should have yearsWithMultipleWinners data', () => {
    expect(component.yearsWithMultipleWinners).toBeDefined();
    expect(component.yearsWithMultipleWinners.length).toBeGreaterThan(0);
  });

  it('should have topStudiosWithWinners data', () => {
    expect(component.topStudiosWithWinners).toBeDefined();
    expect(component.topStudiosWithWinners.length).toBeGreaterThan(0);
  });

  it('should have producersWithLongestInterval data', () => {
    expect(component.producersWithLongestInterval).toBeDefined();
    expect(component.producersWithLongestInterval.length).toBeGreaterThan(0);
  });

  it('should have producersWithShortestInterval data', () => {
    expect(component.producersWithShortestInterval).toBeDefined();
    expect(component.producersWithShortestInterval.length).toBeGreaterThan(0);
  });

  it('should render movie list component', () => {
    const movieListElement =
      fixture.nativeElement.querySelector('app-movie-list');
    expect(movieListElement).toBeTruthy();
  });

  it('should render table components', () => {
    const tableElements = fixture.nativeElement.querySelectorAll('app-table');
    expect(tableElements.length).toBeGreaterThan(0);
  });

  it('should handle data updates correctly', () => {
    const newData = [{ year: 2020, winCount: 3 }];
    component.yearsWithMultipleWinners = newData;
    fixture.detectChanges();
    expect(component.yearsWithMultipleWinners).toEqual(newData);
  });
});
