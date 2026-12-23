
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getCurrentUser,
  getUserProfile,
  logoutUser,
} from "../services/authService";

import {
  UserRound,
  BriefcaseBusiness,
  ClipboardList,
  CheckCircle,
  Power,
  Wallet,
  LogOut,
  Settings,
  ArrowRight,
} from "lucide-react";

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

  if (!user) return null;

  const isWorker = user.role === "WORKER";

  const workerFeatures = [
    {
      title: "Profile Management",
      description: "Update your personal details, photo and experience.",
      icon: UserRound,
      path: "/worker/profile",
      color: "blue",
    },
    {
      title: "My Services",
      description: "Manage your services and service prices.",
      icon: BriefcaseBusiness,
      path: "/worker/services",
      color: "purple",
    },
    {
      title: "Booking Requests",
      description: "View customer booking requests.",
      icon: ClipboardList,
      path: "/worker/bookings",
      color: "orange",
    },
    {
      title: "Accept / Reject",
      description: "Manage your incoming booking requests.",
      icon: CheckCircle,
      path: "/worker/bookings",
      color: "green",
    },
    {
      title: "Availability",
      description: "Manage your available or unavailable status.",
      icon: Power,
      path: "/worker/availability",
      color: "red",
    },
    {
      title: "Earnings",
      description: "Track your completed work and earnings.",
      icon: Wallet,
      path: "/worker/earnings",
      color: "gold",
    },
  ];

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h2>PaniMitra</h2>
          <p>మీ పనికి సరైన వ్యక్తి</p>
        </div>

        <button onClick={handleLogout} className="logout-button">
          <LogOut size={17} /> Logout
        </button>
      </header>

      <main className="dashboard-content">

        <section className="welcome-card">
          <span className="dashboard-label">
            {isWorker ? "WORKER DASHBOARD" : "CUSTOMER DASHBOARD"}
          </span>

          <h1>Welcome, {user.full_name}!</h1>

          <p>
            {isWorker
              ? "Manage your services and customer bookings."
              : "Find trusted workers for your daily needs."}
          </p>
        </section>

        <section className="profile-card">
          <h2>Your Profile</h2>

          <div className="profile-details">
            <p><strong>Name:</strong> {user.full_name}</p>
            <p><strong>Email:</strong> {user.email || "Not provided"}</p>
            <p><strong>Mobile:</strong> {user.mobile}</p>
            <p><strong>Role:</strong> {user.role}</p>
          </div>
        </section>

        {isWorker && (
          <section className="worker-section">
            <div className="section-heading">
              <div>
                <h2>Worker Management</h2>
                <p>Manage your work and grow your business.</p>
              </div>
              <Settings size={25} />
            </div>

            <div className="worker-feature-grid">
              {workerFeatures.map((feature) => {
                const Icon = feature.icon;

                return (
                  <article
                    className="worker-feature-card"
                    key={feature.title}
                  >
                    <div className={`feature-icon ${feature.color}`}>
                      <Icon size={25} />
                    </div>

                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>

                    <button
                      className="feature-action"
                      onClick={() => navigate(feature.path)}
                    >
                      Open <ArrowRight size={16} />
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {!isWorker && (
          <section className="customer-section">
            <h2>Customer Services</h2>
            <button onClick={() => navigate("/find-workers")}>
              Find Workers <ArrowRight size={17} />
            </button>
          </section>
        )}

        {error && <p className="dashboard-error">{error}</p>}

      </main>
    </div>
  );
}

export default Dashboard;
