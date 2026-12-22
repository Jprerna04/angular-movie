import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MovieService, Movie } from '../movie.service';

@Component({
  selector: 'app-movie',
  imports: [CommonModule],
  templateUrl: './movie.component.html',
  styleUrl: './movie.component.css'
})
export class MovieComponent implements OnInit {
  movie: Movie | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      const id = Number(params['id']);
      this.movie = this.movieService.getById(id);
      if (!this.movie) {
        this.router.navigate(['/home']);
      }
    });
  }

  goBack() {
    this.router.navigate(['/home']);
  }

  getRatingColor(rating: number): string {
    if (rating >= 8.5) return '#27ae60';
    if (rating >= 7) return '#e2aa02';
    return '#d32f2f';
  }

  getStars(rating: number): string {
    return '★'.repeat(Math.round(rating / 2)) + '☆'.repeat(5 - Math.round(rating / 2));
  }
}
