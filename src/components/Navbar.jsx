import React from "react";
import { Link } from "react-router-dom";

function Navbar({ onLogout }) {
  return (
    <nav
      style={{
        backgroundColor: "#FFB6C1", // 🌸 fond rose bébé
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
      }}
    >
      <h3>Portfolio professionnel de Chahd Mardessi</h3>
      <div>
        <Link
          to="/home" //chemin vers la page Home
          style={{ color: "white", margin: "0 10px", textDecoration: "none" }}
        >
          Accueil
        </Link>
        <Link
          to="/projects"
          style={{ color: "white", margin: "0 10px", textDecoration: "none" }}
        >
          Projets
        </Link>
        <Link
          to="/contact"
          style={{ color: "white", margin: "0 10px", textDecoration: "none" }}
        >
          Contact
        </Link>
        <button
          onClick={onLogout} //appele la fonction onLogout
          style={{
            marginLeft: "1rem",
            background: "white",
            color: "#FFB6C1", // texte rose bebe
            border: "none",
            padding: "5px 10px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Déconnexion
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
