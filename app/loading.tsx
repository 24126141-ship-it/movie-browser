export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white gap-4">
      <div className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-yellow-400 font-semibold">Đang tải phim...</p>
    </div>
  );
}