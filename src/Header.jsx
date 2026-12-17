function Header({ user, onLogout }) {
  return (
    <header className="topbar">
      <h1>Job Referral Platform</h1>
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