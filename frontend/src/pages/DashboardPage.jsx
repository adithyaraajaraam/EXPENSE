import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMe } from "../api";

export default function DashboardPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    getMe(token)
      .then((data) => {
        setEmail(data.email);
      })
      .catch(() => {
        localStorage.removeItem("token");
        setError("Session expired");
        navigate("/login");
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="page">
      <div className="card">
        <h1>Dashboard</h1>
        <p>Logged in as: {email}</p>
        {error ? <p className="error">{error}</p> : null}
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}
