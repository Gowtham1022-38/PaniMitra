
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Search, Users } from "lucide-react";
import "./FindWorkers.css";

function FindWorkers() {
  const navigate = useNavigate();
  const routerLocation = useLocation();

  const service = routerLocation.state?.service || "";
  const location = routerLocation.state?.location || "";
  const coordinates = routerLocation.state?.coordinates || null;

  return (
    <div className="find-workers-page">
      <header className="find-workers-header">
        <button
          className="back-button"
          onClick={() => navigate("/customer/dashboard")}
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <h2>PaniMitra</h2>
      </header>

      <main className="find-workers-container">
        <div className="find-workers-title">
          <h1>Find Workers</h1>
          <p>మీ పనికి సరైన వ్యక్తిని కనుగొనండి</p>
        </div>

        <div className="worker-search-details">
          <div className="worker-search-item">
            <Search size={20} />
            <div>
              <small>Service</small>
              <strong>{service || "All Services"}</strong>
            </div>
          </div>

          <div className="worker-search-item">
            <MapPin size={20} />
            <div>
              <small>Your Location</small>
              <strong>{location || "Location not selected"}</strong>
            </div>
          </div>
        </div>

        <div className="worker-results-heading">
          <h2>Nearby Workers</h2>
          <span>
            <Users size={18} />
            Workers
          </span>
        </div>

        <div className="worker-empty-state">
          <Users size={48} />

          <h3>Finding workers near you</h3>

          <p>
            {coordinates
              ? "Your location is ready. Nearby worker search will appear here."
              : "Please select your location to find nearby workers."}
          </p>
        </div>
      </main>
    </div>
  );
}

export default FindWorkers;
