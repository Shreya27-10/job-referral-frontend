import { useState } from "react";
import Header from "./Header";
import Register from "./Register";
import Login from "./Login";
import JobList from "./JobList";
import MyApplication from "./MyApplication";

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
      <Header />
      {user ? (
        <div>
          <p>Logged in as {user.name} ({user.role})</p>
          <button onClick={handleLogout}>Logout</button>
          <JobList user={user} />
          {user.role === "SEEKER" && <MyApplication />}
        </div>
      ) : (
        <div>
          <Register />
          <Login onLogin={setUser} />
        </div>
      )}
    </div>
  );
}

export default App;