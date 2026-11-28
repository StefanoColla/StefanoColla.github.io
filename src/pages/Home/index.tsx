import {
  FiArrowDown,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";

import Navbar from "../../components/Navbar";
import SectionTitle from "../../components/SectionTitle";
import ProjectCard from "../../components/ProjectCard";
import { projects } from "../../data/projects";

const skillGroups = [
  {
    title: "Programming",
    skills: ["JavaScript", "TypeScript", "Python", "Kotlin", "Dart"],
  },
  {
    title: "Frameworks & Development",
    skills: ["React", "Node.js", "Express", "FastAPI", "Flutter"],
  },
  {
    title: "Data & Infrastructure",
    skills: ["PostgreSQL", "Supabase", "Firebase", "SQLite", "PM2"],
  },
  {
    title: "Engineering",
    skills: [
      "System Architecture",
      "REST APIs",
      "Database Design",
      "Workflow Automation",
      "Technical Problem Solving",
    ],
  },
];

const recognitions = [
  {
    year: "2025",
    title: "Santander Study Scholarship",
    detail: "Beca Santander Estudio",
  },
  {
    year: "2024",
    title: "Innovation Rally — 3rd Place",
    detail: "Team Lambda · Social Impact",
  },
  {
    year: "2023",
    title: "Innovation Rally — 3rd Place",
    detail: "Team Lambda · Innovation",
  },
  {
    year: "2021",
    title: "Innovation Rally — 1st Place",
    detail: "Team Quantum · Innovation",
  },
  {
    year: "2017",
    title: "Lic. Carlos Fernando Núñez Award",
    detail: "Academic distinction",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section id="home" className="hero-section">
          <div className="container hero-container">
            <div className="hero-content">
              <p className="hero-eyebrow">
                SOFTWARE ENGINEERING & SYSTEM DEVELOPMENT
              </p>

              <h1>
                Stefano
                <br />
                <span>Colla Vergara.</span>
              </h1>

              <div className="hero-bottom">
                <p className="hero-description">
                  I design and build software systems that solve
                  real-world problems, combining engineering
                  principles with practical execution.
                </p>

                <div className="hero-actions">
                  <a href="#projects" className="button-primary">
                    Explore my work <FiArrowUpRight />
                  </a>

                  <a href="#about" className="button-secondary">
                    More about me
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-meta">
              <span>Based in Catamarca, Argentina</span>
              <span>Open to international opportunities</span>
              <a href="#about" aria-label="Scroll to about section">
                <FiArrowDown />
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <div className="container">
            <SectionTitle
              number="01"
              eyebrow="ABOUT ME"
              title="Engineering with purpose."
              description="A combination of technical thinking, practical experience and a constant drive to build better systems."
            />

            <div className="about-grid">
              <div className="about-main">
                <h3>
                  Turning complex workflows into reliable
                  software solutions.
                </h3>

                <p>
                  I'm a Computer Science Engineering student
                  at the National University of Catamarca,
                  Argentina, with hands-on experience developing
                  and maintaining software systems for
                  real institutional environments.
                </p>

                <p>
                  My work focuses on backend development,
                  full-stack applications, database design,
                  system integration and process automation.
                  I enjoy understanding the problem behind
                  the software before deciding how to build it.
                </p>

                <p>
                  I take ownership of technical decisions,
                  architecture and implementation, using
                  modern development tools to explore
                  alternatives, solve problems and validate
                  the final result.
                </p>
              </div>

              <aside className="about-aside">
                <div className="about-detail">
                  <span>EDUCATION</span>
                  <strong>Computer Science Engineering</strong>
                  <p>Universidad Nacional de Catamarca</p>
                </div>

                <div className="about-detail">
                  <span>LOCATION</span>
                  <strong>Catamarca, Argentina</strong>
                </div>

                <div className="about-detail">
                  <span>LANGUAGES</span>
                  <strong>Spanish · Native</strong>
                  <strong>English · Advanced</strong>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section section-alternate">
          <div className="container">
            <SectionTitle
              number="02"
              eyebrow="SELECTED WORK"
              title="Projects & systems."
              description="Software developed to address operational challenges, improve workflows and deliver practical value."
            />

            <div className="projects-grid">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                />
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section">
          <div className="container">
            <SectionTitle
              number="03"
              eyebrow="PROFESSIONAL EXPERIENCE"
              title="Where engineering meets practice."
              description="Experience working with real processes, operational requirements and institutional software."
            />

            <div className="experience-item">
              <div className="experience-date">
                MAR 2026 — PRESENT
              </div>

              <div className="experience-content">
                <div className="experience-heading">
                  <h3>Municipality of the Capital</h3>
                  <span>Catamarca, Argentina</span>
                </div>

                <p className="experience-role">
                  Administrative Operations & Software Development
                </p>

                <div className="experience-columns">
                  <div>
                    <h4>Software Development</h4>
                    <ul>
                      <li>
                        Design and development of institutional
                        software systems currently in use.
                      </li>
                      <li>
                        Database modeling, backend services,
                        application architecture and integrations.
                      </li>
                      <li>
                        Implementation, maintenance, debugging
                        and validation of software solutions.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4>Administrative Operations</h4>
                    <ul>
                      <li>
                        Preparation and processing of official
                        administrative documentation.
                      </li>
                      <li>
                        Employee attendance monitoring and
                        operational data management.
                      </li>
                      <li>
                        Support for internal administrative
                        procedures and workflows.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section section-alternate">
          <div className="container">
            <SectionTitle
              number="04"
              eyebrow="TECHNICAL EXPERTISE"
              title="Tools & capabilities."
              description="Technologies and engineering practices used across my projects."
            />

            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h3>{group.title}</h3>

                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RECOGNITION */}
        <section id="recognition" className="section">
          <div className="container">
            <SectionTitle
              number="05"
              eyebrow="RECOGNITION"
              title="Milestones along the way."
              description="Academic achievements, scholarships and innovation competitions."
            />

            <div className="recognition-list">
              {recognitions.map((item) => (
                <div className="recognition-item" key={item.year + item.title}>
                  <span className="recognition-year">
                    {item.year}
                  </span>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>

                  <FiArrowUpRight />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact-section">
          <div className="container">
            <p className="section-eyebrow">
              <span>06</span>
              <span>GET IN TOUCH</span>
            </p>

            <h2>
              Let's build
              <br />
              <span>something meaningful.</span>
            </h2>

            <p className="contact-description">
              Interested in working together or discussing
              a technical challenge? I'd be glad to hear from you.
            </p>

            <a
              href="mailto:stefanocolla@hotmail.com"
              className="button-primary contact-button"
            >
              Get in touch <FiArrowUpRight />
            </a>

            <div className="social-links">
              <a
                href="https://github.com/StefanoColla"
                target="_blank"
                rel="noreferrer"
              >
                <FiGithub /> GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/stefano-colla-51b831231/"
                target="_blank"
                rel="noreferrer"
              >
                <FiLinkedin /> LinkedIn
              </a>

              <a href="mailto:stefanocolla@hotmail.com">
                <FiMail /> Email
              </a>
            </div>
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