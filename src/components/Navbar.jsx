export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.navInner}>
        <h3 style={styles.logo}>SHYAM</h3>

        <div style={styles.links}>
          <a href="#about" className="nav-link">About</a>
          <a href="#skills" className="nav-link">Skills</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#experience" className="nav-link">Experience</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "rgba(255,255,255,0.92)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid var(--border)",
    padding: "14px 0",
  },
  navInner: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    fontWeight: 800,
    letterSpacing: "1px",
  },
  links: {
    display: "flex",
    gap: "12px",
  },
};

