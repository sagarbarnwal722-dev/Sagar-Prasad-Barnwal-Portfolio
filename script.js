const projects = [
  {
    id: "securecode-ai",
    category: "AppSec / Full-Stack Security Tool",
    title: "SecureCode AI",
    subtitle: "AI-Assisted Source Code & GitHub Security Scanner",
    visualCode: "scan --repo target --ai-assist",
    visualNote: "Pattern Rules + AI Remediation",
    iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`,
    shortSummary:
      "Automated full-stack platform that scans uploaded source code and GitHub repositories for vulnerabilities using pattern-based rules and AI-assisted remediation.",
    tags: ["Python", "React", "TypeScript", "SQLAlchemy", "AI Adapters", "GitHub API"],
    details: {
      what:
        "SecureCode AI is an AI-assisted source code and GitHub repository security scanner built with a Python backend API and a React + TypeScript dashboard.",
      why:
        "To build an automated, full-stack security scanning platform capable of analyzing source code uploads and GitHub repositories for vulnerabilities using pattern-based rules paired with AI-assisted remediation.",
      objective:
        "Scan codebases via file upload or GitHub repository integration, detect security issues using a custom pattern-rule engine, calculate security scores, and generate downloadable vulnerability reports with remediation guidance.",
      tools: [
        "Python (Backend API, SQLAlchemy models/database, scanning engine, storage & report services)",
        "React, TypeScript, Vite & Tailwind CSS (Frontend Dashboard & UI components)",
        "Pattern-based vulnerability rule engine (pattern_rules.py, engine.py)",
        "GitHub Repository Integration (services/github.py)",
        "AI Agent Adapters (Local agent & OpenAI adapter)"
      ],
      actions: [
        "Built a modular backend with REST API routers for scans, SQL database models, and file storage services.",
        "Developed a pattern-rule scanning engine to inspect uploaded files and GitHub repositories.",
        "Integrated local and OpenAI agent adapters to support AI-assisted analysis.",
        "Created a React + TypeScript dashboard with security score visualization, charts, issue cards, scan history, upload, and GitHub scan pages.",
        "Implemented automated report generation and download functionality.",
        "Documented the API (docs/API.md) and prepared a hackathon presentation (docs/SecureCode_AI_Hackathon_Presentation.pptx)."
      ],
      skills: [
        "Designing a full-stack security tool combining static pattern analysis with AI agent adapters.",
        "Building modular scanning pipelines for both file uploads and GitHub repositories.",
        "Presenting vulnerability findings clearly through security scoring, charts, and downloadable reports."
      ],
      outcome:
        "Delivered a working end-to-end scanner capable of scoring repositories, displaying categorized issue cards in a web dashboard, and exporting downloadable vulnerability reports alongside API documentation and a hackathon pitch deck.",
      relevance:
        "Mirrors modern AppSec and DevSecOps workflows where automated static checks run early on source code and deliver prioritized, developer-friendly remediation guidance instead of raw alerts.",
      evidence: [
        { label: "💻 GitHub Repository", url: "https://github.com/sagarbarnwal722-dev/securecode-ai" },
        { label: "📘 README.md (Local View)", url: "projects/securecode-ai/readme.html" },
        { label: "📄 API Docs (Local View)", url: "projects/securecode-ai/api-docs.html" },
        { label: "📊 Hackathon Deck (.pptx)", url: "projects/securecode-ai/SecureCode_AI_Hackathon_Presentation.pptx" },
        { label: "📄 AI Product Build Workshop Cert (PDF)", url: "certificates/ai-product-build-workshop-certificate.pdf" },
        { label: "📄 ChatGPT Codex Workshop Cert (PDF)", url: "certificates/chatgpt-codex-workshop-certificate.pdf" }
      ]
    }
  },
  {
    id: "password-manager-c",
    category: "Systems Programming / Applied Crypto",
    title: "Secure Password Manager (C)",
    subtitle: "CLI Password Vault with Encryption & Audit Logging",
    visualCode: "./vault --auth master --log",
    visualNote: "Encrypted Storage + CRUD + Audit",
    iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    shortSummary:
      "Local command-line password vault written in C featuring master password authentication, encrypted credential and backup storage, CRUD operations, and activity logging.",
    tags: ["C", "Encryption", "Authentication", "Audit Logging", "File Security"],
    gallery: [
      { label: "Set Master Password", src: "projects/password-manager-c/screenshots/set_master_password.png" },
      { label: "Enter Master Password", src: "projects/password-manager-c/screenshots/enter_master_password.png" },
      { label: "Wrong Password Denied", src: "projects/password-manager-c/screenshots/access_by_enter_wrong_password.png" },
      { label: "Encrypt Master", src: "projects/password-manager-c/screenshots/encrypt_master.png" },
      { label: "Encrypt Password", src: "projects/password-manager-c/screenshots/encrypt_password.png" },
      { label: "Backup Encryption", src: "projects/password-manager-c/screenshots/backup_encrypt.png" },
      { label: "Add Password", src: "projects/password-manager-c/screenshots/add_password.png" },
      { label: "View Password", src: "projects/password-manager-c/screenshots/view_password.png" },
      { label: "Search Password", src: "projects/password-manager-c/screenshots/search_password.png" },
      { label: "Search Password (Alt)", src: "projects/password-manager-c/screenshots/search_password1.png" },
      { label: "Update Password", src: "projects/password-manager-c/screenshots/update_password.png" },
      { label: "Delete Password", src: "projects/password-manager-c/screenshots/delete_password.png" },
      { label: "Activity Log", src: "projects/password-manager-c/screenshots/activity_log.png" }
    ],
    details: {
      what:
        "A local, CLI-based password vault implemented in C (PasswordManager.c) with master password protection, file-based encrypted storage, encrypted backups, and full activity logging.",
      why:
        "To strengthen foundational systems programming and applied security concepts by building a working credential vault from scratch without relying on high-level frameworks.",
      objective:
        "Allow users to set and verify a master password, encrypt stored credentials and backups, perform full CRUD operations, and log all vault access and modification events.",
      tools: [
        "C Programming Language (PasswordManager.c)",
        "File-based encrypted storage & backup encryption",
        "Activity logging mechanism"
      ],
      actions: [
        "Implemented master password setup and verification, including handling wrong-password access attempts.",
        "Built encrypted storage for the master password, saved credentials, and backup files.",
        "Developed core password management features: add, view, search, update, and delete passwords.",
        "Added activity logging to track vault access and modification events.",
        "Captured 13 verification screenshots covering every feature and edge case."
      ],
      skills: [
        "Implementing authentication flows, encryption, and secure file handling in C.",
        "Designing CRUD operations and audit logging for sensitive local data.",
        "Validating security behavior such as rejecting invalid master password attempts."
      ],
      outcome:
        "Completed a verified CLI password manager backed by a README and 13 screenshots confirming master password login, wrong-password denial, encryption, backup encryption, CRUD flows, and audit logging.",
      relevance:
        "Demonstrates low-level understanding of core security primitives—authentication, confidentiality, backup protection, and audit trails—that underpin enterprise vaults and IAM systems.",
      evidence: [
        { label: "💻 GitHub Repository", url: "https://github.com/sagarbarnwal722-dev/Secure-Password-Manager-C" },
        { label: "📘 README.md", url: "projects/password-manager-c/readme.html" },
        { label: "🖼️ Login & Wrong-Password Proof", url: "projects/password-manager-c/screenshots/access_by_enter_wrong_password.png" },
        { label: "🖼️ Encryption & Backup Proof", url: "projects/password-manager-c/screenshots/backup_encrypt.png" },
        { label: "🖼️ Activity Log Proof", url: "projects/password-manager-c/screenshots/activity_log.png" }
      ]
    }
  }
];

const projectsGrid = document.getElementById("projectsGrid");

function renderProjects() {
  projectsGrid.innerHTML = projects
    .map(
      (project) => `
      <article class="project-card reveal" data-project-id="${project.id}" tabindex="0" role="button" aria-label="View full details for ${project.title}">
        <div class="project-visual">
          <div>
            <div class="visual-label">$ ${project.visualCode}</div>
            <div class="visual-sub">${project.visualNote}</div>
          </div>
          <div class="visual-icon">${project.iconSvg}</div>
        </div>
        <span class="meta-label">${project.category}</span>
        <h3>${project.title}</h3>
        <p class="project-summary">${project.shortSummary}</p>
        <div class="tag-group">
          ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
        </div>
        <div class="project-footer">
          <span>Inspect Case Study &amp; Evidence</span>
          <span aria-hidden="true">→</span>
        </div>
      </article>
    `
    )
    .join("");
}

const modal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

function renderEvidenceItem(ev) {
  if (ev.url) {
    return `<a href="${ev.url}" target="_blank" rel="noopener noreferrer" class="evidence-link">${ev.label} ↗</a>`;
  }
  return `<span class="placeholder-pill">${ev.label}</span>`;
}

function openProjectModal(projectId) {
  const project = projects.find((p) => p.id === projectId);
  if (!project) return;
  const d = project.details;

  modalBody.innerHTML = `
    <span class="modal-tag">${project.category}</span>
    <h2 class="modal-title" id="modalTitle">${project.title}</h2>
    <p class="modal-subtitle">${project.subtitle}</p>
    <div class="modal-section"><h4>What was the project?</h4><p>${d.what}</p></div>
    <div class="modal-two-col">
      <div class="modal-section"><h4>Why I built it</h4><p>${d.why}</p></div>
      <div class="modal-section"><h4>Objective</h4><p>${d.objective}</p></div>
    </div>
    <div class="modal-section"><h4>Tools &amp; Technologies Used</h4><ul>${d.tools.map((i) => `<li>${i}</li>`).join("")}</ul></div>
    <div class="modal-section"><h4>What I actually did</h4><ul>${d.actions.map((i) => `<li>${i}</li>`).join("")}</ul></div>
    <div class="modal-section"><h4>Skills developed</h4><ul>${d.skills.map((i) => `<li>${i}</li>`).join("")}</ul></div>
    <div class="modal-two-col">
      <div class="modal-section"><h4>Outcome</h4><p>${d.outcome}</p></div>
      <div class="modal-section"><h4>Real-world relevance</h4><p>${d.relevance}</p></div>
    </div>
    <div class="modal-section">
      <h4>Evidence &amp; Artifacts</h4>
      <div class="modal-actions">${d.evidence.map(renderEvidenceItem).join("")}</div>
    </div>
    ${
      project.gallery && project.gallery.length
        ? `<div class="modal-section">
            <h4>Verification Screenshots (${project.gallery.length})</h4>
            <div class="gallery-grid">
              ${project.gallery
                .map(
                  (img) => `
                <button type="button" class="gallery-thumb" data-src="${img.src}" data-caption="${img.label}" aria-label="View screenshot: ${img.label}">
                  <img src="${img.src}" alt="${img.label}" loading="lazy" />
                  <span>${img.label}</span>
                </button>`
                )
                .join("")}
            </div>
          </div>`
        : ""
    }
  `;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  lastFocusedElement = document.activeElement;
  modalClose.focus();
}

let lastFocusedElement = null;

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

// Screenshot Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = caption;
  lightboxCaption.textContent = caption;
  lightbox.hidden = false;
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = "";
}

modalBody.addEventListener("click", (e) => {
  const thumb = e.target.closest(".gallery-thumb");
  if (thumb) {
    openLightbox(thumb.dataset.src, thumb.dataset.caption);
  }
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

projectsGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".project-card");
  if (card) openProjectModal(card.dataset.projectId);
});

projectsGrid.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest(".project-card");
    if (card) { e.preventDefault(); openProjectModal(card.dataset.projectId); }
  }
});

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!lightbox.hidden) {
      closeLightbox();
    } else if (!modal.hidden) {
      closeModal();
    }
  }
  if (e.key === "Tab" && !modal.hidden && lightbox.hidden) {
    const focusable = modal.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
    if (focusable.length) {
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }
});

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => { navLinks.classList.remove("open"); navToggle.setAttribute("aria-expanded", "false"); });
});
document.getElementById("year").textContent = new Date().getFullYear();

renderProjects();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
