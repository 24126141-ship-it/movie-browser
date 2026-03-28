"use client"; // ← BẮT BUỘC phải có! error.tsx luôn là Client Component

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error); // Log lỗi ra console
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white text-center p-4">
      <div className="text-6xl mb-4">🎬</div>
      <h2 className="text-3xl font-bold text-red-500 mb-4">Đã có lỗi xảy ra!</h2>
      <p className="text-gray-400 mb-6">{error.message}</p>
      <button
        onClick={() => reset()}
        className="bg-yellow-500 text-black px-6 py-2 rounded-lg hover:bg-yellow-600 font-bold transition-colors"
      >
        Thử lại
      </button>
    </div>
  );
}