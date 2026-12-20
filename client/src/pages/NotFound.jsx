import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <h1 className="text-6xl font-extrabold text-blue-600">
        404
      </h1>

      <p className="text-slate-500 mt-3">
        Page not found
      </p>

      <Link to="/" className="btn btn-primary mt-5">
        Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;