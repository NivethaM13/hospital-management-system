import { useNavigate } from "react-router-dom";

function PageNavigation() {
  const navigate = useNavigate();

  return (
    <div className="mb-3 d-flex gap-2">
      <button
        className="btn btn-secondary"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <button
        className="btn btn-primary"
        onClick={() => navigate("/dashboard")}
      >
        🏠 Home
      </button>
    </div>
  );
}

export default PageNavigation;