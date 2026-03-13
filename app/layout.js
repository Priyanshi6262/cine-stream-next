import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "CineStream",
  description: "Movie streaming discovery platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}