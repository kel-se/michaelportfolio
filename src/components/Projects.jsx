import { useState } from "react";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiGithub } from "react-icons/fi";
import { FaCode, FaDatabase, FaKey, FaReact, FaServer } from "react-icons/fa";
import "../styles/Projects.css";

const GITHUB_USERNAME = "kel-se";

const projects = [
  {
    title: "O.B. (OUROBOROS)",
    repo: "ai-engineering",
    description:
      "O.B. is a local company knowledge assistant. Employees can ask questions and review their conversation history; administrators can manage accounts and policy PDFs.",
    screenshots: ["/O.B Chatbot.png"],
    screenshotAlt: ["O.B. OUROBOROS chatbot interface"],
    techStack: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Ollama",
      "Qwen2.5",
      "ChromaDB",
      "nomic-embed-text",
      "SQLite",
      "PyMuPDF",
      "Git / GitHub",
    ],
    github: "https://github.com/kel-se/ai-engineering",
    live: null,
  },
  {
    title: "ScentGuard Vent",
    repo: "ScentGuard_new",
    description:
      "An odor-responsive smart ventilation system designed to monitor air quality and temperature in restaurant garbage storage rooms.",
    screenshots: [
      "/ScentGuard.png",
      "/ScentGuard_dashboard.png",
      "/ScentGuard_Reports.png",
      "/ScentGuard_staff.png",
    ],
    techStack: [
      "Kotlin",
      "Jetpack Compose",
      "Cloud Firestore",
      "Firebase Auth",
      "C++ / Arduino",
      "BLE",
      "Wi-Fi",
      "ESP32",
      "MQ135",
      "Git / GitHub",
    ],
    github: `https://github.com/${GITHUB_USERNAME}/ScentGuard_new`,
    live: null,
  },
  {
    title: "SpendWise",
    repo: "spendwise",
    description:
      "SpendWise is a personal finance tracking web application designed to help users manage their transactions, track expenses, organize spending by category, and gain a clearer overview of their finances.",
    screenshots: [
      "/spendwise.png",
      "/spendwise1.png",
      "/spendwise2.png",
      "/spendwise3.png",
    ],
    screenshotAlt: [
      "SpendWise landing page with a financial overview dashboard preview",
      "SpendWise landing page showing its features and closing call to action",
      "SpendWise account registration page",
      "SpendWise sign-in page",
    ],
    techStack: [
      { name: "React", icon: FaReact },
      { name: "TypeScript", icon: FaCode },
      { name: "ASP.NET Core", icon: FaServer },
      { name: "C#", icon: FaCode },
      { name: "PostgreSQL", icon: FaDatabase },
      { name: "Entity Framework Core", icon: FaDatabase },
      { name: "JWT", icon: FaKey },
    ],
    github: "https://github.com/kel-se/spendwise",
    githubLabel: "GitHub Repository",
    live: "https://chael-dev-spendwise.vercel.app/",
  },
  {
    title: "Dormly",
    repo: "Dormly",
    description:
      "A dormitory discovery and review platform helping students compare living spaces with confidence.",
    screenshots: ["/Dormly.png", "/Dormly1.png", "/Dormly2.png"],
    techStack: [
      "React",
      "Node.js",
      "Express",
      "MySQL",
      "Prisma",
      "Supabase",
      "Postman",
      "Git",
      "Docker",
      "CI/CD",
    ],
    github: `https://github.com/${GITHUB_USERNAME}/Dormly`,
    live: "https://dormly-nu.vercel.app/",
  },
  {
    title: "DevTrack",
    repo: "DevTrack",
    description:
      "A productivity workspace for managing development tasks, sprints, and personal progress in one place.",
    screenshots: ["/DevTrack.png", "/DevTrack1.png", "/DevTrack2.png"],
    techStack: ["React", "TypeScript", "Firebase", "Tailwind", "Git"],
    github: `https://github.com/${GITHUB_USERNAME}/DevTrack`,
    live: null,
  },
  {
    title: "Clinic Reservation",
    repo: null,
    description:
      "A reservation workflow for clinic rooms with clear scheduling and a polished desktop experience.",
    screenshots: ["/ClinicReservation.png"],
    techStack: ["Java", "Swing", "MySQL", "XAMPP", "NetBeans"],
    github: null,
    live: null,
  },
];

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);

  const currentProject = projects[activeIndex];
  const screenshots = currentProject?.screenshots?.length
    ? currentProject.screenshots
    : ["/wip.png"];

  const showPrev = () => {
    const nextIndex =
      (activeIndex - 1 + projects.length) % projects.length;

    setActiveIndex(nextIndex);
    setImageIndex(0);
  };

  const showNext = () => {
    const nextIndex =
      (activeIndex + 1) % projects.length;

    setActiveIndex(nextIndex);
    setImageIndex(0);
  };

  const goToProject = (index) => {
    setActiveIndex(index);
    setImageIndex(0);
  };

  const showPrevImage = () => {
    const next =
      (imageIndex - 1 + screenshots.length) % screenshots.length;

    setImageIndex(next);
  };

  const showNextImage = () => {
    const next =
      (imageIndex + 1) % screenshots.length;

    setImageIndex(next);
  };

  return (
    <section id="projects" className="projects-section">
      <div className="section-heading project-section-heading">
        <p className="eyebrow">Selected work</p>

        <h2>Featured Projects</h2>

        <p className="section-copy">
          A curated showcase of projects I’ve built with a
          modern UI, strong engineering choices, and a focus
          on real-world use cases.
        </p>
      </div>

      <div className="featured-showcase">
        <motion.div
          className="featured-preview"
          key={currentProject.title}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
        >
          <div className="preview-frame">
            <div className="preview-toolbar">
              <span />
              <span />
              <span />
            </div>

            <div className="preview-image-shell">
              <motion.img
                key={`${currentProject.title}-${imageIndex}`}
                src={screenshots[imageIndex] || "/wip.png"}
                alt={
                  currentProject.screenshotAlt?.[imageIndex] ||
                  `${currentProject.title} screenshot ${imageIndex + 1}`
                }
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
            </div>

            {screenshots.length > 1 ? (
              <div className="preview-controls">
                <button
                  type="button"
                  className="preview-arrow"
                  onClick={showPrevImage}
                  aria-label="Previous screenshot"
                >
                  <FiChevronLeft size={16} />
                </button>

                <span className="preview-counter">
                  {imageIndex + 1} / {screenshots.length}
                </span>

                <button
                  type="button"
                  className="preview-arrow"
                  onClick={showNextImage}
                  aria-label="Next screenshot"
                >
                  <FiChevronRight size={16} />
                </button>
              </div>
            ) : null}
          </div>

          <div className="featured-content">
            <p className="featured-label">
              Featured Project
            </p>

            <h3>{currentProject.title}</h3>

            <p className="featured-description">
              {currentProject.description}
            </p>

            <div className="tech-stack">
              {currentProject.techStack.map((tech) => {
                const TechIcon = typeof tech === "string" ? null : tech.icon;
                const techName = typeof tech === "string" ? tech : tech.name;

                return (
                  <span key={techName} className="tech-chip">
                    {TechIcon ? <TechIcon aria-hidden="true" /> : null}
                    {techName}
                  </span>
                );
              })}
            </div>

            <div className="project-actions">
              {currentProject.github ? (
                <a
                  href={currentProject.github}
                  className="project-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FiGithub size={16} />
                  <span>{currentProject.githubLabel || "GitHub"}</span>
                </a>
              ) : null}

              {currentProject.live ? (
                <a
                  href={currentProject.live}
                  className="project-link secondary"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FiExternalLink size={16} />
                  <span>Live Demo</span>
                </a>
              ) : null}
            </div>
          </div>
        </motion.div>

        <div className="project-controls">
          <div className="project-nav-buttons">
            <button
              type="button"
              className="nav-button"
              onClick={showPrev}
              aria-label="Previous project"
            >
              <FiChevronLeft size={16} />
              <span>Prev</span>
            </button>

            <button
              type="button"
              className="nav-button"
              onClick={showNext}
              aria-label="Next project"
            >
              <span>Next</span>
              <FiChevronRight size={16} />
            </button>
          </div>

          <div
            className="pagination-dots"
            role="tablist"
            aria-label="Project selection"
          >
            {projects.map((project, index) => (
              <button
                key={project.title}
                type="button"
                className={`dot ${
                  index === activeIndex ? "active" : ""
                }`}
                onClick={() => goToProject(index)}
                aria-label={`Show ${project.title}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
