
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
  FiMonitor,
  FiServer,
  FiShield,
} from "react-icons/fi";

import { Link } from "react-router-dom";

import Navbar from "../../../components/Navbar";
import "../Febris/febris.css";

const technologies = [
  "Node.js",
  "Express",
  "JavaScript",
  "Excel",
  "Supabase",
  "PM2",
];

const engineeringDecisions = [
  {
    number: "01",
    title: "Integration with an existing data source",
    description:
      "The application reads the existing Excel-based information source without taking ownership of or modifying the original records. This allows the system to automate document workflows while preserving the established data source.",
  },
  {
    number: "02",
    title: "Separation of document generation and verification",
    description:
      "Document generation and QR validation are handled as distinct responsibilities. This separation makes the workflow easier to understand and allows authenticity checks to be performed independently of the internal application.",
  },
  {
    number: "03",
    title: "Local network deployment",
    description:
      "The application is deployed within the organization's local network, providing access to internal users without requiring the system to be exposed as a public-facing service.",
  },
  {
    number: "04",
    title: "Process supervision",
    description:
      "PM2 is used to manage the Node.js application process on the server, supporting operational continuity and process monitoring.",
  },
];

const results = [
  "Automated generation of institutional certificates.",
  "Integration with an existing Excel data source.",
  "QR-based digital verification.",
  "Internal availability through the local network.",
  "A deployment model suited to the organization's infrastructure.",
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

export default function Daneion() {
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
                Daneion<span>.</span>
              </h1>

              <h2>
                Internal document generation
                <br />
                and digital verification.
              </h2>

              <p className="febris-hero-description">
                An internal administrative application
                developed to automate certificate generation,
                integrate existing institutional records
                and provide QR-based document verification
                within a local network environment.
              </p>

              <div className="febris-hero-tags">
                <span className="febris-production-status">
                  <span />
                  Currently in use
                </span>

                <span>Internal administrative software</span>
                <span>Local network deployment</span>
              </div>
            </div>

            <div className="febris-hero-footer">
              <div>
                <span>ROLE</span>
                <strong>System design & development</strong>
              </div>

              <div>
                <span>BACKEND</span>
                <strong>Node.js / Express</strong>
              </div>

              <div>
                <span>DATA SOURCE</span>
                <strong>Excel / Supabase</strong>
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
                Connecting existing records with
                automated document workflows.
              </h2>

              <p>
                Daneion is an internal application designed
                to streamline the generation of administrative
                certificates for an institutional workflow.
              </p>

              <p>
                It integrates an existing Excel-based data
                source with a Node.js application, while
                Supabase provides the QR validation component.
                The application operates within the
                organization's local network.
              </p>

              <div className="febris-visual-panel">
                <div className="febris-visual-topbar">
                  <span>DANEION / DOCUMENT WORKFLOW</span>
                  <span>CONCEPTUAL REPRESENTATION</span>
                </div>

                <div className="febris-visual-content">
                  <div className="febris-document-visual">
                    <div className="febris-document-header">
                      <span>INSTITUTIONAL CERTIFICATE</span>
                      <FiFileText />
                    </div>

                    <div className="febris-document-line long" />
                    <div className="febris-document-line medium" />
                    <div className="febris-document-line short" />

                    <div className="febris-document-footer">
                      <div>
                        <div className="febris-document-line medium" />
                        <span>ADMINISTRATIVE RECORD</span>
                      </div>

                      <div className="febris-qr-placeholder">
                        <FiGrid />
                      </div>
                    </div>
                  </div>

                  <div className="febris-visual-annotation">
                    <FiCheckCircle />
                    <strong>Document verification</strong>
                    <span>
                      A separate validation step for generated certificates
                    </span>
                  </div>
                </div>
              </div>

              <p className="febris-visual-disclaimer">
                Illustrative document concept. This is not
                an actual certificate or application screenshot.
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
                Automating a document workflow without
                replacing the existing information source.
              </h2>

              <p>
                The administrative process relied on
                information already maintained in an
                established Excel source. Generating
                certificates from those records required
                a more direct and consistent workflow.
              </p>

              <p>
                In addition, generated documents needed
                a way to be checked independently, while
                the application itself had to remain
                available within the organization's
                internal network.
              </p>

              <div className="febris-problem-list">
                <div>
                  <span>01</span>
                  <p>Manual steps involved in preparing institutional certificates.</p>
                </div>

                <div>
                  <span>02</span>
                  <p>Need to reuse existing records without modifying the source.</p>
                </div>

                <div>
                  <span>03</span>
                  <p>Need for an independent mechanism to verify generated documents.</p>
                </div>

                <div>
                  <span>04</span>
                  <p>Deployment constrained to an internal network environment.</p>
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
                A lightweight application connecting
                document generation and verification.
              </h2>

              <p>
                Daneion introduces an application layer
                between the existing data source and
                the administrative document workflow.
                It reads the required information,
                generates certificates and connects
                each document with a QR-based validation
                mechanism.
              </p>

              <div className="febris-workflows">
                <article className="febris-workflow-card">
                  <div className="febris-workflow-icon">
                    <FiFileText />
                  </div>

                  <span>WORKFLOW A</span>
                  <h3>Certificate generation</h3>

                  <ol>
                    <li>Receive the administrative request.</li>
                    <li>Retrieve the corresponding information from the Excel source.</li>
                    <li>Prepare the certificate using the retrieved records.</li>
                    <li>Generate the document with its associated QR reference.</li>
                  </ol>
                </article>

                <article className="febris-workflow-card">
                  <div className="febris-workflow-icon">
                    <FiShield />
                  </div>

                  <span>WORKFLOW B</span>
                  <h3>QR-based verification</h3>

                  <ol>
                    <li>Read the QR reference included in the document.</li>
                    <li>Submit the reference to the validation component.</li>
                    <li>Check the corresponding validation record.</li>
                    <li>Present the verification result.</li>
                  </ol>
                </article>
              </div>

              <p className="febris-visual-disclaimer">
                Simplified representation of the main workflows.
                Internal implementation details are intentionally omitted.
              </p>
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
                A local application with an external
                validation component.
              </h2>

              <p>
                The application backend runs on the
                organization's local network. It reads
                the existing Excel data source and
                coordinates the document generation
                workflow. Supabase is used for the
                QR-based validation component.
              </p>

              <div className="febris-architecture">
                <div className="febris-architecture-heading">
                  <span>SYSTEM COMPONENTS</span>
                  <span>CONCEPTUAL ARCHITECTURE</span>
                </div>

                <div className="febris-architecture-start">
                  <FiMonitor />
                  <div>
                    <strong>Internal user</strong>
                    <span>Access through the organization's local network</span>
                  </div>
                </div>

                <div className="febris-architecture-connector">
                  <FiArrowDown />
                </div>

                <ArchitectureNode
                  icon={<FiServer />}
                  title="Node.js + Express"
                  description="Application backend and workflow coordination"
                />

                <div className="febris-architecture-connector">
                  <FiArrowDown />
                </div>

                <div className="febris-architecture-branches">
                  <div className="febris-architecture-branch">
                    <ArchitectureNode
                      icon={<FiDatabase />}
                      title="Excel data source"
                      description="Existing institutional records, accessed in read-only mode"
                    />

                    <div className="febris-architecture-connector">
                      <FiArrowDown />
                    </div>

                    <ArchitectureNode
                      icon={<FiFileText />}
                      title="Document generation"
                      description="Certificate preparation and output"
                    />
                  </div>

                  <div className="febris-architecture-branch">
                    <ArchitectureNode
                      icon={<FiGrid />}
                      title="QR reference"
                      description="Validation reference associated with the document"
                    />

                    <div className="febris-architecture-connector">
                      <FiArrowDown />
                    </div>

                    <ArchitectureNode
                      icon={<FiShield />}
                      title="Supabase"
                      description="QR validation records and verification"
                    />
                  </div>
                </div>

                <div className="febris-architecture-note">
                  <FiLock />
                  <span>
                    The diagram is conceptual. It does not
                    expose internal network addresses,
                    credentials or deployment configuration.
                  </span>
                </div>
              </div>

              <div className="febris-visual-panel">
                <div className="febris-visual-topbar">
                  <span>SERVER PROCESS MANAGEMENT</span>
                  <span>OPERATIONAL COMPONENT</span>
                </div>

                <div className="febris-visual-content">
                  <div className="febris-visual-annotation">
                    <FiServer />
                    <strong>Local server</strong>
                    <span>Hosts the internal Node.js application</span>
                  </div>

                  <div className="febris-visual-annotation">
                    <FiGitBranch />
                    <strong>PM2</strong>
                    <span>Process supervision and application management</span>
                  </div>
                </div>
              </div>

              <p className="febris-visual-disclaimer">
                PM2 is represented as an operational layer,
                not as a separate application service.
              </p>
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
                Keeping the solution aligned with
                existing institutional infrastructure.
              </h2>

              <p>
                The implementation prioritizes integration
                with existing resources, clear separation
                of responsibilities and a deployment model
                suited to the internal environment.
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
                A focused stack for internal
                administrative automation.
              </h2>

              <p>
                The project combines a Node.js backend,
                an existing spreadsheet-based data source,
                a managed validation component and
                server process supervision.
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
                An operational document workflow
                integrated with existing resources.
              </h2>

              <p>
                Daneion is in use as an internal application.
                It connects the existing information source
                with certificate generation and QR-based
                verification, while remaining deployed
                within the organization's local network.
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
                Internal infrastructure. Responsible documentation.
              </h2>

              <p>
                This case study excludes source code,
                credentials, personal information,
                original spreadsheets, internal network
                addresses and confidential institutional
                records. All diagrams are illustrative
                representations prepared for technical
                presentation.
              </p>
            </div>
          </div>
        </section>

        {/* PROJECT FOOTER */}
        <section className="febris-next-project">
          <div className="container">
            <span>NEXT PROJECT</span>

            <h2>From document workflows to information systems.</h2>

            <Link to="/projects/prognosis">
              Explore Prognosis <FiArrowUpRight />
            </Link>

            <Link
              to="/#projects"
              className="febris-contact-link"
            >
              Back to all projects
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
