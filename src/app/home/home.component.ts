import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MovieService, Movie } from '../movie.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  movies: Movie[] = [];

  constructor(private movieService: MovieService, private router: Router) {}

  ngOnInit() {
    this.movies = this.movieService.getAll();
  }

  openMovie(movie: Movie) {
    this.router.navigate(['/movie'], { queryParams: { id: movie.id } });
  }

  logout() {
    this.router.navigate(['/login']);
  }

  getRatingColor(rating: number): string {
    if (rating >= 8.5) return '#27ae60';
    if (rating >= 7) return '#e2aa02';
    return '#d32f2f';
  }
}
