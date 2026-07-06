export default function Navbar({ user, onLoginClick, onLogout, onDashboard }) {
  return (
    <nav>
      <div className="nav-in">
        <a className="brand" href="#top">
          <span className="om">ॐ</span>
          <span>Sanoj Pathak</span>
        </a>
        <div className="nav-links">
          <a href="#services" className="hide-m">Services</a>
          <a href="#about" className="hide-m">About</a>
          <a href="#consult" className="hide-m">Consult</a>
          {user?.isAdmin && (
            <button className="btn ghost" onClick={onDashboard}>Dashboard</button>
          )}
          {user ? (
            <button className="btn" onClick={onLogout}>Logout</button>
          ) : (
            <button className="btn" onClick={onLoginClick}>Login</button>
          )}
        </div>
      </div>
    </nav>
  );
}
