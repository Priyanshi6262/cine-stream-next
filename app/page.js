import { getPopularMovies } from "@/lib/tmdb";
import MovieList from "@/components/MovieList";

export default async function HomePage() {
  const data = await getPopularMovies();
  const movies = data.results;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Popular Movies</h1>
      <MovieList movies={movies} />
    </div>
  );
}