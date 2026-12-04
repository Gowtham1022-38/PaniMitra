
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Wrench,
  Zap,
  Hammer,
  Paintbrush,
  Car,
  Search,
  MapPin,
  ClipboardList,
  UserRound,
  LogOut,
  ChevronDown,
  Navigation,
} from "lucide-react";

import {
  getCurrentUser,
  getUserProfile,
  logoutUser,
} from "../services/authService";

import "./CustomerDashboard.css";

function CustomerDashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(getCurrentUser());
  const [loading, setLoading] = useState(true);
  const [searchService, setSearchService] = useState("");
  const [location, setLocation] = useState("");
  const [locationLoading, setLocationLoading] = useState(false);
  const [coordinates, setCoordinates] = useState(null);

const [locationError, setLocationError] = useState("");

const [showLocationOptions, setShowLocationOptions] = useState(false);

const locationOptions = [
  "Visakhapatnam, Andhra Pradesh",
  "Vijayawada, Andhra Pradesh",
  "Hyderabad, Telangana",
  "Rajahmundry, Andhra Pradesh",
];

  const services = [
    { name: "Plumber", telugu: "ప్లంబర్", icon: Wrench },
    { name: "Electrician", telugu: "ఎలక్ట్రీషియన్", icon: Zap },
    { name: "Carpenter", telugu: "వడ్రంగి", icon: Hammer },
    { name: "Painter", telugu: "పెయింటర్", icon: Paintbrush },
    { name: "Mechanic", telugu: "మెకానిక్", icon: Car },
  ];

  useEffect(() => {
    const loadProfile = async () => {
      const token = localStorage.getItem("panimitra_token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await getUserProfile();
        setUser(response.user);
      } catch (error) {
        logoutUser();
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [navigate]);

useEffect(() => {
  detectLocation();
}, []);

const detectLocation = () => {
  setLocationError("");

  if (!navigator.geolocation) {
    setLocationError("Your browser does not support location.");
    return;
  }

  setLocationLoading(true);

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      setCoordinates({
        latitude,
        longitude,
  });

      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
        );

        if (!response.ok) {
          throw new Error("Location address could not be fetched.");
        }

        const data = await response.json();
        const address = data.address || {};

        const place =
          address.suburb ||
          address.village ||
          address.town ||
          address.city ||
          address.county ||
          "";

        const state = address.state || "";

        const formattedLocation = [place, state]
          .filter(Boolean)
          .join(", ");

        setLocation(
          formattedLocation || data.display_name || ""
        );
      } catch (error) {
        setLocation(
          `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`
        );

        setLocationError(
          "Address unavailable. Your coordinates were detected."
        );
      } finally {
        setLocationLoading(false);
      }
    },

    (error) => {
      setLocationLoading(false);

      if (error.code === 1) {
        setLocationError(
          "Location permission denied. Please allow location access."
        );
      } else if (error.code === 2) {
        setLocationError("Current location is unavailable.");
      } else {
        setLocationError("Location request timed out.");
      }
    },

    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 60000,
    }
  );
};


  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  
  const handleFindWorkers = () => {
    navigate("/find-workers", {
      state: {
        service: searchService,
        location,
        coordinates,
      },
    });
  };


  if (loading) {
    return <div className="customer-loading">Loading Dashboard...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="customer-dashboard">

      {/* HEADER */}
      <header className="customer-header">

        <div className="customer-brand">
          <div className="customer-brand-icon">
            <Wrench size={23} />
          </div>

          <div>
            <h2>PaniMitra</h2>
            <p>మీ పనికి సరైన వ్యక్తి</p>
          </div>
        </div>

        <div className="customer-header-actions">
          <button
            className="customer-nav-button"
            onClick={() => navigate("/customer/dashboard")}
          >
            <UserRound size={18} />
            My Dashboard
          </button>

          <button
            className="customer-logout-button"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

      </header>

      {/* WELCOME */}
      <main className="customer-main">

        <section className="customer-welcome">
          <div>
            <span className="customer-welcome-label">
              CUSTOMER DASHBOARD
            </span>

            <h1>
              Welcome, {user.full_name}!
            </h1>

            <p>
              మీకు కావలసిన సేవను కనుగొనండి.
              నమ్మకమైన స్థానిక నిపుణులు మీ కోసం సిద్ధంగా ఉన్నారు.
            </p>
          </div>

          <div className="customer-welcome-icon">
            <UserRound size={65} />
          </div>
        </section>

        {/* SEARCH */}
        <section className="customer-search-section">

          <div className="customer-section-heading">
            <h2>Find a Service</h2>
            <p>What service do you need today?</p>
          </div>

          <div className="customer-search-box">

            <div className="customer-search-field">
              <Search size={20} />

              <input
                type="text"
                placeholder="Search service..."
                value={searchService}
                onChange={(e) => setSearchService(e.target.value)}
              />
            </div>

            
<div className="customer-location-wrapper">

  <div className="customer-search-field location-dropdown-field">

    <MapPin size={20} />

    <input
      type="text"
      placeholder="Detecting your location..."
      value={location}
      onChange={(e) => setLocation(e.target.value)}
      onFocus={() => setShowLocationOptions(true)}
    />

    <button
      type="button"
      className="location-dropdown-toggle"
      onClick={() =>
        setShowLocationOptions(!showLocationOptions)
      }
    >
      <ChevronDown size={20} />
    </button>

  </div>

  {locationLoading && (
    <p className="location-status">
      Detecting your current location...
    </p>
  )}

  {locationError && (
    <p className="location-error">
      {locationError}
    </p>
  )}

  {showLocationOptions && (
    <div className="location-dropdown-menu">

      <button
        type="button"
        className="current-location-option"
        onClick={() => {
          setShowLocationOptions(false);
          detectLocation();
        }}
      >
        <Navigation size={18} />
        Use my current location
      </button>

      {locationOptions.map((place) => (
        <button
          type="button"
          className="location-option"
          key={place}
          onClick={() => {
            setLocation(place);
            setShowLocationOptions(false);
            setLocationError("");
          }}
        >
          <MapPin size={16} />
          {place}
        </button>
      ))}

    </div>
  )}

</div>


            <button
              className="customer-find-button"
              onClick={handleFindWorkers}
            >
              Find Workers
            </button>

          </div>

        </section>

        {/* SERVICES */}
        <section className="customer-services-section">

          <div className="customer-section-heading">
            <h2>Popular Services</h2>
            <p>Choose a service to find skilled workers.</p>
          </div>

          <div className="customer-services-grid">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <button
                  className="customer-service-card"
                  key={service.name}
                  onClick={() => {
                    setSearchService(service.name);
                  }}
                >
                  <div className="customer-service-icon">
                    <Icon size={30} />
                  </div>

                  <h3>{service.name}</h3>
                  <p>{service.telugu}</p>
                </button>
              );
            })}

          </div>

        </section>

        {/* BOOKINGS */}
        <section className="customer-bookings-section">

          <div className="customer-booking-card">

            <div className="customer-booking-icon">
              <ClipboardList size={30} />
            </div>

            <div>
              <h2>My Bookings</h2>
              <p>
                View your service requests and booking status.
              </p>
            </div>

            <button
              onClick={() => navigate("/my-bookings")}
              className="customer-booking-button"
            >
              View Bookings
            </button>

          </div>

        </section>

      </main>

      <footer className="customer-footer">
        © 2026 PaniMitra. Connecting people, empowering skills.
      </footer>

    </div>
  );
}

export default CustomerDashboard;
