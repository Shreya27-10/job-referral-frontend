import { useState } from "react";
import Header from "./Header";
import Register from "./Register";
import Login from "./Login";
import JobList from "./JobList";
import MyApplications from "./MyApplications";
import "./App.css";

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <div>
      <Header user={user} onLogout={handleLogout} />
      <div className="container">
        {user ? (
          <div>
            <JobList user={user} />
            {user.role === "SEEKER" && <MyApplications />}
          </div>
        ) : (
          <div>
            <Register />
            <Login onLogin={setUser} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;