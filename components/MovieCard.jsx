import Link from "next/link";
import FavoriteButton from "./FavoriteButton";

export default function MovieCard({ movie }) {

  const image = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (
    <div className="border rounded-lg p-2 shadow">
      <Link href={`/movie/${movie.id}`}>
        <img src={image} alt={movie.title} />
        <h2 className="font-semibold mt-2">{movie.title}</h2>
      </Link>

      <FavoriteButton movie={movie} />
    </div>
  );
}