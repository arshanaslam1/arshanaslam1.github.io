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
    title: "AI Integration Sprint",
    price: "$1,500 – $3,000",
    description:
      "Proof-of-concept AI feature added to your existing product. RAG chatbot, document Q&A, intelligent search, or AI assistant — deployed in 2 weeks.",
    features: [
      "Working RAG or chatbot system",
      "Deployed to your cloud (AWS/GCP)",
      "2 revision rounds",
      "Basic evaluation harness",
    ],
    featured: false,
  },
  {
    number: "02 · Most popular",
    title: "Full AI Feature Build",
    price: "$4,000 – $10,000",
    description:
      "Production-grade AI feature: multi-agent workflow, voice assistant, or complete AI integration across backend + API + frontend. 4–6 weeks.",
    features: [
      "Full stack: backend + AI + UI",
      "LangSmith monitoring + eval",
      "API documentation + handover",
      "HIPAA-ready if needed",
    ],
    featured: true,
  },
  {
    number: "03",
    title: "Ongoing AI Retainer",
    price: "$2,500 / month",
    description:
      "Monthly AI engineering support: new features, model updates, prompt tuning, evaluation, and monitoring. For teams that want consistent AI velocity.",
    features: [
      "Monthly feature development",
      "Monitoring & evaluation",
      "Model upgrade management",
      "Weekly check-ins",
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
        title="Services — Freelance AI Engineering"
        description="Hire Arshan Aslam for freelance AI engineering. RAG chatbots, multi-agent workflows, voice assistants, and full AI feature builds. Starting at $1,500."
        path="/services"
      />
      <Nav />

      <div className="svc-page">
        <section className="section-wrap">
          <div className="section-label reveal">— Services</div>
          <h2 className="section-title reveal">What I offer.</h2>
          <p className="section-sub reveal">
            Available for freelance projects, retainers, and consulting
            engagements.
          </p>

          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>

          <div className="svc-cta reveal">
            <p className="svc-cta-text">
              Not sure which fits? Send me a message and we'll figure it out.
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
