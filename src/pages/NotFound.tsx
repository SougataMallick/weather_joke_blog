import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center px-4">
      <h1 className="text-8xl font-bold text-red-500 mb-4">
        404
      </h1>

      <h2 className="text-3xl font-semibold text-white mb-2">
        Page Not Found
      </h2>

      <p className="text-gray-400 text-center mb-6">
        The page you are looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;