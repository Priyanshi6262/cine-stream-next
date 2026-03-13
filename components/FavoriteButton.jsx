"use client";

import { useState } from "react";

export default function FavoriteButton({ movie }) {
  const [fav, setFav] = useState(false);

  return (
    <button
      onClick={() => setFav(!fav)}
      className="mt-2 px-2 py-1 bg-red-500 text-white rounded"
    >
      {fav ? "Remove Favorite" : "Add Favorite"}
    </button>
  );
}