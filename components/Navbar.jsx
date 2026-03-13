import Link from "next/link";
import SearchBar from "./SearchBar";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-black text-white">
      <Link href="/" className="text-xl font-bold">
        CineStream
      </Link>

      <SearchBar />
    </nav>
  );
}