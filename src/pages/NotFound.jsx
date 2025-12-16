import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 text-center px-6">
      <img
        src="/logo.png"
        alt="CCC Olutunu Cathedral"
        className="w-24 h-24 mb-4 opacity-90"
      />

      <h1 className="text-4xl md:text-6xl font-extrabold text-blue-700 mb-4 drop-shadow">
        404
      </h1>

      <p className="text-lg md:text-xl text-gray-700 max-w-md mb-6">
        The page you're looking for doesn't exist or has been moved.
      </p>

      <Link
        to="/"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg text-lg font-semibold shadow-md hover:bg-blue-700 transition"
      >
        Go Back Home
      </Link>

      <p className="mt-6 text-gray-600 font-semibold">
        CCC OLUTUNU CATHEDRAL · Celestial Church of Christ
      </p>
    </div>
  );
}
