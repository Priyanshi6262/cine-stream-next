import { getMovieDetails } from "@/lib/tmdb";

export default async function MovieDetails({ params }) {
  const { id } = await params;   // ✅ unwrap params first

  const movie = await getMovieDetails(id);

  if (!movie) {
    return <h1 className="text-center text-xl mt-10">Movie not found</h1>;
  }

  const image = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (
    <div className="max-w-3xl mx-auto p-6">
      <img
        src={image}
        alt={movie.title}
        className="rounded-lg shadow-lg"
      />

      <h1 className="text-3xl font-bold mt-4">
        {movie.title}
      </h1>

      <p className="mt-4 text-gray-700">
        {movie.overview}
      </p>

      <p className="mt-2 font-semibold">
        ⭐ Rating: {movie.vote_average}
      </p>
    </div>
  );
}