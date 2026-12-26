import "./App.css";
import { useEffect, useState } from "react";
import api from "./api";
import Register from "./components/Register";
import Login from "./components/Login";
import Logout from "./components/Logout";
import Navbar from "./components/Navbar";
import UploadClothes from "./components/UploadClothes";

function App() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState("dashboard");

  useEffect(() => {
    api.get("/api/user")
      .then(response => setUser(response.data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  },
   []);

  if (loading) {
    return <p>Betöltés...</p>;
  }

  return (
    <div>
      {user ? (
        <div>
          <Navbar
            activePage={activePage}
            setActivePage={setActivePage}
          />
          <main>
            {activePage === "dashboard" && (
              <div className="dashboard">
                <div className="dashboard-header">
                  <div>
                    <p className="subtitle">YOUR PERSONAL SPACE</p>
                    <h1>Welcome back, {user.name}.</h1>
                    <p>Everything you need to build your style.</p>
                  </div>

                  <Logout onLogout={() => setUser(null)} />
                </div>

                <div className="dashboard-stats">
                  <div className="stat-card">
                    <p>MY CLOTHES</p>
                    <h2>0</h2>
                  </div>

                  <div className="stat-card">
                    <p>MY OUTFITS</p>
                    <h2>0</h2>
                  </div>

                  <div className="stat-card">
                    <p>FAVORITES</p>
                    <h2>0</h2>
                  </div>
                </div>

                <div className="dashboard-section">
                  <h2>Your wardrobe starts here.</h2>
                  <p>Add your clothes and start creating outfits.</p>
                </div>
              </div>
            )}

            {activePage === "wardrobe" && <UploadClothes />}
            {activePage === "outfits" && <h1>My Outfits</h1>}
            {activePage === "generator" && <h1>Outfit Generator</h1>}
          </main>
        </div>
      ) : (
        <main>
          <h1>LOCKR.</h1>
          <p>Your wardrobe. Your style.</p>

          <Register onRegister={() => {
            api.get("/api/user").then(response => setUser(response.data));
          }} />

          <Login onLogin={() => {
            api.get("/api/user").then(response => setUser(response.data));
          }} />
        </main>
      )}
    </div>
  );
}

export default App;
