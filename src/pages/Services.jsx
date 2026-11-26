import React, { useEffect } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import ServiceCard from "../components/ServiceCard";
import { useReveal } from "../hooks/useReveal";
import "./Services.css";

const services = [
  {
    number: "01",
    title: "Prototype → Production",
    price: "AI features that ship",
    description:
      "I take an AI idea from a working prototype to a production feature: agent or RAG design, the API and data layer underneath, and the UI on top.",
    features: [
      "LangGraph agents & tool calling",
      "RAG and semantic search",
      "Django / FastAPI services",
      "React / Next.js frontends",
    ],
    featured: false,
  },
  {
    number: "02",
    title: "Observable, Tested AI",
    price: "Quality built in",
    description:
      "LLM features are traced and monitored from day one, and the services around them are tested and reviewed like any other production code.",
    features: [
      "Langfuse tracing & monitoring",
      "90%+ test coverage on owned services",
      "Code review & mentoring",
      "HIPAA-ready design when needed",
    ],
    featured: true,
  },
  {
    number: "03",
    title: "Platform & Infrastructure",
    price: "Built to scale",
    description:
      "Background pipelines, real-time features and cloud deployments that keep AI products fast and reliable.",
    features: [
      "Celery / Redis pipelines",
      "WebSockets & real-time feeds",
      "AWS & GCP with Terraform",
      "CI/CD with GitHub Actions",
    ],
    featured: false,
  },
];

export default function Services() {
  useReveal();

  useEffect(() => {
    document
      .querySelectorAll(".services-grid .service-card")
      .forEach((el, i) => {
        el.style.transitionDelay = `${i * 80}ms`;
      });
  }, []);

  return (
    <>
      <SEO
        title="How I Work"
        description="How Arshan Aslam works as an AI engineer: shipping LLM agents and RAG features to production, with Langfuse tracing, tests and solid infrastructure."
        path="/services"
      />
      <Nav />

      <div className="svc-page">
        <section className="section-wrap">
          <div className="section-label reveal">— How I work</div>
          <h2 className="section-title reveal">What I bring to a team.</h2>
          <p className="section-sub reveal">
            AI features from prototype to production, with tracing and
            testing built in.
          </p>

          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>

          <div className="svc-cta reveal">
            <p className="svc-cta-text">
              Hiring for an AI or backend role? I'd like to hear about it.
            </p>
            <a href="mailto:hello@arshanaslam.me" className="btn btn-primary">
              hello@arshanaslam.me →
            </a>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
