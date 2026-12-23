import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovieService, Movie } from '../movie.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  movies: Movie[] = [];
  filtered: Movie[] = [];
  genres: string[] = [];
  searchQuery = '';
  activeGenre = '';

  constructor(private movieService: MovieService, private router: Router) {}

  ngOnInit() {
    this.movies = this.movieService.getAll();
    this.filtered = [...this.movies];
    // Build a deduplicated list of primary genres
    const seen = new Set<string>();
    this.movies.forEach(m => {
      const primary = m.genre.split('/')[0].trim();
      if (!seen.has(primary)) {
        seen.add(primary);
        this.genres.push(primary);
      }
    });
  }

  openMovie(movie: Movie) {
    this.router.navigate(['/movie'], { queryParams: { id: movie.id } });
  }

  logout() {
    this.router.navigate(['/login']);
  }

  onSearch() {
    this.applyFilters();
  }

  filterGenre(genre: string) {
    this.activeGenre = genre;
    this.applyFilters();
  }

  private applyFilters() {
    const q = this.searchQuery.toLowerCase().trim();
    this.filtered = this.movies.filter(m => {
      const matchesSearch = !q ||
        m.title.toLowerCase().includes(q) ||
        m.genre.toLowerCase().includes(q) ||
        m.director.toLowerCase().includes(q);
      const matchesGenre = !this.activeGenre ||
        m.genre.split('/')[0].trim() === this.activeGenre;
      return matchesSearch && matchesGenre;
    });
  }

  getRatingColor(rating: number): string {
    if (rating >= 8.5) return '#27ae60';
    if (rating >= 7) return '#e2aa02';
    return '#d32f2f';
  }
}
