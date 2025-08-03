import React, { useState } from "react";
import AdminDashboard from "../Dashboard/AdminDashbord";
import UserDashboard from "../Dashboard/UserDashbord";


const Home = () => {
  const [email, setEmail] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState(""); // 'admin' or 'user'

  const handleLogin = (e) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === "admin.com") {
      setRole("admin");
    } else {
      setRole("user");
    }
    setLoggedIn(true);
  };

  if (!loggedIn) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <form onSubmit={handleLogin} className="bg-white p-6 rounded-xl shadow-md w-full max-w-sm">
          <h2 className="text-xl font-bold mb-4 text-center">Login</h2>
          <input
            type="text"
            placeholder="Enter Email"
            className="w-full p-2 mb-3 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
            Login
          </button>
        </form>
      </div>
    );
  }

  return role === "admin" ? <AdminDashboard /> : <UserDashboard />;
};

export default Home;
