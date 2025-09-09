// src/ProjectCard.js
import React, { useState } from 'react';

export default function ProjectCard({ project }) {
  // State to track if the description is expanded or not
  const [isExpanded, setIsExpanded] = useState(false);

  // Function to toggle the state
  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <article className="project-card" key={project.id} tabIndex="0" aria-label={`Project: ${project.title}`}>
      <div className="project-title">{project.title}</div>
      
      {/* Add the 'expanded' class conditionally */}
      <div className={`project-desc ${isExpanded ? 'expanded' : ''}`}>
        {project.description}
      </div>

      {/* The button to toggle the description */}
      <button onClick={toggleReadMore} className="read-more-btn">
        {isExpanded ? 'Show Less' : 'Read More...'}
      </button>

      <div className="project-links">
        <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        {project.liveDemoLink && (
          <a href={project.liveDemoLink} target="_blank" rel="noopener noreferrer">
            Live Demo
          </a>
        )}
      </div>

      {project.videoUrl && (
        <video
          className="project-video"
          controls
          preload="metadata"
          src={project.videoUrl}
        />
      )}
    </article>
  );
}