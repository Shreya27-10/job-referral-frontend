import { Link } from "react-router-dom";
function Header({ user, onLogout }) {
  return (
    <header className="topbar">
      <h1>Job Referral Platform</h1>
      {user && (
        <nav className="nav-links">
            <Link to="/jobs">Jobs</Link>
            {user.role === "SEEKER" && <Link to="/my-applications">My Applications</Link>}
        </nav>
    )}
    
      {user && (
        <div className="topbar-right">
          <span>{user.name} ({user.role})</span>
          <button onClick={onLogout}>Logout</button>
        </div>
      )}
    </header>
  );
}

export default Header;