import React from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import { useReveal } from "../hooks/useReveal";
import "./Education.css";

const certifications = [
  {
    icon: "☁️",
    name: "DevOps, Cloud, and Agile Foundations",
    issuer: "IBM",
    year: "2024",
  },
  {
    icon: "📊",
    name: "Modern Big Data Analysis with SQL",
    issuer: "Cloudera",
    year: "2021",
  },
  {
    icon: "⚛️",
    name: "Django for Everybody",
    issuer: "University of Michigan",
    year: "2022",
  },
  {
    icon: "🐍",
    name: "Python for Everybody",
    issuer: "University of Michigan",
    year: "2021",
  },
  {
    icon: "📈",
    name: "Python Developer",
    issuer: "DataCamp",
    year: "2021",
  },
  {
    icon: "🐍",
    name: "Python",
    issuer: "HackerRank",
    year: "2021",
  },
  {
    icon: "🏆",
    name: "Python",
    issuer: "Kaggle",
    year: "2021",
  },
  {
    icon: "💼",
    name: "Advance Your Skills as a Django Developer",
    issuer: "LinkedIn",
    year: "2022",
  },
  {
    icon: "⚛️",
    name: "Explore React.js Development",
    issuer: "LinkedIn",
    year: "2022",
  },
  {
    icon: "⚛️",
    name: "Improve Your React Skills",
    issuer: "LinkedIn",
    year: "2022",
  },
];

export default function Education() {
  useReveal();

  return (
    <>
      <SEO
        title="Education"
        description="Arshan Aslam's academic background and professional certifications — B.Sc. Computer Science, IBM, Cloudera, University of Michigan, DataCamp, and more."
        path="/education"
      />
      <Nav />

      <div className="edu-page">
        {/* ── Degree ──────────────────────────────────────────── */}
        <section className="section-wrap">
          <div className="section-label reveal">— Education</div>
          <h2 className="section-title reveal">Academic background.</h2>

          <div className="degree-card reveal">
            <div className="degree-emoji"><span role="img" aria-label="graduation cap">🎓</span></div>
            <div className="degree-info">
              <h3 className="degree-name">B.Sc. Computer Science</h3>
              <div className="degree-school">Virtual University of Pakistan</div>
              <div className="degree-period">2018 – 2022</div>
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── Certifications ──────────────────────────────────── */}
        <section className="section-wrap">
          <div className="section-label reveal">— Certifications</div>
          <h2 className="section-title reveal">Professional credentials.</h2>

          <div className="certs-list">
            {certifications.map((cert, i) => (
              <div key={i} className="cert-card reveal">
                <div className="cert-icon">{cert.icon}</div>
                <div className="cert-info">
                  <div className="cert-name">{cert.name}</div>
                  <div className="cert-meta">
                    {cert.issuer} · {cert.year}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
