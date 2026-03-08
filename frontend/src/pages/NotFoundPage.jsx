import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <h1 className="text-6xl font-bold text-gray-700">404</h1>
      <p className="text-lg text-gray-700 mt-4 text-center">Oops! The page you're looking for does not exist.</p>
      <Link to="/">
        <button className="mt-6 px-6 py-3 text-gray-700 border-2 border-gray-700 rounded-xl transition cursor-pointer">
          Go Back Home
        </button>
      </Link>
    </div>
  );
}
