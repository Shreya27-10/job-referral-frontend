import { useState } from "react";
import Header from "./Header";
import Register from "./Register";
import Login from "./Login";
import JobList from "./JobList";
import MyApplications from "./MyApplications";
import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";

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
          <Routes>
            <Route path="/jobs" element={<JobList user={user} />} />
            <Route
              path="/my-applications"
              element={user.role === "SEEKER" ? <MyApplications /> : <Navigate to="/jobs" />}
            />
            <Route path="*" element={<Navigate to="/jobs" />} />
          </Routes>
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