import React from "react";
import "./ContactLink.css";

export default function ContactLink({ icon, label, value, href }) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      className="contact-link reveal"
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
    >
      <span className="contact-link-icon">{icon}</span>
      <div className="contact-link-info">
        <span className="contact-link-label">{label}</span>
        <span className="contact-link-value">{value}</span>
      </div>
      <span className="contact-link-arrow">→</span>
    </a>
  );
}
