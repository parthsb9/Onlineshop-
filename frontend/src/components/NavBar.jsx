import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  // ================== THEME (edit these to adjust colors) ==================
  const COLORS = {
    navGradient: "linear-gradient(135deg, #38c0ca 0%, #3730A3 55%, #61b5ee 100%)", // Indigo gradient
    borderBottom: "rgba(255,255,255,0.12)",

    link: "rgba(255,255,255,0.9)",
    linkHover: "#ffffff",
    linkActiveBg: "rgba(255,255,255,0.16)",
    linkActiveOutline: "rgba(255,255,255,0.18)",

    emailText: "rgba(255,255,255,0.75)",

    // Buttons
    btnPrimaryBg: "#16a34a",      // Green for Login
    btnPrimaryBgHover: "#15803d",
    btnPrimaryText: "#ffffff",
    btnPrimaryBorder: "#16a34a",

    btnOutlineText: "#ffffff",    // Logout outline (on indigo bg)
    btnOutlineBorder: "rgba(255,255,255,0.6)",
    btnOutlineHoverBorder: "#ffffff",
    btnOutlineHoverBg: "rgba(255,255,255,0.08)",
  };

  // ================== STYLES ==================
  const styles = {
    nav: {
      background: COLORS.navGradient,
      borderBottom: `1px solid ${COLORS.borderBottom}`,
    },
    brand: {
      fontWeight: 700,
      letterSpacing: 0.2,
    },
    navLink: {
      color: COLORS.link,
      fontSize: "0.98rem",
      borderRadius: 10,
      padding: "0.35rem 0.6rem",
      transition: "color .18s ease, background-color .18s ease, outline-color .18s ease",
    },
    navLinkActive: {
      color: COLORS.linkHover,
      backgroundColor: COLORS.linkActiveBg,
      outline: `1px solid ${COLORS.linkActiveOutline}`,
      outlineOffset: 0,
    },
    email: {
      color: COLORS.emailText,
      fontSize: "0.9rem",
    },
    btnBase: {
      fontSize: "0.9rem",
      fontWeight: 600,
      transition: "background-color .18s ease, border-color .18s ease, color .18s ease",
    },
    btnPrimary: {
      color: COLORS.btnPrimaryText,
      backgroundColor: COLORS.btnPrimaryBg,
      borderColor: COLORS.btnPrimaryBorder,
    },
    btnPrimaryHover: {
      backgroundColor: COLORS.btnPrimaryBgHover,
      borderColor: COLORS.btnPrimaryBgHover,
      color: COLORS.btnPrimaryText,
    },
    btnOutline: {
      color: COLORS.btnOutlineText,
      borderColor: COLORS.btnOutlineBorder,
      backgroundColor: "transparent",
    },
    btnOutlineHover: {
      borderColor: COLORS.btnOutlineHoverBorder,
      backgroundColor: COLORS.btnOutlineHoverBg,
      color: COLORS.btnOutlineText,
    },
  };

  // Small helper to add :hover style inline without external CSS
  const HoverButton = ({ baseStyle, hoverStyle, className, ...props }) => {
    const [hover, setHover] = useState(false);
    return (
      <button
        {...props}
        className={className}
        style={{ ...styles.btnBase, ...baseStyle, ...(hover ? hoverStyle : null) }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      />
    );
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark mb-3" style={styles.nav}>
      <div className="container">
        <Link className="navbar-brand fw-bold" style={styles.brand} to="/">
          🛍️ Online Shop
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navCollapse"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="navCollapse" className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink
                to="/"
                className="nav-link"
                style={({ isActive }) =>
                  isActive ? { ...styles.navLink, ...styles.navLinkActive } : styles.navLink
                }
              >
                Products
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/cart"
                className="nav-link"
                style={({ isActive }) =>
                  isActive ? { ...styles.navLink, ...styles.navLinkActive } : styles.navLink
                }
              >
                Cart
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/orders"
                className="nav-link"
                style={({ isActive }) =>
                  isActive ? { ...styles.navLink, ...styles.navLinkActive } : styles.navLink
                }
              >
                Orders
              </NavLink>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-2">
            {user ? (
              <>
                <span className="navbar-text me-1" style={styles.email}>
                  {user.email}
                </span>
                <HoverButton
                  className="btn btn-sm"
                  baseStyle={styles.btnOutline}
                  hoverStyle={styles.btnOutlineHover}
                  onClick={handleLogout}
                >
                  Logout
                </HoverButton>
              </>
            ) : (
              <HoverButton
                className="btn btn-sm"
                baseStyle={styles.btnPrimary}
                hoverStyle={styles.btnPrimaryHover}
                onClick={() => navigate("/auth")}
              >
                Login
              </HoverButton>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
