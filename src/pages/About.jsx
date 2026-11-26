import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import HighlightCard from "../components/HighlightCard";
import SkillGroup from "../components/SkillGroup";
import ContactLink from "../components/ContactLink";
import { useReveal } from "../hooks/useReveal";
import "./About.css";

const highlightCards = [
  {
    icon: "🤖",
    title: "AI-Native Development",
    description:
      "Built production RAG systems, AI agent pipelines, and LLM-integrated backends serving real users.",
  },
  {
    icon: "⚡",
    title: "Full-Stack Delivery",
    description:
      "End-to-end: Django/FastAPI backends → Redis/Celery task queues → React/Next.js frontends. One engineer, full ownership.",
  },
  {
    icon: "🏥",
    title: "Compliance Experience",
    description:
      "Shipped HIPAA & FERPA-compliant healthcare systems with audit logging, encryption, and access control.",
  },
  {
    icon: "☁️",
    title: "Cloud-Native Infrastructure",
    description:
      "AWS, GCP, Docker, Terraform — deploying scalable systems with CI/CD pipelines and 90%+ test coverage.",
  },
];

const skillGroups = [
  {
    icon: "🤖",
    title: "AI & LLM Engineering",
    badge: "HOT",
    skills: [
      { name: "LangChain",         isNew: false },
      { name: "LangGraph",         isNew: true  },
      { name: "RAG Systems",       isNew: false },
      { name: "LangSmith",         isNew: true  },
      { name: "Langfuse",          isNew: true  },
      { name: "CrewAI",            isNew: true  },
      { name: "Vector DBs",        isNew: true  },
      { name: "Pinecone",          isNew: true  },
      { name: "Qdrant",            isNew: true  },
      { name: "OpenAI API",        isNew: false },
      { name: "Claude API",        isNew: true  },
      { name: "Prompt Engineering",isNew: false },
      { name: "MCP Servers",       isNew: true  },
    ],
  },
  {
    icon: "⚙️",
    title: "Backend Engineering",
    badge: null,
    skills: [
      { name: "Python",                  isNew: false },
      { name: "Django",                  isNew: false },
      { name: "Django REST Framework",   isNew: false },
      { name: "FastAPI",                 isNew: false },
      { name: "Celery",                  isNew: false },
      { name: "Redis",                   isNew: false },
      { name: "WebSockets",              isNew: false },
      { name: "REST APIs",               isNew: false },
      { name: "GraphQL",                 isNew: false },
    ],
  },
  {
    icon: "🔊",
    title: "Voice & Multimodal AI",
    badge: "NEW",
    skills: [
      { name: "Whisper (STT)",   isNew: true },
      { name: "Deepgram",        isNew: true },
      { name: "ElevenLabs (TTS)",isNew: true },
      { name: "Voice Agents",    isNew: true },
      { name: "Real-time AI",    isNew: true },
      { name: "n8n Automation",  isNew: true },
      { name: "AI Workflows",    isNew: true },
    ],
  },
  {
    icon: "⚛️",
    title: "Frontend Development",
    badge: null,
    skills: [
      { name: "React.js",    isNew: false },
      { name: "Next.js",     isNew: false },
      { name: "TypeScript",  isNew: false },
      { name: "Redux",       isNew: false },
      { name: "SSR/SSG",     isNew: false },
      { name: "Storybook",   isNew: false },
      { name: "Tailwind CSS",isNew: false },
    ],
  },
  {
    icon: "🏗️",
    title: "Cloud & Infrastructure",
    badge: null,
    skills: [
      { name: "AWS",              isNew: false },
      { name: "GCP",              isNew: false },
      { name: "Docker",           isNew: false },
      { name: "Terraform",        isNew: false },
      { name: "CI/CD",            isNew: false },
      { name: "GitHub Actions",   isNew: false },
      { name: "Microservices",    isNew: false },
      { name: "HIPAA Compliance", isNew: false },
    ],
  },
  {
    icon: "🗄️",
    title: "Databases & Data",
    badge: null,
    skills: [
      { name: "PostgreSQL",     isNew: false },
      { name: "MongoDB",        isNew: false },
      { name: "pgvector",       isNew: true  },
      { name: "ChromaDB",       isNew: true  },
      { name: "Redis",          isNew: false },
      { name: "SQL",            isNew: false },
      { name: "Semantic Search",isNew: true  },
    ],
  },
];

const contactLinks = [
  { icon: "✉️", label: "EMAIL",    value: "hello@arshanaslam.me",          href: "mailto:hello@arshanaslam.me" },
  { icon: "📞", label: "PHONE",    value: "+92 321 754 0974",               href: "tel:+923217540974" },
  { icon: "⚡", label: "GITHUB",   value: "github.com/arshanaslam1",        href: "https://github.com/arshanaslam1" },
  { icon: "💼", label: "LINKEDIN", value: "linkedin.com/in/arshanaslam1",   href: "https://linkedin.com/in/arshanaslam1" },
];

const aboutParas = [
  "I'm an AI engineer based in Lahore, Pakistan with 4+ years of experience building production Python systems and AI products. Since 2023 I've worked full-time and fully remote for DigiPops.TV, a New York startup, where I build LLM agents, an MCP server and recommendation engines for Musey and an OTT film-festival platform. Before that I was a software engineer at Ignicube.",
  "My speciality sits at the intersection where AI meets production software — I don't just prototype, I build systems that handle real load, real data, and real business requirements. From RAG pipelines to multi-agent orchestration to HIPAA-compliant healthcare apps.",
  "I own AI features end to end: the backend, the AI layer and the frontend. I'm open to full-time AI engineering roles, either remote or with relocation to Germany or elsewhere in the EU (I'm EU Blue Card eligible).",
];

export default function About() {
  useReveal();

  useEffect(() => {
    document
      .querySelectorAll(".skills-grid .skill-group")
      .forEach((el, i) => {
        el.style.transitionDelay = `${i * 80}ms`;
      });
  }, []);

  return (
    <>
      <SEO path="/" />
      <Nav />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-grid-bg" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />

        <div className="hero-inner">
          <div className="hero-top">
            <div className="hero-tag hero-anim" style={{ animationDelay: "0s" }}>
              <span className="hero-dot" />
              Open to remote &amp; EU roles · Lahore, Pakistan
            </div>

            <h1 className="hero-h1 hero-anim" style={{ animationDelay: "0.1s" }}>
              Arshan
              <br />
              <em className="hero-serif">Aslam.</em>
            </h1>

            <p className="hero-subtitle hero-anim" style={{ animationDelay: "0.2s" }}>
              AI Engineer &amp; Full-Stack Developer
            </p>

            <p className="hero-desc hero-anim" style={{ animationDelay: "0.3s" }}>
              I build production AI systems: LLM agents, MCP servers, RAG and
              recommendation engines, on Python backends that scale. Python ·
              Django · FastAPI · LangGraph · React.
            </p>

            <div className="hero-ctas hero-anim" style={{ animationDelay: "0.4s" }}>
              <Link to="/experience" className="btn btn-primary">
                View my work →
              </Link>
              <a href="/Arshan-Aslam-CV.pdf" className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                Download CV
              </a>
            </div>
          </div>

          <div className="hero-bottom">
            <div className="scroll-indicator hero-anim" style={{ animationDelay: "0.6s" }}>
              <div className="scroll-line">
                <div className="scroll-scan" />
              </div>
              <span className="scroll-text">SCROLL</span>
            </div>

            <div className="hero-stats hero-anim" style={{ animationDelay: "0.5s" }}>
              {[
                { num: "4+",   label: "years experience" },
                { num: "90%",  label: "test coverage"    },
                { num: "2023", label: "remote with a US team" },
              ].map((s) => (
                <div key={s.label} className="hero-stat">
                  <span className="hero-stat-num">{s.num}</span>
                  <span className="hero-stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── About ────────────────────────────────────────────────── */}
      <section className="section-wrap">
        <div className="section-label reveal">— About</div>
        <h2 className="section-title reveal">
          Engineer who ships
          <br />
          <em
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: "italic",
              color: "var(--accent)",
            }}
          >
            real AI systems.
          </em>
        </h2>

        <div className="about-grid">
          <div className="about-text">
            {aboutParas.map((p, i) => (
              <p key={i} className="about-para reveal">
                {p}
              </p>
            ))}
          </div>

          <div className="about-cards">
            {highlightCards.map((card) => (
              <HighlightCard key={card.title} {...card} />
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── Skills ───────────────────────────────────────────────── */}
      <section className="section-wrap">
        <div className="section-label reveal">— Skills</div>
        <h2 className="section-title reveal">What I work with.</h2>
        <p className="section-sub reveal">
          Core stack plus the AI tooling the market is moving toward.{" "}
          <span style={{ color: "var(--accent2)" }}>Green highlights</span>{" "}
          = recently added.
        </p>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <SkillGroup key={group.title} {...group} />
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* ── Contact ──────────────────────────────────────────────── */}
      <section id="contact" className="section-wrap contact-section">
        <div className="contact-orb contact-orb-1" />
        <div className="contact-orb contact-orb-2" />

        <div className="contact-grid">
          <div className="contact-left">
            <div className="section-label reveal">— Contact</div>
            <h2 className="section-title reveal">
              Let's build something{" "}
              <em
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: "italic",
                  color: "var(--accent)",
                }}
              >
                intelligent.
              </em>
            </h2>
            <p className="section-sub reveal">
              Open to full-time AI engineering roles, remote or with relocation
              to the EU. I also take on a few freelance AI projects.
            </p>
            <a
              href="mailto:hello@arshanaslam.me"
              className="btn btn-primary reveal"
            >
              hello@arshanaslam.me →
            </a>
          </div>

          <div className="contact-right">
            {contactLinks.map((link) => (
              <ContactLink key={link.label} {...link} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
