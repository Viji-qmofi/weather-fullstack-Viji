import { useState, useEffect, useContext } from "react";
import api from "../api/axiosConfig";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
  const { token, user, logout } = useContext(AuthContext);

  console.log("Token in storage:", localStorage.getItem("token"));
  console.log("Token from context:", token);

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ Load preferred city on first render
  useEffect(() => {
    if (user?.preferredCity) {
      setCity(user.preferredCity);
      fetchWeather(user.preferredCity);
    }
  }, []);

  const fetchWeather = async (cityName = city) => {
    if (!cityName) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await api.get(`/api/weather?city=${cityName}`);
      setWeather(response.data); 
    } catch (err) {
      setError("Could not fetch weather data");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    fetchWeather();
  };

  return (
    <div style={styles.container}>
      
      {/* Header */}
      <div style={styles.header}>
        <h2>🌤 Weather Dashboard 🌥️</h2> 
        <div>
          <span style={{ marginRight: "15px" }}>
            Welcome, {user?.fullName}
          </span>
          <button style={styles.logoutBtn} onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div style={styles.searchBox}>
        <input
          placeholder="Search another city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={styles.input}
        />
        <button onClick={handleSearch} style={styles.searchBtn}>
          Search
        </button>
      </div>

      {/* States */}
      {loading && <p style={styles.info}>Loading weather...</p>}
      {error && <p style={styles.error}>{error}</p>}

      {/* Weather Card */}
      {weather && (
        <div style={styles.card}>
          <h3>{weather.city}</h3>
          <p><strong>Temperature:</strong> {weather.temperature} °F</p>
          <p><strong>Humidity:</strong> {weather.humidity} %</p>
          <p><strong>Description:</strong> {weather.description}</p>
        </div>
      )}
    </div>
  );
}

export default Dashboard;

const styles = {
  container: {
    maxWidth: "600px",
    width: "90%",
    margin: "50px auto",
    padding: "25px",
    fontFamily: "Arial, sans-serif",
    boxSizing: "border-box",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },

  searchBox: {
  display: "flex",
  width: "100%",
  alignItems: "center",
},

input: {
  flexGrow: 1,
  flexShrink: 1,
  flexBasis: "0%",
  minWidth: "0",
  padding: "12px",
  fontSize: "16px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  backgroundColor: "#ffffff",
  color: "#000000",
  boxSizing: "border-box",
},

searchBtn: {
  width: "120px",          // 🔥 fixed width prevents stretching
  marginLeft: "10px",
  padding: "12px",
  borderRadius: "6px",
  border: "none",
  backgroundColor: "#007bff",
  color: "#ffffff",
  cursor: "pointer",
  flexShrink: 0,
},


  logoutBtn: {
    padding: "8px 14px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#dc3545",
    color: "white",
    cursor: "pointer",
  },

  card: {
    marginTop: "20px",
    padding: "25px",
    borderRadius: "12px",
    backgroundColor: "#f8f9fa",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    marginBottom: "20px",
  },

  error: {
    color: "#dc3545",
    marginTop: "10px",
    fontWeight: "500",
  },

  info: {
    color: "#555",
    marginTop: "10px",
  },
};

