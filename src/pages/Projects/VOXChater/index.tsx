
import type { ReactNode } from "react";

import {
  FiArrowDown,
  FiArrowLeft,
  FiArrowUpRight,
  FiBell,
  FiCheckCircle,
  FiDatabase,
  FiGitBranch,
  FiLock,
  FiMessageSquare,
  FiRadio,
  FiServer,
  FiShield,
  FiSmartphone,
  FiVolume2,
  FiWifi,
} from "react-icons/fi";

import { Link } from "react-router-dom";

import Navbar from "../../../components/Navbar";
import "../Febris/febris.css";

const technologies = [
  "Kotlin",
  "Android",
  "Python",
  "FastAPI",
  "WebSocket",
  "PostgreSQL",
  "ntfy",
  "UnifiedPush",
  "Firebase Cloud Messaging",
];

const engineeringDecisions = [
  {
    number: "01",
    title: "Self-hosted organizational architecture",
    description:
      "The platform is designed to be installed and operated independently by each organization. This approach gives organizations control over their communication infrastructure and deployment environment.",
  },
  {
    number: "02",
    title: "Real-time communication",
    description:
      "WebSocket provides the communication channel for real-time interactions between the Android client and the backend, supporting a responsive messaging experience.",
  },
  {
    number: "03",
    title: "Decoupled notification delivery",
    description:
      "ntfy and UnifiedPush are the primary notification approach. Firebase Cloud Messaging is retained as a configurable alternative, allowing notification delivery to adapt to different deployment environments.",
  },
  {
    number: "04",
    title: "Dedicated backend and data layer",
    description:
      "FastAPI provides the backend application layer, while PostgreSQL is the target relational database for the self-hosted architecture.",
  },
  {
    number: "05",
    title: "Voice-oriented interaction",
    description:
      "The project explores voice messages and text-to-speech with a radio-style audio effect, extending communication beyond conventional text messaging.",
  },
];

const results = [
  "Defined a self-hosted architecture for organizational deployment.",
  "Established FastAPI as the backend technology.",
  "Designed real-time communication around WebSocket.",
  "Selected ntfy and UnifiedPush as the primary notification approach.",
  "Kept FCM as an optional notification provider.",
  "Continued development of voice and text-to-speech interactions.",
];

function ArchitectureNode({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="febris-architecture-node">
      <div className="febris-architecture-icon">{icon}</div>

      <div>
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function VOXChater() {
  return (
    <>
      <Navbar />

      <main className="febris-page">
        {/* PROJECT HERO */}
        <section className="febris-hero">
          <div className="container">
            <Link to="/#projects" className="febris-back-link">
              <FiArrowLeft />
              Back to projects
            </Link>

            <div className="febris-hero-content">
              <p className="febris-eyebrow">
                CASE STUDY / 04
              </p>

              <h1>
                VOXChater<span>.</span>
              </h1>

              <h2>
                Self-hosted communication
                <br />
                and voice interaction.
              </h2>

              <p className="febris-hero-description">
                A communication platform in development,
                designed for organizations that need
                control over their messaging infrastructure,
                real-time interactions, notifications
                and voice-based communication.
              </p>

              <div className="febris-hero-tags">
                <span className="febris-production-status">
                  <span />
                  In development
                </span>

                <span>Communication infrastructure</span>
                <span>Android / Backend</span>
              </div>
            </div>

            <div className="febris-hero-footer">
              <div>
                <span>ROLE</span>
                <strong>Architecture & development</strong>
              </div>

              <div>
                <span>CLIENT</span>
                <strong>Android / Kotlin</strong>
              </div>

              <div>
                <span>BACKEND</span>
                <strong>Python / FastAPI</strong>
              </div>

              <div>
                <span>STATUS</span>
                <strong>In development</strong>
              </div>
            </div>
          </div>
        </section>

        {/* OVERVIEW */}
        <section className="febris-section">
          <div className="container febris-content-grid">
            <div className="febris-section-label">
              <span>01</span>
              <p>OVERVIEW</p>
            </div>

            <div className="febris-section-body">
              <h2>
                Communication infrastructure
                designed around organizational autonomy.
              </h2>

              <p>
                VOXChater is a communication platform
                designed to be installed and operated
                independently by each organization.
                Its goal is to provide an environment
                for direct messaging, notifications
                and voice-oriented interactions.
              </p>

              <p>
                The architecture combines a native Android
                client with a dedicated backend. Real-time
                communication, notification delivery
                and voice features are treated as distinct
                capabilities within the platform.
              </p>

              <div className="febris-visual-panel">
                <div className="febris-visual-topbar">
                  <span>VOXCHATER / COMMUNICATION PLATFORM</span>
                  <span>CONCEPTUAL REPRESENTATION</span>
                </div>

                <div className="febris-visual-content">
                  <div className="febris-document-visual">
                    <div className="febris-document-header">
                      <span>COMMUNICATION SESSION</span>
                      <FiMessageSquare />
                    </div>

                    <div className="febris-document-line long" />
                    <div className="febris-document-line medium" />
                    <div className="febris-document-line short" />

                    <div className="febris-document-footer">
                      <div>
                        <div className="febris-document-line medium" />
                        <span>REAL-TIME INTERACTION</span>
                      </div>

                      <div className="febris-qr-placeholder">
                        <FiRadio />
                      </div>
                    </div>
                  </div>

                  <div className="febris-visual-annotation">
                    <FiWifi />
                    <strong>Connected communication</strong>
                    <span>
                      Messaging, notifications and voice interaction
                    </span>
                  </div>
                </div>
              </div>

              <p className="febris-visual-disclaimer">
                Illustrative platform concept. This is not
                an actual screenshot of the application.
              </p>
            </div>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="febris-section febris-section-alt">
          <div className="container febris-content-grid">
            <div className="febris-section-label">
              <span>02</span>
              <p>THE PROBLEM</p>
            </div>

            <div className="febris-section-body">
              <h2>
                Providing communication tools
                without depending on a single hosted provider.
              </h2>

              <p>
                Organizations may need direct communication
                between their members while retaining control
                over the infrastructure that handles their
                messages and notifications.
              </p>

              <p>
                A communication platform must also address
                more than message exchange: it needs a reliable
                real-time channel, a notification mechanism
                and an architecture that can operate within
                different organizational environments.
              </p>

              <div className="febris-problem-list">
                <div>
                  <span>01</span>
                  <p>Dependence on external communication platforms and providers.</p>
                </div>

                <div>
                  <span>02</span>
                  <p>Need for organizational control over deployment and infrastructure.</p>
                </div>

                <div>
                  <span>03</span>
                  <p>Need to coordinate real-time messaging and push notifications.</p>
                </div>

                <div>
                  <span>04</span>
                  <p>Need to support voice-based interactions alongside text messaging.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SOLUTION */}
        <section className="febris-section">
          <div className="container febris-content-grid">
            <div className="febris-section-label">
              <span>03</span>
              <p>THE SOLUTION</p>
            </div>

            <div className="febris-section-body">
              <h2>
                A modular communication platform
                with independent infrastructure.
              </h2>

              <p>
                VOXChater separates the Android client,
                backend communication services and
                notification delivery mechanisms.
                Each organization can operate its own
                installation, while the client communicates
                with the corresponding backend.
              </p>

              <div className="febris-workflows">
                <article className="febris-workflow-card">
                  <div className="febris-workflow-icon">
                    <FiMessageSquare />
                  </div>

                  <span>CAPABILITY A</span>
                  <h3>Messaging & real-time communication</h3>

                  <ol>
                    <li>Android client provides the user interface.</li>
                    <li>FastAPI handles backend application responsibilities.</li>
                    <li>WebSocket supports real-time communication.</li>
                    <li>PostgreSQL is the target data persistence layer.</li>
                  </ol>
                </article>

                <article className="febris-workflow-card">
                  <div className="febris-workflow-icon">
                    <FiBell />
                  </div>

                  <span>CAPABILITY B</span>
                  <h3>Notifications & voice interaction</h3>

                  <ol>
                    <li>ntfy and UnifiedPush form the primary notification approach.</li>
                    <li>FCM remains available as a configurable alternative.</li>
                    <li>Notification events complement real-time communication.</li>
                    <li>Voice messages and radio-style TTS extend the interaction model.</li>
                  </ol>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* ARCHITECTURE */}
        <section className="febris-section febris-section-alt">
          <div className="container febris-content-grid">
            <div className="febris-section-label">
              <span>04</span>
              <p>ARCHITECTURE</p>
            </div>

            <div className="febris-section-body">
              <h2>
                A self-hosted backend connected
                to native mobile clients.
              </h2>

              <p>
                The target architecture uses an Android
                application built with Kotlin and a
                self-hosted FastAPI backend. WebSocket
                provides real-time communication,
                while PostgreSQL is the intended
                relational data platform.
              </p>

              <div className="febris-architecture">
                <div className="febris-architecture-heading">
                  <span>SYSTEM COMPONENTS</span>
                  <span>TARGET ARCHITECTURE</span>
                </div>

                <div className="febris-architecture-start">
                  <FiSmartphone />
                  <div>
                    <strong>Android client</strong>
                    <span>Kotlin application installed on user devices</span>
                  </div>
                </div>

                <div className="febris-architecture-connector">
                  <FiArrowDown />
                </div>

                <ArchitectureNode
                  icon={<FiWifi />}
                  title="WebSocket"
                  description="Real-time communication channel"
                />

                <div className="febris-architecture-connector">
                  <FiArrowDown />
                </div>

                <ArchitectureNode
                  icon={<FiServer />}
                  title="FastAPI backend"
                  description="Self-hosted application services and communication logic"
                />

                <div className="febris-architecture-connector">
                  <FiArrowDown />
                </div>

                <div className="febris-architecture-branches">
                  <div className="febris-architecture-branch">
                    <ArchitectureNode
                      icon={<FiDatabase />}
                      title="PostgreSQL"
                      description="Target relational data persistence"
                    />

                    <div className="febris-architecture-connector">
                      <FiArrowDown />
                    </div>

                    <ArchitectureNode
                      icon={<FiMessageSquare />}
                      title="Messaging data"
                      description="Conversations and communication records"
                    />
                  </div>

                  <div className="febris-architecture-branch">
                    <ArchitectureNode
                      icon={<FiBell />}
                      title="Notification services"
                      description="ntfy / UnifiedPush as primary approach"
                    />

                    <div className="febris-architecture-connector">
                      <FiArrowDown />
                    </div>

                    <ArchitectureNode
                      icon={<FiGitBranch />}
                      title="FCM alternative"
                      description="Optional configurable notification provider"
                    />
                  </div>
                </div>

                <div className="febris-architecture-note">
                  <FiLock />
                  <span>
                    This diagram describes the target architecture.
                    Some components and integrations remain under
                    development and are not presented as a completed
                    production deployment.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NOTIFICATIONS */}
        <section className="febris-section">
          <div className="container febris-content-grid">
            <div className="febris-section-label">
              <span>05</span>
              <p>NOTIFICATION STRATEGY</p>
            </div>

            <div className="febris-section-body">
              <h2>
                Keeping notification delivery
                configurable and independent.
              </h2>

              <p>
                Notification delivery is treated as a
                separate architectural responsibility.
                The primary approach combines ntfy with
                UnifiedPush, while Firebase Cloud Messaging
                remains an optional provider.
              </p>

              <div className="febris-workflows">
                <article className="febris-workflow-card">
                  <div className="febris-workflow-icon">
                    <FiBell />
                  </div>

                  <span>PRIMARY APPROACH</span>
                  <h3>ntfy + UnifiedPush</h3>

                  <p>
                    A notification approach intended to
                    reduce dependence on a single proprietary
                    push delivery ecosystem.
                  </p>
                </article>

                <article className="febris-workflow-card">
                  <div className="febris-workflow-icon">
                    <FiGitBranch />
                  </div>

                  <span>ALTERNATIVE PROVIDER</span>
                  <h3>Firebase Cloud Messaging</h3>

                  <p>
                    Retained as an optional, configurable
                    alternative for environments where
                    this delivery mechanism is appropriate.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* VOICE */}
        <section className="febris-section febris-section-alt">
          <div className="container febris-content-grid">
            <div className="febris-section-label">
              <span>06</span>
              <p>VOICE INTERACTION</p>
            </div>

            <div className="febris-section-body">
              <h2>
                Extending messaging with
                voice and text-to-speech.
              </h2>

              <p>
                VOXChater also explores voice-oriented
                interaction. The project includes work
                on text-to-speech output with a radio-style
                audio effect, alongside its messaging
                and notification capabilities.
              </p>

              <div className="febris-visual-panel">
                <div className="febris-visual-topbar">
                  <span>VOICE / AUDIO EXPERIENCE</span>
                  <span>CONCEPTUAL REPRESENTATION</span>
                </div>

                <div className="febris-visual-content">
                  <div className="febris-visual-annotation">
                    <FiVolume2 />
                    <strong>Text-to-speech</strong>
                    <span>Speech output for message content</span>
                  </div>

                  <div className="febris-visual-annotation">
                    <FiRadio />
                    <strong>Radio-style effect</strong>
                    <span>Audio processing for a radio-inspired voice experience</span>
                  </div>
                </div>
              </div>

              <p className="febris-visual-disclaimer">
                Conceptual representation of the intended
                voice interaction experience.
              </p>
            </div>
          </div>
        </section>

        {/* ENGINEERING DECISIONS */}
        <section className="febris-section">
          <div className="container febris-content-grid">
            <div className="febris-section-label">
              <span>07</span>
              <p>ENGINEERING DECISIONS</p>
            </div>

            <div className="febris-section-body">
              <h2>
                Designing for autonomy,
                interoperability and extensibility.
              </h2>

              <p>
                The architecture prioritizes independent
                deployment, separation of communication
                responsibilities and configurable
                notification delivery.
              </p>

              <div className="febris-decisions">
                {engineeringDecisions.map((decision) => (
                  <article
                    className="febris-decision"
                    key={decision.number}
                  >
                    <span>{decision.number}</span>

                    <div>
                      <h3>{decision.title}</h3>
                      <p>{decision.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TECHNOLOGIES */}
        <section className="febris-section febris-section-alt">
          <div className="container febris-content-grid">
            <div className="febris-section-label">
              <span>08</span>
              <p>TECHNOLOGY STACK</p>
            </div>

            <div className="febris-section-body">
              <h2>
                Mobile development,
                backend services and messaging infrastructure.
              </h2>

              <p>
                The selected technologies support a native
                Android client, an independent backend,
                real-time communication and configurable
                notification delivery.
              </p>

              <div className="febris-tech-list">
                {technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <p className="febris-visual-disclaimer">
                PostgreSQL represents the target database
                architecture. Firebase belongs to the
                earlier prototype and is not presented
                as the primary notification architecture.
              </p>
            </div>
          </div>
        </section>

        {/* RESULTS */}
        <section className="febris-section">
          <div className="container febris-content-grid">
            <div className="febris-section-label">
              <span>09</span>
              <p>PROGRESS & DIRECTION</p>
            </div>

            <div className="febris-section-body">
              <h2>
                An evolving architecture for
                organization-controlled communication.
              </h2>

              <p>
                VOXChater is under development. Its
                architectural direction establishes
                the main components and integration
                strategy for a self-hosted communication
                platform.
              </p>

              <div className="febris-results">
                {results.map((result) => (
                  <div key={result}>
                    <FiCheckCircle />
                    <span>{result}</span>
                  </div>
                ))}
              </div>

              <p className="febris-results-note">
                These points describe architectural decisions
                and development direction, not a claim that
                every component is already implemented
                or deployed.
              </p>
            </div>
          </div>
        </section>

        {/* CONFIDENTIALITY */}
        <section className="febris-confidentiality">
          <div className="container">
            <div className="febris-confidentiality-icon">
              <FiShield />
            </div>

            <div>
              <h2>
                Architecture in progress. Transparent documentation.
              </h2>

              <p>
                This case study describes the project's
                architecture and technical direction.
                It distinguishes the initial prototype
                from the target design and does not
                represent unfinished integrations as
                completed production capabilities.
                All diagrams are illustrative representations.
              </p>
            </div>
          </div>
        </section>

        {/* PROJECT FOOTER */}
        <section className="febris-next-project">
          <div className="container">
            <span>PROJECT OVERVIEW</span>

            <h2>Engineering across different domains.</h2>

            <Link to="/#projects">
              Explore all projects <FiArrowUpRight />
            </Link>

            <Link
              to="/#contact"
              className="febris-contact-link"
            >
              Get in touch
            </Link>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} Stefano Colla Vergara
          </span>
          <span>Designed & developed with purpose.</span>
        </div>
      </footer>
    </>
  );
}
