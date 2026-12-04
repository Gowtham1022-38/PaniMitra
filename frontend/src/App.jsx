
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import {
  Wrench,
  Menu,
  X,
  Search,
  UserRound,
  ArrowRight,
  ShieldCheck,
  Clock,
  MapPin,
  Hammer,
  Zap,
  Paintbrush,
  Car,
} from "lucide-react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import FindWorkers from "./pages/FindWorkers";

import "./App.css";

// HOME PAGE
function Home() {
  const [language, setLanguage] = useState("EN");
  const [menuOpen, setMenuOpen] = useState(false);

  const content = {
    EN: {
      home: "Home",
      services: "Services",
      workers: "For Workers",
      login: "Login",
      register: "Get Started",
      badge: "Your trusted local service partner",
      title: "Find the right person",
      title2: "for every job.",
      description:
        "Connect with trusted skilled workers near you. Quality services, reliable people, and easy bookings — all in one place.",
      search: "What service do you need?",
      location: "Your location",
      find: "Find Workers",
      popular: "Popular Services",
      popularDesc: "Find the right professional for your needs.",
      why: "Why Choose PaniMitra?",
      whyDesc: "Simple, reliable and convenient local services.",
      trusted: "Trusted Workers",
      trustedDesc: "Connect with skilled professionals.",
      easy: "Easy Booking",
      easyDesc: "Request services in just a few clicks.",
      safe: "Reliable Service",
      safeDesc: "Clear profiles and booking details.",
    },

    TE: {
      home: "హోమ్",
      services: "సేవలు",
      workers: "కార్మికుల కోసం",
      login: "లాగిన్",
      register: "ప్రారంభించండి",
      badge: "మీ నమ్మకమైన స్థానిక సేవల భాగస్వామి",
      title: "ప్రతి పనికి",
      title2: "సరైన వ్యక్తిని కనుగొనండి.",
      description:
        "మీ దగ్గరలో ఉన్న నైపుణ్యం కలిగిన వ్యక్తులతో అనుసంధానం అవ్వండి. నాణ్యమైన సేవలు, నమ్మకమైన వ్యక్తులు, సులభమైన బుకింగ్స్ — అన్నీ ఒకేచోట.",
      search: "మీకు ఏ సేవ కావాలి?",
      location: "మీ ప్రాంతం",
      find: "వ్యక్తులను వెతకండి",
      popular: "ప్రజాదరణ పొందిన సేవలు",
      popularDesc: "మీ అవసరానికి సరైన నిపుణుడిని కనుగొనండి.",
      why: "PaniMitra ఎందుకు ఎంచుకోవాలి?",
      whyDesc: "సులభమైన, నమ్మకమైన స్థానిక సేవలు.",
      trusted: "నమ్మకమైన కార్మికులు",
      trustedDesc: "నైపుణ్యం కలిగిన వ్యక్తులతో అనుసంధానం.",
      easy: "సులభమైన బుకింగ్",
      easyDesc: "కొన్ని క్లిక్స్‌తో సేవలను అభ్యర్థించండి.",
      safe: "నమ్మకమైన సేవ",
      safeDesc: "స్పష్టమైన ప్రొఫైల్స్, బుకింగ్ వివరాలు.",
    },
  };

  const t = content[language];

  const services = [
    { icon: Wrench, name: "Plumber", telugu: "ప్లంబర్" },
    { icon: Zap, name: "Electrician", telugu: "ఎలక్ట్రీషియన్" },
    { icon: Hammer, name: "Carpenter", telugu: "వడ్రంగి" },
    { icon: Paintbrush, name: "Painter", telugu: "పెయింటర్" },
    { icon: Car, name: "Mechanic", telugu: "మెకానిక్" },
  ];

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">

        <Link className="brand" to="/">
          <span className="brand-icon">
            <Wrench size={23} />
          </span>
          <span>
            <strong>PaniMitra</strong>
            <small>మీ పనికి సరైన వ్యక్తి</small>
          </span>
        </Link>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            {t.home}
          </a>

          <a href="#services" onClick={() => setMenuOpen(false)}>
            {t.services}
          </a>

          <a href="#workers" onClick={() => setMenuOpen(false)}>
            {t.workers}
          </a>
        </nav>

        <div className="nav-actions">

          <button
            className="language-btn"
            onClick={() =>
              setLanguage(language === "EN" ? "TE" : "EN")
            }
          >
            {language === "EN" ? "తెలుగు" : "English"}
          </button>

          <Link className="login-btn" to="/login">
            {t.login}
          </Link>

          <Link className="register-btn" to="/register">
            {t.register}
          </Link>

        </div>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </header>

      {/* MAIN CONTENT */}
      <main>

        {/* HERO SECTION */}
        <section className="hero" id="home">

          <div className="hero-content">

            <span className="hero-badge">
              <ShieldCheck size={16} />
              {t.badge}
            </span>

            <h1>
              {t.title}
              <br />
              <span>{t.title2}</span>
            </h1>

            <p>{t.description}</p>

            <div className="search-box">

              <div className="search-field">
                <Search size={20} />
                <input placeholder={t.search} />
              </div>

              <div className="search-field location-field">
                <MapPin size={20} />
                <input placeholder={t.location} />
              </div>

              <button className="search-btn">
                {t.find}
                <ArrowRight size={18} />
              </button>

            </div>

            <div className="hero-trust">
              <span>
                <ShieldCheck size={17} />
                Trusted Professionals
              </span>

              <span>
                <Clock size={17} />
                Easy Booking
              </span>
            </div>

          </div>

          {/* HERO VISUAL */}
          <div className="hero-visual">

            <div className="visual-card main-visual-card">

              <div className="visual-icon">
                <Wrench size={45} />
              </div>

              <span className="visual-label">
                Your Local Service Partner
              </span>

              <h2>
                Skilled people.
                <br />
                Better service.
              </h2>

              <p>
                Connecting communities with local talent.
              </p>

              <div className="visual-bottom">
                <span>
                  <ShieldCheck size={16} />
                  PaniMitra Trusted
                </span>

                <span className="visual-dot"></span>
              </div>

            </div>

            <div className="floating-card">
              <span className="floating-check">✓</span>

              <div>
                <strong>Easy Booking</strong>
                <small>Simple & convenient</small>
              </div>
            </div>

          </div>

        </section>

        {/* SERVICES SECTION */}
        <section className="services-section" id="services">

          <div className="section-heading">
            <span className="eyebrow">WHAT YOU NEED</span>
            <h2>{t.popular}</h2>
            <p>{t.popularDesc}</p>
          </div>

          <div className="service-grid">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div className="service-card" key={service.name}>

                  <div className="service-icon">
                    <Icon size={28} />
                  </div>

                  <h3>
                    {language === "TE"
                      ? service.telugu
                      : service.name}
                  </h3>

                  <span>{service.name}</span>

                </div>
              );
            })}

          </div>

        </section>

        {/* WHY CHOOSE US */}
        <section className="why-section" id="workers">

          <div className="section-heading">
            <span className="eyebrow">
              THE PANIMITRA PROMISE
            </span>

            <h2>{t.why}</h2>
            <p>{t.whyDesc}</p>
          </div>

          <div className="why-grid">

            <div className="why-card">
              <ShieldCheck size={30} />
              <h3>{t.trusted}</h3>
              <p>{t.trustedDesc}</p>
            </div>

            <div className="why-card">
              <Clock size={30} />
              <h3>{t.easy}</h3>
              <p>{t.easyDesc}</p>
            </div>

            <div className="why-card">
              <UserRound size={30} />
              <h3>{t.safe}</h3>
              <p>{t.safeDesc}</p>
            </div>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">

        <Link className="brand footer-brand" to="/">
          <span className="brand-icon">
            <Wrench size={21} />
          </span>

          <span>
            <strong>PaniMitra</strong>
            <small>మీ పనికి సరైన వ్యక్తి</small>
          </span>
        </Link>

        <p>
          © 2026 PaniMitra. Connecting people, empowering skills.
        </p>

      </footer>

    </div>
  );
}

// APP ROUTING
function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/customer/dashboard" element={<CustomerDashboard />} />

        <Route path="/worker/dashboard" element={<Dashboard />} />

        <Route path="/find-workers" element={<FindWorkers />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
