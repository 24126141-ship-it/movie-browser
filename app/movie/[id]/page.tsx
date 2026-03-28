import Image from "next/image";
import Link from "next/link";

const API_KEY = "3c31c7d01dfc102aeb5145612b95f3ce";

async function getMovieDetail(id: string) {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=vi`
  );
  if (!res.ok) throw new Error("Không thể tải thông tin phim");
  return res.json();
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const movie = await getMovieDetail(id);
  return {
    title: `${movie.title} | Movie Browser`,
    description: movie.overview,
  };
}

export default async function MovieDetail({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const movie = await getMovieDetail(id);
  const backdropUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;
  const posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <main className="min-h-screen bg-gray-900 text-white relative">
      <div className="absolute inset-0 opacity-20">
        <Image src={backdropUrl} alt="Backdrop" fill className="object-cover" />
      </div>
      <div className="relative z-10 container mx-auto p-8 flex flex-col md:flex-row gap-8 items-center md:items-start pt-20">
        <Image
          src={posterUrl}
          alt={movie.title}
          width={300} height={450}
          className="rounded-xl shadow-2xl flex-shrink-0"
        />
        <div className="max-w-2xl">
          <Link href="/" className="inline-block mb-6 text-yellow-400 hover:text-yellow-300 underline">
            ← Quay lại danh sách
          </Link>
          <h1 className="text-5xl font-bold mb-4">{movie.title}</h1>
          <p className="text-gray-300 italic mb-4">{movie.tagline}</p>
          <div className="flex flex-wrap gap-4 mb-6 text-sm">
            <span className="bg-yellow-500 text-black px-3 py-1 rounded font-bold">
              ⭐ {movie.vote_average.toFixed(1)}
            </span>
            <span className="bg-gray-700 px-3 py-1 rounded">📅 {movie.release_date}</span>
            <span className="bg-gray-700 px-3 py-1 rounded">⏱ {movie.runtime} phút</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-6">
            {movie.genres?.map((genre: any) => (
              <span key={genre.id} className="bg-indigo-900 text-indigo-300 text-xs px-3 py-1 rounded-full">
                {genre.name}
              </span>
            ))}
          </div>
          <h2 className="text-2xl font-semibold mb-2">Nội dung:</h2>
          <p className="text-gray-200 leading-relaxed text-lg">
            {movie.overview || "Chưa có thông tin nội dung tiếng Việt."}
          </p>
        </div>
      </div>
    </main>
  );
}