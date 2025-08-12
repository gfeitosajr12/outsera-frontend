import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export const API_BASE_URL = 'https://challenge.outsera.tech/api/movies';

export interface Movie {
  id: number;
  year: number;
  title: string;
  studios: string[];
  producers: string[];
  winner: string;
}

export interface GetMoviesResponse {
  content: Movie[];
  totalPages: number;
}

/**
 * Service to interact with the Movies API.
 */
@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  /**
   * @param http The HttpClient instance for making HTTP requests.
   */
  constructor(private readonly http: HttpClient) {}

  /**
   * Fetches a paginated list of movies.
   * @param params Query parameters for pagination and filtering.
   * @returns An observable containing the movies and total pages.
   */
  getMovies(
    params: Record<string, string | number>
  ): Observable<GetMoviesResponse> {
    return this.http.get<GetMoviesResponse>(API_BASE_URL, { params });
  }

  /**
   * Fetches years with multiple winners.
   * @returns An observable containing an array of years and their winner counts.
   */
  getYearsWithMultipleWinners(): Observable<
    { year: number; winCount: number }[]
  > {
    return this.http
      .get<{ years: { year: number; winnerCount: number }[] }>(
        `${API_BASE_URL}/yearsWithMultipleWinners`
      )
      .pipe(
        map((response) =>
          response.years.map(({ year, winnerCount }) => ({
            year,
            winCount: winnerCount,
          }))
        )
      );
  }

  /**
   * Fetches studios with their win counts.
   * @returns An observable containing an array of studios and their win counts.
   */
  getStudiosWithWinCount(): Observable<{ name: string; winCount: number }[]> {
    return this.http
      .get<{ studios: { name: string; winCount: number }[] }>(
        `${API_BASE_URL}/studiosWithWinCount`
      )
      .pipe(map((response) => response.studios));
  }

  /**
   * Fetches the maximum and minimum win intervals for producers.
   * @returns An observable containing the max and min win intervals for producers.
   */
  getMaxMinWinIntervalForProducers(): Observable<{
    min: {
      producer: string;
      interval: number;
      previousWin: number;
      followingWin: number;
    }[];
    max: {
      producer: string;
      interval: number;
      previousWin: number;
      followingWin: number;
    }[];
  }> {
    return this.http.get<{
      min: {
        producer: string;
        interval: number;
        previousWin: number;
        followingWin: number;
      }[];
      max: {
        producer: string;
        interval: number;
        previousWin: number;
        followingWin: number;
      }[];
    }>(`${API_BASE_URL}/maxMinWinIntervalForProducers`);
  }

  /**
   * Fetches movies by a specific year.
   * @param year The year to filter movies by.
   * @returns An observable containing an array of movies from the specified year.
   */
  getMoviesByYear(year: string): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${API_BASE_URL}/winnersByYear`, {
      params: { year },
    });
  }
}
