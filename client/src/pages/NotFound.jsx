import React from "react";
import { Link } from "react-router-dom";
import { Home, SearchX } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6">

      <div className="bg-white shadow-lg rounded-xl p-10 text-center max-w-md">

        <SearchX
          size={70}
          className="mx-auto text-green-600"
        />

        <h1 className="text-6xl font-bold text-gray-800 mt-5">
          404
        </h1>

        <h2 className="text-2xl font-semibold text-gray-900 mt-3">
          Page Not Found
        </h2>

        <p className="text-gray-600 mt-4">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>


        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
        >
          <Home size={20} />
          Back Home
        </Link>


      </div>

    </div>
  );
};

export default NotFound;