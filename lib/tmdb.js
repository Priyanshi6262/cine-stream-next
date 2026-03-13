const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export async function getPopularMovies() {
  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    console.error("TMDB ERROR:", res.status);
    return null;
  }

  return res.json();
}

export async function getMovieDetails(id) {
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    console.error("TMDB ERROR:", res.status);
    return null;
  }

  return res.json();
}