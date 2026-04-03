import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4">
      <h2 className="text-2xl font-bold mb-4">Page Not Found</h2>
      <p className="text-gray-400 mb-8">Could not find requested resource</p>
      <Link
        href="/"
        className="px-4 py-2 bg-cyan-500 text-black rounded hover:bg-cyan-400 transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
