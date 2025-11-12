import React, { useState } from "react";
import "./Login.css"; // ✅ On crée ce fichier juste après

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple vérification
    if (email === "admin@example.com" && password === "1234") {
      onLogin();
    } else {
      alert("Identifiants incorrects !");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Connexion au Portfolio</h2>
        <p className="login-subtitle">Connectez-vous pour accéder à votre espace</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email :</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="exemple@email.com"
            />
          </div>

          <div className="form-group">
            <label>Mot de passe :</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="login-button">
            Se connecter
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
