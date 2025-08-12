import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { API_BASE_URL, Movie, MoviesService } from './movies.service';

const mockMovies: Movie[] = [
  {
    id: 1,
    year: 2020,
    title: 'Movie 1',
    studios: ['Studio 1'],
    producers: ['Producer 1'],
    winner: 'Yes',
  },
  {
    id: 2,
    year: 2021,
    title: 'Movie 2',
    studios: ['Studio 2'],
    producers: ['Producer 2'],
    winner: 'No',
  },
];

describe('MoviesService', () => {
  let service: MoviesService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [MoviesService],
    });
    service = TestBed.inject(MoviesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch movies', () => {
    const params = { page: 1, size: 10 };
    service.getMovies(params).subscribe((response) => {
      expect(response.content).toEqual(mockMovies);
      expect(response.totalPages).toBe(1);
    });
    const req = httpMock.expectOne(`${API_BASE_URL}?page=1&size=10`);
    expect(req.request.method).toBe('GET');
    req.flush({ content: mockMovies, totalPages: 1 });
  });

  it('should fetch years with multiple winners', () => {
    const mockYears = [
      { year: 2020, winCount: 3 },
      { year: 2021, winCount: 2 },
    ];
    service.getYearsWithMultipleWinners().subscribe((years) => {
      expect(years).toEqual(mockYears);
    });
    const req = httpMock.expectOne(`${API_BASE_URL}/yearsWithMultipleWinners`);
    expect(req.request.method).toBe('GET');
    req.flush({
      years: [
        { year: 2020, winnerCount: 3 },
        { year: 2021, winnerCount: 2 },
      ],
    });
  });

  it('should fetch studios with win count', () => {
    const mockStudios = [
      { name: 'Studio A', winCount: 5 },
      { name: 'Studio B', winCount: 3 },
    ];
    service.getStudiosWithWinCount().subscribe((studios) => {
      expect(studios).toEqual(mockStudios);
    });
    const req = httpMock.expectOne(`${API_BASE_URL}/studiosWithWinCount`);
    expect(req.request.method).toBe('GET');
    req.flush({
      studios: [
        { name: 'Studio A', winCount: 5 },
        { name: 'Studio B', winCount: 3 },
      ],
    });
  });

  it('should fetch max and min win intervals for producers', () => {
    const mockIntervals = {
      max: [
        {
          producer: 'Producer A',
          interval: 5,
          previousWin: 2015,
          followingWin: 2020,
        },
      ],
      min: [
        {
          producer: 'Producer B',
          interval: 1,
          previousWin: 2020,
          followingWin: 2021,
        },
      ],
    };
    service.getMaxMinWinIntervalForProducers().subscribe((intervals) => {
      expect(intervals).toEqual(mockIntervals);
    });
    const req = httpMock.expectOne(
      `${API_BASE_URL}/maxMinWinIntervalForProducers`
    );
    expect(req.request.method).toBe('GET');
    req.flush(mockIntervals);
  });

  it('should fetch movies by year', () => {
    service.getMoviesByYear('2020').subscribe((movies) => {
      expect(movies).toEqual(mockMovies);
    });

    const req = httpMock.expectOne(`${API_BASE_URL}/winnersByYear?year=2020`);
    expect(req.request.method).toBe('GET');
    req.flush(mockMovies);
  });
});
