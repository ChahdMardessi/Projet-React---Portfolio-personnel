import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <div className="home-content">
        {/* --- Partie gauche : photo + présentation --- */}
        <div className="left-section">
          <h1>Explorez le portfolio de Chahd Mardessi</h1>

          <img
            src="images/unnamed (1).jpg"
            alt="Chahd Mardessi"
            className="profile-image"
          />

          <div className="profile-info">
            <h3>Étudiante en troisième année de Licence Informatique de Gestion</h3>
            <h4>Spécialité : Business Intelligence</h4>
          </div>
        </div>

        {/* --- Partie droite : compétences --- */}
        <div className="right-section">
          <h2>Compétences</h2>
          <ul className="skills-list">
            <li>React & JavaScript</li>
            <li>HTML & CSS</li>
            <li>SQL & Power BI</li>
            <li>Python</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Home;