"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4">
          <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
          <p className="text-gray-400 mb-8">{error.message}</p>
          <button
            onClick={() => reset()}
            className="px-4 py-2 bg-cyan-500 text-black rounded hover:bg-cyan-400 transition-colors"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
