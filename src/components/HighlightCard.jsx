import React from "react";
import "./HighlightCard.css";

export default function HighlightCard({ icon, title, description }) {
  return (
    <div className="highlight-card reveal">
      <div className="highlight-card-accent" />
      <div className="highlight-card-body">
        <div className="highlight-card-header">
          <span className="highlight-icon">{icon}</span>
          <h4 className="highlight-title">{title}</h4>
        </div>
        <p className="highlight-desc">{description}</p>
      </div>
    </div>
  );
}
