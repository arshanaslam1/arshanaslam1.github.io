import React from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import ProjectCard from "../components/ProjectCard";
import { useReveal } from "../hooks/useReveal";
import "./Experience.css";

const jobs = [
  {
    period: "Jan 2023 – Present",
    company: "DigiPops.TV",
    location: "New York, USA · Remote (full-time)",
    badge: "Full Stack Software Engineer",
    stack: [
      "Python", "Django", "DRF", "FastAPI", "LangChain", "LangGraph", "Langfuse", "MCP",
      "OpenAI / Claude APIs", "React.js", "Next.js", "Redis", "Celery",
      "PostgreSQL", "AWS", "GCP", "Terraform",
    ],
    title: "AI Products & Streaming Platforms",
    projects: [
      {
        name: "AI Coach — standalone AI coaching product",
        description:
          "Shipped AI Coach, a standalone AI coaching product (separate from Musey). At its core is a tool-using LLM agent (LangGraph, OpenAI/Claude APIs) that gives each user personalised guidance based on their goals, progress and activity. Traced and monitored with Langfuse.",
        tags: ["LLM Agents", "LangGraph", "Langfuse", "Tool Use", "OpenAI", "Claude", "Python"],
        dotColor: "green",
      },
      {
        name: "Musey — Adaptive AI Tour",
        description:
          "Designed and built AI Tour, an AI-guided onboarding experience that uses adaptive learning to change its steps and content based on each user's behaviour and progress.",
        tags: ["Adaptive Learning", "Personalisation", "React", "Django"],
        dotColor: "green",
      },
      {
        name: "Musey — MCP Server",
        description:
          "Built a Model Context Protocol (MCP) server that exposes Musey's data and actions as tools, so AI assistants and agents can work with the platform directly.",
        tags: ["MCP", "AI Agents", "Python", "APIs"],
        dotColor: "green",
      },
      {
        name: "Musey — Recommendations & Real-Time Feeds",
        description:
          "Built the recommendation engine behind personalised creator feeds, plus real-time activity feeds, notifications and live updates using WebSockets and Redis.",
        tags: ["Recommendation Systems", "WebSockets", "Redis", "Django", "React"],
        dotColor: "blue",
      },
      {
        name: "OTT Film Festival & Streaming Platform",
        description:
          "Built a collaborative-filtering recommendation engine for personalised film suggestions, tuned against clicks, watch time, ratings and audience votes. Built the Django REST Framework and PostgreSQL backend for film submission and curation workflows, with Celery and Redis pipelines running thousands of background jobs a day for video processing and notifications. Added Next.js SSR for SEO, built a shared React component library in Storybook, and kept 90%+ test coverage. Deployed on AWS and GCP with Docker and Terraform.",
        tags: ["Recommendation Systems", "Django REST", "PostgreSQL", "Celery", "Redis", "Next.js", "Storybook", "AWS", "Terraform"],
        dotColor: "blue",
      },
    ],
  },
  {
    period: "Jun 2022 – Jan 2023",
    company: "Ignicube",
    location: "Lahore, Pakistan",
    badge: "Software Engineer",
    stack: [
      "Python", "Django", "DRF", "React.js", "Next.js",
      "PostgreSQL", "MongoDB", "Vector Search", "Docker", "CI/CD", "AWS", "GCP",
    ],
    title: "AI-Powered Apps & Compliant Platforms",
    projects: [
      {
        name: "Internal AI Assistant for Operations",
        description:
          "Built an internal AI assistant platform that answers questions over business documents using vector search, with summarisation and task-routing pipelines for operations teams.",
        tags: ["Semantic Search", "Python", "Django"],
        dotColor: "green",
      },
      {
        name: "Healthcare Web App (HIPAA & FERPA requirements)",
        description:
          "Built a secure patient engagement system with audit logging, granular access control and encrypted data flows to meet HIPAA and FERPA requirements. React/Next.js frontend on Django microservices.",
        tags: ["Django", "React", "HIPAA", "FERPA", "Microservices", "Audit Logging"],
        dotColor: "amber",
      },
      {
        name: "Sapphire & Enterprise E-commerce",
        description:
          "Built listing discovery, search and map-based filtering for an SEO-optimised real-estate marketplace, and did caching and page-speed work for a high-traffic e-commerce platform.",
        tags: ["Next.js", "PostgreSQL", "MongoDB", "GCP", "SEO"],
        dotColor: "blue",
      },
    ],
  },
];

export default function Experience() {
  useReveal();

  return (
    <>
      <SEO
        title="Experience"
        description="Arshan Aslam's work history — LLM agents, an MCP server and adaptive AI onboarding for Musey, recommendation engines and an OTT streaming platform at DigiPops.TV, and healthcare software built to HIPAA requirements at Ignicube."
        path="/experience"
      />
      <Nav />

      <div className="exp-page">
        <section className="section-wrap">
          <div className="section-label reveal">— Experience</div>
          <h2 className="section-title reveal">Where I've worked.</h2>

          <div className="timeline">
            {jobs.map((job) => (
              <div key={job.company} className="timeline-entry reveal">
                <div className="job-meta">
                  <div className="job-period">{job.period}</div>
                  <div className="job-company">{job.company}</div>
                  <div className="job-location">{job.location}</div>
                  <span className="job-badge">{job.badge}</span>
                  <div className="job-stack">
                    {job.stack.map((s) => (
                      <span key={s} className="stack-tag">{s}</span>
                    ))}
                  </div>
                </div>

                <div className="job-body">
                  <h3 className="job-title">{job.title}</h3>
                  <div className="job-projects">
                    {job.projects.map((project) => (
                      <ProjectCard
                        key={project.name}
                        title={project.name}
                        description={project.description}
                        tags={project.tags}
                        dotColor={project.dotColor}
                      />
                    ))}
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
