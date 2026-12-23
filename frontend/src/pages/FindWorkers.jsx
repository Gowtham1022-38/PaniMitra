
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Search,
  Users,
  Star,
  BriefcaseBusiness,
  IndianRupee,
  RefreshCw,
} from "lucide-react";
import "./FindWorkers.css";

const API_URL = "http://localhost:5000/api";

function FindWorkers() {
  const navigate = useNavigate();
  const routerLocation = useLocation();

  const service = routerLocation.state?.service || "";
  const location = routerLocation.state?.location || "";
  const coordinates = routerLocation.state?.coordinates || null;

  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [radius, setRadius] = useState(25);

  const fetchWorkers = async () => {
    if (!coordinates) {
      setError("Please select your current location from the dashboard.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
        radius: String(radius),
      });

      if (service) {
        params.append("service", service);
      }

      const response = await fetch(
        `${API_URL}/workers/nearby?${params.toString()}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch workers.");
      }

      setWorkers(data.workers || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkers();
  }, [coordinates?.latitude, coordinates?.longitude, service, radius]);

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
              <small>Selected Service</small>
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

        <div className="worker-filter">
          <label htmlFor="radius">Search radius</label>
          <select
            id="radius"
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
          >
            <option value={5}>5 KM</option>
            <option value={10}>10 KM</option>
            <option value={25}>25 KM</option>
            <option value={50}>50 KM</option>
            <option value={100}>100 KM</option>
          </select>

          <button
            className="refresh-workers-button"
            onClick={fetchWorkers}
            disabled={loading}
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        <div className="worker-results-heading">
          <h2>Nearby Workers</h2>
          <span>
            <Users size={18} />
            {workers.length} Found
          </span>
        </div>

        {loading && (
          <div className="worker-message">
            Finding workers near you...
          </div>
        )}

        {!loading && error && (
          <div className="worker-error">
            {error}
          </div>
        )}

        {!loading && !error && workers.length === 0 && (
          <div className="worker-empty-state">
            <Users size={48} />
            <h3>No workers found</h3>
            <p>
              No available workers found in this search radius.
              Try increasing the radius or selecting another service.
            </p>
          </div>
        )}

        {!loading && workers.length > 0 && (
          <div className="worker-cards">
            {workers.map((worker) => (
              <article
                className="worker-card"
                key={worker.worker_profile_id}
              >
                <div className="worker-card-top">
                  {worker.profile_image ? (
                    <img
                      className="worker-avatar"
                      src={worker.profile_image}
                      alt={worker.full_name}
                    />
                  ) : (
                    <div className="worker-avatar-placeholder">
                      {worker.full_name?.charAt(0).toUpperCase()}
                    </div>
                  )}

                  <div className="worker-main-info">
                    <h3>{worker.full_name}</h3>
                    <p>{worker.service_name}</p>
                  </div>

                  <span className="worker-available">
                    Available
                  </span>
                </div>

                <div className="worker-details">
                  <span>
                    <MapPin size={16} />
                    {worker.city}
                  </span>

                  <span>
                    <BriefcaseBusiness size={16} />
                    {worker.experience_years} years experience
                  </span>

                  <span>
                    <MapPin size={16} />
                    {worker.distance_km} KM away
                  </span>
                </div>

                <p className="worker-description">
                  {worker.description || "No description available."}
                </p>

                <div className="worker-card-footer">
                  <div className="worker-price">
                    <IndianRupee size={17} />
                    {worker.price}
                    <small> / service</small>
                  </div>

                  <button
                    className="book-worker-button"
                    disabled
                    title="Booking feature will be added next"
                  >
                    Booking Coming Soon
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default FindWorkers;
