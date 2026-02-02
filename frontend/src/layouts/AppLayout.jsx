import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/AuthContext.jsx";
import "./AppLayout.css";

export function AppLayout() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isDoctor = user?.role === "doctor";

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <NavLink to="/" className="brand">
            <div className="brand-mark" aria-hidden="true" />
            <div className="brand-text">
              <div className="brand-name">SympAI</div>
              <div className="brand-tagline">Healthcare assistant UI</div>
            </div>
          </NavLink>

          <nav className="nav">
            {!user ? (
              <div className="nav-auth">
                <NavLink to="/login" className="nav-link">
                  Login
                </NavLink>
                <NavLink to="/signup" className="nav-link">
                  Sign Up
                </NavLink>
              </div>
            ) : (
              <>
                {/* Common Links or Patient Links */}
                {!isDoctor && (
                  <>
                    <NavLink to="/chat" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                      Chat
                    </NavLink>
                    <NavLink to="/consultations" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                      My Consultations
                    </NavLink>

                    {/* More Dropdown */}
                    <div className="nav-item-dropdown">
                      <span className="nav-link dropdown-trigger">
                        More <i className="fa-solid fa-chevron-down" style={{ fontSize: '0.8em', marginLeft: '4px' }}></i>
                      </span>
                      <div className="dropdown-menu">
                        <NavLink to="/book" className="dropdown-item">Book Consultation</NavLink>
                        <NavLink to="/doctor" className="dropdown-item">Dashboard (Demo)</NavLink>
                      </div>
                    </div>
                  </>
                )}

                {/* Doctor Specific Links */}
                {isDoctor && (
                  <>
                    <NavLink to="/doctor" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                      Doctor Dashboard
                    </NavLink>
                    <NavLink to="/doctor-chats" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                      Patient Chats
                    </NavLink>
                  </>
                )}

                <div className="nav-profile">
                  <button
                    type="button"
                    className="profile-avatar"
                    onClick={() => {
                      const menu = document.querySelector(".profile-menu");
                      if (menu) menu.classList.toggle("open");
                    }}
                  >
                    <span>
                      {(user.name || user.email || "U").charAt(0).toUpperCase()}
                    </span>
                  </button>
                  <div className="profile-menu">
                    <button
                      type="button"
                      onClick={() => navigate("/profile")}
                      className="profile-menu-item"
                    >
                      My Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        navigate("/");
                      }}
                      className="profile-menu-item danger"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}


