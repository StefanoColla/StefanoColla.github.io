
import type { ReactNode } from "react";

import {
  FiArrowDown,
  FiArrowLeft,
  FiArrowUpRight,
  FiCheckCircle,
  FiDatabase,
  FiFileText,
  FiGitBranch,
  FiGrid,
  FiLock,
  FiServer,
  FiShield,
} from "react-icons/fi";

import { Link } from "react-router-dom";

import Navbar from "../../../components/Navbar";

// Reutilizamos los estilos del caso de estudio de Febris
// para mantener la misma identidad visual.
import "../Febris/febris.css";

const technologies = [
  "React",
  "TypeScript",
  "Vite",
  "Bootstrap",
  "Supabase",
  "PostgreSQL",
  "Supabase Auth",
];

const engineeringDecisions = [
  {
    number: "01",
    title: "Relational data modeling",
    description:
      "The system uses a relational data model to organize personnel records, administrative areas, programs, medical certificates and related catalogs. This structure supports consistent relationships between institutional entities.",
  },
  {
    number: "02",
    title: "Business rules as part of the system",
    description:
      "Medical certificate workflows incorporate explicit rules for submission deadlines, treatment classification and annual authorization limits. These rules help standardize administrative decisions.",
  },
  {
    number: "03",
    title: "Modular application structure",
    description:
      "The frontend is organized around individual pages and their responsibilities, keeping the interface maintainable as new administrative modules are introduced.",
  },
  {
    number: "04",
    title: "Managed database and authentication services",
    description:
      "Supabase provides the PostgreSQL database platform and the authentication capabilities planned for the system, reducing the need to maintain separate infrastructure for these services.",
  },
];

const results = [
  "Centralized management of institutional information.",
  "Structured medical certificate workflows.",
  "Explicit business rules for administrative processes.",
  "A modular foundation for additional system capabilities.",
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

export default function Prognosis() {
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
                CASE STUDY / 02
              </p>

              <h1>
                Prognosis<span>.</span>
              </h1>

              <h2>
                Administrative information
                <br />
                and workflow management.
              </h2>

              <p className="febris-hero-description">
                A modular institutional information system
                designed to organize administrative data,
                centralize operational workflows and apply
                structured business rules to personnel-related
                processes.
              </p>

              <div className="febris-hero-tags">
                <span className="febris-production-status">
                  <span />
                  Currently in use
                </span>

                <span>Enterprise information system</span>
                <span>Full-stack application</span>
              </div>
            </div>

            <div className="febris-hero-footer">
              <div>
                <span>ROLE</span>
                <strong>System design & development</strong>
              </div>

              <div>
                <span>FRONTEND</span>
                <strong>React / TypeScript</strong>
              </div>

              <div>
                <span>DATABASE</span>
                <strong>Supabase / PostgreSQL</strong>
              </div>

              <div>
                <span>STATUS</span>
                <strong>In use</strong>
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
                Bringing administrative information
                into a structured system.
              </h2>

              <p>
                Prognosis is an institutional information
                system designed to centralize personnel-related
                information and administrative processes in
                a consistent software environment.
              </p>

              <p>
                Its domain includes personnel records,
                organizational areas, programs, medical
                certificates and related administrative
                information. The system is designed to
                organize these entities through a relational
                data model and dedicated application modules.
              </p>

              <div className="febris-visual-panel">
                <div className="febris-visual-topbar">
                  <span>PROGNOSIS / SYSTEM OVERVIEW</span>
                  <span>CONCEPTUAL REPRESENTATION</span>
                </div>

                <div className="febris-visual-content">
                  <div className="febris-document-visual">
                    <div className="febris-document-header">
                      <span>ADMINISTRATIVE RECORD</span>
                      <FiFileText />
                    </div>

                    <div className="febris-document-line long" />
                    <div className="febris-document-line medium" />
                    <div className="febris-document-line short" />

                    <div className="febris-document-footer">
                      <div>
                        <div className="febris-document-line medium" />
                        <span>PERSONNEL INFORMATION</span>
                      </div>

                      <div className="febris-qr-placeholder">
                        <FiGrid />
                      </div>
                    </div>
                  </div>

                  <div className="febris-visual-annotation">
                    <FiDatabase />
                    <strong>Structured information</strong>
                    <span>
                      Related records and administrative workflows
                    </span>
                  </div>
                </div>
              </div>

              <p className="febris-visual-disclaimer">
                Illustrative system concept. This is not an
                actual screenshot of the application.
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
                Managing interconnected information
                and rule-driven administrative processes.
              </h2>

              <p>
                Administrative workflows require information
                about personnel, organizational structures
                and program assignments to remain consistent.
                Medical certificate processing also requires
                applying specific deadlines and authorization
                criteria.
              </p>

              <p>
                The challenge was to bring these processes
                into a structured application, reducing
                fragmentation and making the underlying
                business rules explicit.
              </p>

              <div className="febris-problem-list">
                <div>
                  <span>01</span>
                  <p>Personnel information distributed across related records.</p>
                </div>

                <div>
                  <span>02</span>
                  <p>Administrative workflows with different operational rules.</p>
                </div>

                <div>
                  <span>03</span>
                  <p>Need for consistent tracking of medical certificate processes.</p>
                </div>

                <div>
                  <span>04</span>
                  <p>Need for a maintainable foundation for future modules.</p>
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
                A modular system organized around
                institutional processes.
              </h2>

              <p>
                Prognosis structures its domain into related
                entities and application modules. This makes
                it possible to manage personnel information
                while supporting specific administrative
                workflows.
              </p>

              <div className="febris-workflows">
                <article className="febris-workflow-card">
                  <div className="febris-workflow-icon">
                    <FiDatabase />
                  </div>

                  <span>MODULE A</span>
                  <h3>Personnel management</h3>

                  <ol>
                    <li>Organize personnel records and identification data.</li>
                    <li>Associate records with programs and organizational areas.</li>
                    <li>Track personnel status and related information.</li>
                    <li>Connect records with other administrative entities.</li>
                  </ol>
                </article>

                <article className="febris-workflow-card">
                  <div className="febris-workflow-icon">
                    <FiFileText />
                  </div>

                  <span>MODULE B</span>
                  <h3>Medical certificate management</h3>

                  <ol>
                    <li>Register certificate information and dates.</li>
                    <li>Classify requests according to treatment duration.</li>
                    <li>Apply submission deadlines and annual limits.</li>
                    <li>Record authorization or rejection information.</li>
                  </ol>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* BUSINESS RULES */}
        <section className="febris-section febris-section-alt">
          <div className="container febris-content-grid">
            <div className="febris-section-label">
              <span>04</span>
              <p>BUSINESS RULES</p>
            </div>

            <div className="febris-section-body">
              <h2>
                Translating administrative policies
                into explicit system rules.
              </h2>

              <p>
                One of the central engineering challenges
                is representing institutional criteria as
                consistent application logic. The medical
                certificate workflow includes rules for
                submission deadlines, treatment classification
                and annual authorization limits.
              </p>

              <div className="febris-workflows">
                <article className="febris-workflow-card">
                  <div className="febris-workflow-icon">
                    <FiCheckCircle />
                  </div>

                  <span>SUBMISSION DEADLINE</span>
                  <h3>48 business hours</h3>

                  <p>
                    A certificate is considered submitted
                    on time when it is presented within
                    48 business hours from its issue date.
                  </p>
                </article>

                <article className="febris-workflow-card">
                  <div className="febris-workflow-icon">
                    <FiGrid />
                  </div>

                  <span>TREATMENT CLASSIFICATION</span>
                  <h3>Short / Long treatment</h3>

                  <p>
                    Requests of up to 10 days are classified
                    as Short Treatment. Requests exceeding
                    10 days are classified as Long Treatment.
                  </p>
                </article>

                <article className="febris-workflow-card">
                  <div className="febris-workflow-icon">
                    <FiFileText />
                  </div>

                  <span>SHORT TREATMENT LIMIT</span>
                  <h3>35 days per year</h3>

                  <p>
                    The annual authorization limit for
                    Short Treatment is 35 days. Once
                    the limit is reached, additional
                    requests cannot be authorized
                    under this category.
                  </p>
                </article>

                <article className="febris-workflow-card">
                  <div className="febris-workflow-icon">
                    <FiShield />
                  </div>

                  <span>LONG TREATMENT LIMIT</span>
                  <h3>140 days per year</h3>

                  <p>
                    The annual Long Treatment limit is
                    140 days. When this limit is exceeded,
                    a medical file is required according
                    to the defined administrative rules.
                  </p>
                </article>
              </div>

              <p className="febris-visual-disclaimer">
                These rules describe the defined business
                criteria for the system; their application
                depends on the corresponding workflow and
                authorization process.
              </p>
            </div>
          </div>
        </section>

        {/* ARCHITECTURE */}
        <section className="febris-section">
          <div className="container febris-content-grid">
            <div className="febris-section-label">
              <span>05</span>
              <p>ARCHITECTURE</p>
            </div>

            <div className="febris-section-body">
              <h2>
                A web application connected to a
                relational data platform.
              </h2>

              <p>
                The frontend is built with React and
                TypeScript, while Supabase provides the
                PostgreSQL database platform and
                authentication capabilities.
              </p>

              <div className="febris-architecture">
                <div className="febris-architecture-heading">
                  <span>SYSTEM COMPONENTS</span>
                  <span>CONCEPTUAL ARCHITECTURE</span>
                </div>

                <div className="febris-architecture-start">
                  <FiGitBranch />
                  <div>
                    <strong>Administrative application</strong>
                    <span>Personnel and certificate workflows</span>
                  </div>
                </div>

                <div className="febris-architecture-connector">
                  <FiArrowDown />
                </div>

                <ArchitectureNode
                  icon={<FiGrid />}
                  title="React + TypeScript"
                  description="Frontend interface and application logic"
                />

                <div className="febris-architecture-connector">
                  <FiArrowDown />
                </div>

                <ArchitectureNode
                  icon={<FiServer />}
                  title="Supabase"
                  description="Managed backend platform and service integration"
                />

                <div className="febris-architecture-connector">
                  <FiArrowDown />
                </div>

                <div className="febris-architecture-branches">
                  <div className="febris-architecture-branch">
                    <ArchitectureNode
                      icon={<FiDatabase />}
                      title="PostgreSQL"
                      description="Relational data persistence"
                    />

                    <div className="febris-architecture-connector">
                      <FiArrowDown />
                    </div>

                    <ArchitectureNode
                      icon={<FiGrid />}
                      title="Domain entities"
                      description="Personnel, certificates and related catalogs"
                    />
                  </div>

                  <div className="febris-architecture-branch">
                    <ArchitectureNode
                      icon={<FiLock />}
                      title="Supabase Auth"
                      description="Authentication service"
                    />

                    <div className="febris-architecture-connector">
                      <FiArrowDown />
                    </div>

                    <ArchitectureNode
                      icon={<FiShield />}
                      title="Access management"
                      description="Authentication and application access layer"
                    />
                  </div>
                </div>

                <div className="febris-architecture-note">
                  <FiLock />
                  <span>
                    Conceptual architecture. It represents
                    the main technologies and responsibilities,
                    not every internal service or deployment detail.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ENGINEERING DECISIONS */}
        <section className="febris-section febris-section-alt">
          <div className="container febris-content-grid">
            <div className="febris-section-label">
              <span>06</span>
              <p>ENGINEERING DECISIONS</p>
            </div>

            <div className="febris-section-body">
              <h2>
                Designing around data consistency,
                maintainability and business logic.
              </h2>

              <p>
                The project combines domain modeling,
                application structure and institutional
                rules. Its design focuses on keeping
                administrative information organized
                and making the system extensible.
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
        <section className="febris-section">
          <div className="container febris-content-grid">
            <div className="febris-section-label">
              <span>07</span>
              <p>TECHNOLOGY STACK</p>
            </div>

            <div className="febris-section-body">
              <h2>
                A modern stack for a modular
                administrative application.
              </h2>

              <p>
                The selected technologies support a typed
                frontend, reusable interface components,
                relational data management and managed
                backend services.
              </p>

              <div className="febris-tech-list">
                {technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* RESULTS */}
        <section className="febris-section febris-section-alt">
          <div className="container febris-content-grid">
            <div className="febris-section-label">
              <span>08</span>
              <p>RESULTS & IMPACT</p>
            </div>

            <div className="febris-section-body">
              <h2>
                A structured foundation for
                institutional information management.
              </h2>

              <p>
                Prognosis is in use as part of an institutional
                software environment. Its development establishes
                a structured foundation for personnel information,
                medical certificate workflows and additional
                administrative capabilities.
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
                Quantitative impact metrics are not published
                because verified measurements are not currently
                available for this case study.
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
                Institutional context. Responsible documentation.
              </h2>

              <p>
                This case study excludes source code,
                credentials, personal information and
                confidential institutional records.
                The project is presented under a public
                reference name, and all visual diagrams
                are illustrative representations prepared
                for technical presentation.
              </p>
            </div>
          </div>
        </section>

        {/* PROJECT FOOTER */}
        <section className="febris-next-project">
          <div className="container">
            <span>NEXT STEP</span>

            <h2>More systems. More engineering.</h2>

            <Link to="/#projects">
              Explore other projects <FiArrowUpRight />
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
