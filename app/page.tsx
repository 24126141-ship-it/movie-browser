import Image from "next/image";
import Link from "next/link";

async function getTrendingMovies() {
  const res = await fetch(
    `https://api.themoviedb.org/3/trending/movie/day?api_key=${process.env.TMDB_API_KEY}&language=vi`
  );
  if (!res.ok) throw new Error("Failed to fetch movies");
  return res.json();
}

export default async function Home() {
  const data = await getTrendingMovies();
  const movies = data.results;

  return (
    <main className="min-h-screen p-8 bg-gray-900 text-white">
      <h1 className="text-4xl font-bold mb-8 text-center text-yellow-400">
        🎬 Phim Thịnh Hành
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie: any) => (
          <Link href={`/movie/${movie.id}`} key={movie.id}>
            <div className="bg-gray-800 rounded-lg overflow-hidden hover:scale-105 transition-transform cursor-pointer shadow-lg">
              <Image
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title || movie.name}
                width={500}
                height={750}
                className="w-full h-auto object-cover"
                priority={false}
              />
              <div className="p-4">
                <h2 className="font-semibold text-lg truncate">
                  {movie.title || movie.name}
                </h2>
                <p className="text-gray-400 text-sm">
                  ⭐ {movie.vote_average?.toFixed(1)} / 10
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
