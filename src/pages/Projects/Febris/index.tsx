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

import type { ReactNode } from "react";

import { Link } from "react-router-dom";

import Navbar from "../../../components/Navbar";
import "./febris.css";

const technologies = [
  "Node.js",
  "Express",
  "JavaScript",
  "Excel",
  "Supabase",
  "PDFKit",
  "QRCode",
];

const engineeringDecisions = [
  {
    number: "01",
    title: "Integration with existing data",
    description:
      "The application uses an existing Excel-based institutional data source instead of requiring an immediate migration of the original information into a new database.",
  },
  {
    number: "02",
    title: "Automated document generation",
    description:
      "PDFKit and QRCode are used to generate institutional documents and embed a verification code into the resulting document.",
  },
  {
    number: "03",
    title: "Independent verification records",
    description:
      "Supabase provides the persistence layer used by the QR verification workflow, separating verification records from the original institutional data source.",
  },
  {
    number: "04",
    title: "Practical deployment and maintenance",
    description:
      "The system is built around a lightweight Node.js backend, allowing it to be deployed and maintained without introducing unnecessary infrastructure complexity.",
  },
];

const results = [
  "Automated generation of institutional documents.",
  "QR-based document verification.",
  "Integration with an existing institutional data source.",
  "A deployed system currently used in an institutional environment.",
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

export default function Febris() {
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
                CASE STUDY / 01
              </p>

              <h1>Febris<span>.</span></h1>

              <h2>
                Institutional document generation
                <br />
                and digital verification.
              </h2>

              <p className="febris-hero-description">
                A software solution designed to automate
                institutional document workflows and provide
                a practical way to verify document authenticity
                through QR codes.
              </p>

              <div className="febris-hero-tags">
                <span className="febris-production-status">
                  <span />
                  Currently in use
                </span>

                <span>Institutional software</span>
                <span>Full-stack system</span>
              </div>
            </div>

            <div className="febris-hero-footer">
              <div>
                <span>ROLE</span>
                <strong>Software design & development</strong>
              </div>

              <div>
                <span>BACKEND</span>
                <strong>Node.js / Express</strong>
              </div>

              <div>
                <span>VERIFICATION</span>
                <strong>QR / Supabase</strong>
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
                Making institutional document workflows
                more reliable.
              </h2>

              <p>
                Febris is an institutional application developed
                to simplify the generation of official documents
                and introduce a digital verification mechanism.
              </p>

              <p>
                The system connects an existing source of
                institutional information with automated PDF
                generation and QR-based verification records.
                This creates a workflow in which documents can
                be generated and subsequently checked through
                a verification interface.
              </p>

              <div className="febris-visual-panel">
                <div className="febris-visual-topbar">
                  <span>FEBRIS / SYSTEM OVERVIEW</span>
                  <span>CONCEPTUAL REPRESENTATION</span>
                </div>

                <div className="febris-visual-content">
                  <div className="febris-document-visual">
                    <div className="febris-document-header">
                      <span>INSTITUTIONAL DOCUMENT</span>
                      <FiFileText />
                    </div>

                    <div className="febris-document-line long" />
                    <div className="febris-document-line medium" />
                    <div className="febris-document-line short" />

                    <div className="febris-document-footer">
                      <div>
                        <div className="febris-document-line medium" />
                        <span>AUTHORIZED SIGNATURE</span>
                      </div>

                      <div className="febris-qr-placeholder">
                        <FiGrid />
                      </div>
                    </div>
                  </div>

                  <div className="febris-visual-annotation">
                    <FiShield />
                    <strong>Digital verification</strong>
                    <span>
                      QR-based authenticity check
                    </span>
                  </div>
                </div>
              </div>

              <p className="febris-visual-disclaimer">
                Illustrative interface concept. This is not an
                actual screenshot of the production application.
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
                Reducing repetitive work and improving
                document verification.
              </h2>

              <p>
                Institutional document workflows often depend
                on existing datasets, repetitive administrative
                tasks and manual verification procedures.
              </p>

              <p>
                The challenge was to build a solution that could
                work with the available institutional information,
                automate document preparation and provide a
                verification mechanism without unnecessarily
                replacing the existing data infrastructure.
              </p>

              <div className="febris-problem-list">
                <div>
                  <span>01</span>
                  <p>Repetitive document preparation tasks.</p>
                </div>

                <div>
                  <span>02</span>
                  <p>Dependence on existing institutional data.</p>
                </div>

                <div>
                  <span>03</span>
                  <p>Need for a practical document verification process.</p>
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
                One application. Two connected workflows.
              </h2>

              <p>
                Febris brings document generation and digital
                verification together through a backend that
                coordinates data retrieval, PDF creation and
                verification records.
              </p>

              <div className="febris-workflows">
                <article className="febris-workflow-card">
                  <div className="febris-workflow-icon">
                    <FiFileText />
                  </div>

                  <span>WORKFLOW A</span>
                  <h3>Document generation</h3>

                  <ol>
                    <li>Retrieve the required institutional information.</li>
                    <li>Process the document data.</li>
                    <li>Generate the PDF document.</li>
                    <li>Generate and embed its QR verification code.</li>
                  </ol>
                </article>

                <article className="febris-workflow-card">
                  <div className="febris-workflow-icon">
                    <FiGrid />
                  </div>

                  <span>WORKFLOW B</span>
                  <h3>Document verification</h3>

                  <ol>
                    <li>Read the QR code from the document.</li>
                    <li>Retrieve the associated verification record.</li>
                    <li>Check the available record information.</li>
                    <li>Present the verification result.</li>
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
                A lightweight architecture built around
                existing infrastructure.
              </h2>

              <p>
                The backend coordinates the application's
                document generation and verification workflows.
                Institutional information and verification records
                are handled by separate components.
              </p>

              <div className="febris-architecture">
                <div className="febris-architecture-heading">
                  <span>SYSTEM COMPONENTS</span>
                  <span>CONCEPTUAL ARCHITECTURE</span>
                </div>

                <div className="febris-architecture-start">
                  <FiGitBranch />
                  <div>
                    <strong>Application workflow</strong>
                    <span>Document request / QR verification</span>
                  </div>
                </div>

                <div className="febris-architecture-connector">
                  <FiArrowDown />
                </div>

                <ArchitectureNode
                  icon={<FiServer />}
                  title="Node.js + Express"
                  description="Backend application and request handling"
                />

                <div className="febris-architecture-connector">
                  <FiArrowDown />
                </div>

                <div className="febris-architecture-branches">
                  <div className="febris-architecture-branch">
                    <ArchitectureNode
                      icon={<FiDatabase />}
                      title="Excel data source"
                      description="Existing institutional information"
                    />
                    <div className="febris-architecture-connector">
                      <FiArrowDown />
                    </div>
                    <ArchitectureNode
                      icon={<FiFileText />}
                      title="PDFKit"
                      description="Document generation"
                    />
                    <div className="febris-architecture-connector">
                      <FiArrowDown />
                    </div>
                    <ArchitectureNode
                      icon={<FiGrid/>}
                      title="QRCode"
                      description="Verification code generation"
                    />
                  </div>

                  <div className="febris-architecture-branch">
                    <ArchitectureNode
                      icon={<FiGrid />}
                      title="QR verification"
                      description="Code received from the document"
                    />
                    <div className="febris-architecture-connector">
                      <FiArrowDown />
                    </div>
                    <ArchitectureNode
                      icon={<FiDatabase />}
                      title="Supabase"
                      description="Verification record persistence"
                    />
                    <div className="febris-architecture-connector">
                      <FiArrowDown />
                    </div>
                    <ArchitectureNode
                      icon={<FiShield />}
                      title="Verification result"
                      description="Information presented to the user"
                    />
                  </div>
                </div>

                <div className="febris-architecture-note">
                  <FiLock />
                  <span>
                    Conceptual diagram. It describes the main
                    responsibilities of the components, not
                    every internal request or implementation detail.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ENGINEERING DECISIONS */}
        <section className="febris-section">
          <div className="container febris-content-grid">
            <div className="febris-section-label">
              <span>05</span>
              <p>ENGINEERING DECISIONS</p>
            </div>

            <div className="febris-section-body">
              <h2>
                Engineering decisions shaped by practical
                constraints.
              </h2>

              <p>
                The system was designed around the operational
                environment in which it needed to work.
                Rather than introducing unnecessary infrastructure,
                the implementation connects existing resources
                with focused software components.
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
              <span>06</span>
              <p>TECHNOLOGY STACK</p>
            </div>

            <div className="febris-section-body">
              <h2>
                Technologies selected for the problem at hand.
              </h2>

              <p>
                The stack combines a lightweight backend,
                document-generation libraries, an existing
                data source and a managed verification service.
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
        <section className="febris-section">
          <div className="container febris-content-grid">
            <div className="febris-section-label">
              <span>07</span>
              <p>RESULTS & IMPACT</p>
            </div>

            <div className="febris-section-body">
              <h2>
                From an operational need to a system in use.
              </h2>

              <p>
                Febris was deployed and is currently used in
                an institutional environment. Its implementation
                brings document generation and QR-based
                verification into a single software workflow.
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
              <h2>Built for a real environment. Documented responsibly.</h2>

              <p>
                This case study intentionally excludes source code,
                credentials, personal information and confidential
                institutional records. Visual elements and diagrams
                are illustrative representations prepared for
                technical presentation.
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

            <Link to="/#contact" className="febris-contact-link">
              Get in touch
            </Link>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Stefano Colla Vergara</span>
          <span>Designed & developed with purpose.</span>
        </div>
      </footer>
    </>
  );
}