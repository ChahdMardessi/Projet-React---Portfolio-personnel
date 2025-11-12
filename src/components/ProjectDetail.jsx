import React from "react";
import { useParams } from "react-router-dom";
import { projects } from "../data";
import "./ProjectDetail.jsx"; // ✅ Ajout du style externe

function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) {
    return <h2 className="project-not-found">Projet introuvable 😢</h2>;
  }

  return (
    <div className="project-detail-container">
      <h1 className="project-detail-title">{project.title}</h1>
      <img
        src={project.image}
        alt={project.title}
        className="project-detail-image"
      />
      <p className="project-detail-description">{project.description}</p>

      {project.technologies && project.technologies.length > 0 && (
        <p className="project-detail-tech">
          <strong>Technologies :</strong> {project.technologies.join(", ")}
        </p>
      )}

      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="project-detail-link"
      >
        🔗 Voir sur GitHub
      </a>
    </div>
  );
}

export default ProjectDetail;