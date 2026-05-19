const API_KEY = '1cd66749';
const API_URL = 'https://www.omdbapi.com/';
const HOME_SEARCH_TERMS = [
  'love',
  'night',
  'last',
  'life',
  'war',
  'lost',
  'dark',
  'dream',
  'time',
  'world',
  'secret',
  'city',
];
const RECENT_YEARS = ['2026', '2025', '2024', '2023'];

function buildOmdbUrl(params) {
  const urlParams = {
    apikey: API_KEY,
    r: 'json',
    ...params,
  };
  const queryString = Object.entries(urlParams)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&');

  return `${API_URL}?${queryString}`;
}

function getRandomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffleMovies(movies) {
  return [...movies].sort(() => Math.random() - 0.5);
}

function uniqueMovies(movies) {
  const moviesById = new Map();

  movies.forEach((movie) => {
    if (movie.imdbID) {
      moviesById.set(movie.imdbID, movie);
    }
  });

  return [...moviesById.values()];
}

export async function fetchMovies(searchTerm, options = {}) {
  const movies = await fetchMovieSearch(searchTerm, options);
  return enrichMovies(movies);
}

async function fetchMovieDetails(imdbID) {
  const response = await fetch(
    buildOmdbUrl({
      i: imdbID,
      plot: 'short',
    })
  );
  const data = await response.json();

  if (data.Response === 'False') {
    return null;
  }

  return data;
}

async function enrichMovies(movies) {
  const detailedMovies = await Promise.all(
    movies.map(async (movie) => {
      try {
        const details = await fetchMovieDetails(movie.imdbID);
        return details ? { ...movie, ...details } : movie;
      } catch {
        return movie;
      }
    })
  );

  return detailedMovies;
}

export async function fetchRandomRecentMovies() {
  const searches = Array.from({ length: 4 }, () => ({
    term: getRandomItem(HOME_SEARCH_TERMS),
    year: getRandomItem(RECENT_YEARS),
    page: Math.ceil(Math.random() * 3),
  }));

  const results = await Promise.all(
    searches.map(({ term, year, page }) =>
      fetchMovieSearch(term, { year, page, type: 'movie' })
    )
  );

  return enrichMovies(shuffleMovies(uniqueMovies(results.flat())).slice(0, 20));
}

async function fetchMovieSearch(searchTerm, options = {}) {
  const query = searchTerm.trim();

  if (!query) {
    return [];
  }

  const response = await fetch(
    buildOmdbUrl({
      s: query,
      type: options.type ?? 'movie',
      ...(options.year ? { y: options.year } : {}),
      ...(options.page ? { page: String(options.page) } : {}),
    })
  );
  const data = await response.json();

  if (data.Response === 'False') {
    return [];
  }

  return data.Search ?? [];
}
