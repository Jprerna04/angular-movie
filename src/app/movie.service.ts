import { Injectable } from '@angular/core';

export interface Movie {
  id: number;
  title: string;
  year: number;
  genre: string;
  rating: number;
  votes: string;
  description: string;
  poster: string;
  director: string;
  cast: string;
}

@Injectable({ providedIn: 'root' })
export class MovieService {
  private movies: Movie[] = [
    {
      id: 1,
      title: 'Inception',
      year: 2010,
      genre: 'Sci-Fi / Thriller',
      rating: 8.8,
      votes: '2.4M',
      description:
        'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
      poster: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
      director: 'Christopher Nolan',
      cast: 'Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page',
    },
    {
      id: 2,
      title: 'The Dark Knight',
      year: 2008,
      genre: 'Action / Crime',
      rating: 9.0,
      votes: '2.8M',
      description:
        'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
      poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
      director: 'Christopher Nolan',
      cast: 'Christian Bale, Heath Ledger, Aaron Eckhart',
    },
    {
      id: 3,
      title: 'Interstellar',
      year: 2014,
      genre: 'Sci-Fi / Drama',
      rating: 8.6,
      votes: '1.9M',
      description:
        "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
      director: 'Christopher Nolan',
      cast: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain',
    },
    {
      id: 4,
      title: 'Parasite',
      year: 2019,
      genre: 'Thriller / Drama',
      rating: 8.5,
      votes: '800K',
      description:
        'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
      poster: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
      director: 'Bong Joon-ho',
      cast: 'Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong',
    },
    {
      id: 5,
      title: 'The Godfather',
      year: 1972,
      genre: 'Crime / Drama',
      rating: 9.2,
      votes: '2.0M',
      description:
        'The aging patriarch of an organized crime dynasty in postwar New York City transfers control of his clandestine empire to his reluctant youngest son.',
      poster: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLe1rDPhlBZy.jpg',
      director: 'Francis Ford Coppola',
      cast: 'Marlon Brando, Al Pacino, James Caan',
    },
    {
      id: 6,
      title: 'Pulp Fiction',
      year: 1994,
      genre: 'Crime / Drama',
      rating: 8.9,
      votes: '2.1M',
      description:
        'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
      poster: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
      director: 'Quentin Tarantino',
      cast: 'John Travolta, Uma Thurman, Samuel L. Jackson',
    },
    {
      id: 7,
      title: 'The Matrix',
      year: 1999,
      genre: 'Sci-Fi / Action',
      rating: 8.7,
      votes: '1.9M',
      description:
        'When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth — the life he knows is the elaborate deception of an evil cyber-intelligence.',
      poster: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
      director: 'The Wachowskis',
      cast: 'Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss',
    },
    {
      id: 8,
      title: 'Forrest Gump',
      year: 1994,
      genre: 'Drama / Romance',
      rating: 8.8,
      votes: '2.0M',
      description:
        'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold through the perspective of an Alabama man with an extraordinary life.',
      poster: 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg',
      director: 'Robert Zemeckis',
      cast: 'Tom Hanks, Robin Wright, Gary Sinise',
    },
    {
      id: 9,
      title: 'Goodfellas',
      year: 1990,
      genre: 'Crime / Drama',
      rating: 8.7,
      votes: '1.1M',
      description:
        'The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners Jimmy Conway and Tommy DeVito.',
      poster: 'https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg',
      director: 'Martin Scorsese',
      cast: 'Ray Liotta, Robert De Niro, Joe Pesci',
    },
    {
      id: 10,
      title: 'Oppenheimer',
      year: 2023,
      genre: 'Biography / Drama',
      rating: 8.3,
      votes: '700K',
      description:
        'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.',
      poster: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
      director: 'Christopher Nolan',
      cast: 'Cillian Murphy, Emily Blunt, Matt Damon',
    },
    {
      id: 11,
      title: 'Dune',
      year: 2021,
      genre: 'Sci-Fi / Adventure',
      rating: 8.0,
      votes: '750K',
      description:
        'A noble family becomes embroiled in a war for control over the galaxy\'s most valuable asset while its scion becomes entangled in a desert world\'s native revolutionary movement.',
      poster: 'https://image.tmdb.org/t/p/w500/d5NXSklpcvweasUIFfQ0CQ6Hgos.jpg',
      director: 'Denis Villeneuve',
      cast: 'Timothée Chalamet, Zendaya, Rebecca Ferguson',
    },
    {
      id: 12,
      title: 'Whiplash',
      year: 2014,
      genre: 'Drama / Music',
      rating: 8.5,
      votes: '800K',
      description:
        'A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student\'s potential.',
      poster: 'https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg',
      director: 'Damien Chazelle',
      cast: 'Miles Teller, J.K. Simmons, Melissa Benoist',
    },
  ];

  getAll(): Movie[] {
    return this.movies;
  }

  getById(id: number): Movie | undefined {
    return this.movies.find((m) => m.id === id);
  }
}
