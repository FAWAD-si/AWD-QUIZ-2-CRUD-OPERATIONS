import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {jwtDecode} from "jwt-decode";

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded && decoded.name) {
          setUser(decoded.name);
        }
      } catch (error) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    }
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5000/api/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      console.error("Logout error:", error);
    }
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="bg-blue-950 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1
          onClick={() => navigate("/")}
          className="text-3xl font-extrabold cursor-pointer tracking-wide"
        >
          Ace<span className="text-blue-200">IT</span>
        </h1>

        <div className="space-x-6 text-sm font-medium">
          <Link to="/" className="hover:text-blue-200 transition">
            Home
          </Link>
          <Link to="/services" className="hover:text-blue-200 transition">
            Services
          </Link>
          <Link to="/about" className="hover:text-blue-200 transition">
            About Us
          </Link>
          <Link to="/contact" className="hover:text-blue-200 transition">
            Contact
          </Link>
        </div>

        <div>
          {user ? (
            <div className="flex items-center space-x-4">
              <span className="font-semibold bg-white text-blue-600 px-3 py-1 rounded-full text-sm shadow">
                Hi, {user}
              </span>
              <button
                onClick={handleLogout}
                className="bg-white text-blue-700 px-4 py-1.5 rounded-lg font-medium hover:bg-blue-50 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="bg-white text-blue-700 px-4 py-1.5 rounded-lg font-medium hover:bg-blue-50 transition"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
