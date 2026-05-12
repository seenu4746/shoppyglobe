import { Link, useRouteError } from "react-router-dom";

function NotFound() {
  const error = useRouteError();

  return (
    <div className="not-found">
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>Status: {error?.status || "Unknown"}</p>

      <p>
        {error?.statusText || "The page does not exist"}
      </p>

      <Link to="/">
        <button>Go Home</button>
      </Link>
    </div>
  );
}

export default NotFound;