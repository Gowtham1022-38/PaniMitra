
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getCurrentUser,
  getUserProfile,
  logoutUser,
} from "../services/authService";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(getCurrentUser());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("panimitra_token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await getUserProfile();
        setUser(response.user);
      } catch (err) {
        setError(err.message || "Unable to load profile.");
        logoutUser();
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  if (loading) {
    return <div className="dashboard-loading">Loading Dashboard...</div>;
  }

  if (!user) {
    return null;
  }

  const isWorker = user.role === "WORKER";

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h2>PaniMitra</h2>
          <p>మీ పనికి సరైన వ్యక్తి</p>
        </div>

        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </header>

      <main className="dashboard-content">
        <div className="welcome-card">
          <span className="dashboard-label">
            {isWorker ? "WORKER DASHBOARD" : "CUSTOMER DASHBOARD"}
          </span>

          <h1>Welcome, {user.full_name}!</h1>

          <p>
            {isWorker
              ? "Manage your services and customer bookings."
              : "Find trusted workers for your daily needs."}
          </p>
        </div>

        <div className="profile-card">
          <h2>Your Profile</h2>

          <div className="profile-details">
            <p><strong>Name:</strong> {user.full_name}</p>
            <p><strong>Email:</strong> {user.email || "Not provided"}</p>
            <p><strong>Mobile:</strong> {user.mobile}</p>
            <p><strong>Role:</strong> {user.role}</p>
          </div>
        </div>

        {error && <p className="dashboard-error">{error}</p>}
      </main>
    </div>
  );
}

export default Dashboard;
