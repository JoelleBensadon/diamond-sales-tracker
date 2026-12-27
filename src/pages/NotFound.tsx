import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="text-center py-24 px-6">
      <h1 className="text-7xl font-bold text-blue-500">404</h1>
      <h2 className="text-2xl font-bold my-4">Page Not Found</h2>

      <p className="text-slate-500 dark:text-slate-400 mb-8">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Return Home
      </Link>
    </div>
  );
}