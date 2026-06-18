// ==========================================================================
// ApexResume - Core Application Logic
// ==========================================================================

// 1. Initial State Definition with Default Sample Data
const DEFAULT_DATA = {
  personal: {
    name: "Alex Morgan",
    title: "Senior Full Stack Engineer",
    email: "alex.morgan@dev.io",
    phone: "+1 (555) 019-2834",
    location: "Seattle, WA",
    website: "https://alexmorgan.dev",
    linkedin: "https://linkedin.com/in/alexmorgan",
    github: "https://github.com/alexmorgan",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    summary: "Passionate Full Stack Engineer with 7+ years of experience designing scalable web architectures, microservices, and distributed cloud systems. Proven track record of optimizing application performance by up to 45% and leading cross-functional engineering teams. Expert in React, Node.js, TypeScript, and AWS cloud orchestration."
  },
  experience: [
    {
      id: "exp-1",
      role: "Lead Software Engineer",
      company: "CloudScale Solutions",
      location: "Seattle, WA",
      startDate: "2023-03",
      endDate: "Present",
      description: "• Architected high-throughput microservices using Node.js and TypeScript, reducing system latency by 35%.\n• Headed a team of 6 engineers to build a real-time analytics dashboard servicing 10k+ concurrent active users.\n• Engineered a CI/CD automation pipeline reducing deployment failures by 22% using Docker and GitHub Actions."
    },
    {
      id: "exp-2",
      role: "Senior Full Stack Engineer",
      company: "ByteWave Tech",
      location: "San Francisco, CA",
      startDate: "2020-08",
      endDate: "2023-02",
      description: "• Built and optimized client-facing web applications using React.js and Next.js, boosting web vitals score by 40%.\n• Implemented GraphQL API federation to aggregate user records across 4 internal databases, speeding up response times.\n• Mentored 4 junior engineers on web performance best practices and clean code conventions."
    }
  ],
  education: [
    {
      id: "edu-1",
      school: "University of Washington",
      degree: "Master of Science",
      field: "Computer Science",
      location: "Seattle, WA",
      date: "2018-09 to 2020-06",
      description: "Specialized in Distributed Systems and Artificial Intelligence. GPA: 3.9/4.0."
    },
    {
      id: "edu-2",
      school: "UC Berkeley",
      degree: "Bachelor of Science",
      field: "Software Engineering",
      location: "Berkeley, CA",
      date: "2014-09 to 2018-05",
      description: "Dean's Honor List all semesters. Capstone: Developed a real-time peer-to-peer file sharing protocol."
    }
  ],
  projects: [
    {
      id: "proj-1",
      name: "NexusDB: Distributed Key-Value Store",
      role: "Creator & Lead Dev",
      link: "https://github.com/alexmorgan/nexusdb",
      tech: "Go, Raft Consensus, gRPC",
      description: "Designed a lightweight, highly available distributed key-value store implementing the Raft consensus protocol. Supports dynamic cluster rebalancing and features sub-millisecond query execution."
    },
    {
      id: "proj-2",
      name: "AuraUI: Design System & Library",
      role: "Maintainer",
      link: "https://github.com/alexmorgan/auraui",
      tech: "React, TailwindCSS, Webpack",
      description: "Developed an open-source accessible component library adhering strictly to WAI-ARIA guidelines. Gained 1,500+ GitHub stars and is currently used by multiple mid-sized startups."
    }
  ],
  skills: [
    {
      id: "skill-1",
      category: "Languages",
      items: "TypeScript, JavaScript, Go, Python, SQL, HTML/CSS"
    },
    {
      id: "skill-2",
      category: "Frameworks & Tools",
      items: "React, Next.js, Node.js, Express, Docker, Kubernetes, AWS, Git"
    }
  ],
  design: {
    template: "modern",
    accentColor: "#4f46e5",
    textColor: "#1f2937",
    bgColor: "#ffffff",
    fontFamily: "'Inter', sans-serif",
    spacing: "standard",
    fontSize: "14px",
    showAvatar: true,
    sectionOrder: ["summary", "experience", "projects", "education", "skills"]
  }
};

let appState = JSON.parse(JSON.stringify(DEFAULT_DATA));
let zoomFactor = 1.0;

// 2. DOM Elements Selection
const elements = {
  // Global Actions
  btnLoadSample: document.getElementById("btn-load-sample"),
  btnImport: document.getElementById("btn-import"),
  fileImport: document.getElementById("file-import"),
  btnExport: document.getElementById("btn-export"),
  btnPrint: document.getElementById("btn-print"),
  btnDownloadPdf: document.getElementById("btn-download-pdf"),

  // Tabs
  tabButtons: document.querySelectorAll(".tab-btn"),
  tabPanes: document.querySelectorAll(".tab-pane"),

  // Personal inputs
  pName: document.getElementById("p-name"),
  pTitle: document.getElementById("p-title"),
  pEmail: document.getElementById("p-email"),
  pPhone: document.getElementById("p-phone"),
  pLocation: document.getElementById("p-location"),
  pWebsite: document.getElementById("p-website"),
  pLinkedin: document.getElementById("p-linkedin"),
  pGithub: document.getElementById("p-github"),
  avatarPreviewThumb: document.getElementById("avatar-preview-thumb"),
  btnRemoveAvatar: document.getElementById("btn-remove-avatar"),
  fileAvatar: document.getElementById("file-avatar"),
  galleryThumbs: document.querySelectorAll(".gallery-thumb"),
  pSummary: document.getElementById("p-summary"),

  // Dynamic Lists containers
  experienceList: document.getElementById("experience-list"),
  educationList: document.getElementById("education-list"),
  projectsList: document.getElementById("projects-list"),
  skillsList: document.getElementById("skills-list"),

  // Dynamic list add buttons
  addExperience: document.getElementById("add-experience"),
  addEducation: document.getElementById("add-education"),
  addProject: document.getElementById("add-project"),
  addSkillGroup: document.getElementById("add-skill-group"),

  // Design inputs
  templateRadios: document.querySelectorAll('input[name="design-template"]'),
  colorAccent: document.getElementById("color-accent"),
  colorText: document.getElementById("color-text"),
  colorBg: document.getElementById("color-bg"),
  colorAccentHex: document.getElementById("color-accent-hex"),
  colorTextHex: document.getElementById("color-text-hex"),
  colorBgHex: document.getElementById("color-bg-hex"),
  selectFont: document.getElementById("select-font"),
  selectSpacing: document.getElementById("select-spacing"),
  selectFontSize: document.getElementById("select-font-size"),
  chkAvatar: document.getElementById("chk-avatar"),
  sectionOrderList: document.getElementById("section-order-list"),

  // Preview elements
  resumeSheet: document.getElementById("resume-sheet"),
  zoomIn: document.getElementById("zoom-in"),
  zoomOut: document.getElementById("zoom-out"),
  zoomValue: document.getElementById("zoom-value")
};

// ==========================================================================
// 3. Helper Utilities & Local Storage Cache
// ==========================================================================

function saveToLocalStorage() {
  localStorage.setItem("apex_resume_data", JSON.stringify(appState));
}

function loadFromLocalStorage() {
  const cached = localStorage.getItem("apex_resume_data");
  if (cached) {
    try {
      appState = JSON.parse(cached);
    } catch (e) {
      console.error("Failed to parse cached resume data. Loading defaults.", e);
    }
  }
}

// Generate unique ID helper
function generateId(prefix = "id") {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
}

// Reinitialize Lucide Icons globally
function updateIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// ==========================================================================
// 4. Tab Navigation Management
// ==========================================================================

function initTabs() {
  elements.tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const tabId = btn.getAttribute("data-tab");
      
      elements.tabButtons.forEach(b => b.classList.remove("active"));
      elements.tabPanes.forEach(p => p.classList.remove("active"));

      btn.classList.add("active");
      document.getElementById(`tab-${tabId}`).classList.add("active");
    });
  });
}

// ==========================================================================
// 5. Data to Inputs Sync (Editor binding)
// ==========================================================================

function syncStateToInputs() {
  // Personal inputs
  elements.pName.value = appState.personal.name || "";
  elements.pTitle.value = appState.personal.title || "";
  elements.pEmail.value = appState.personal.email || "";
  elements.pPhone.value = appState.personal.phone || "";
  elements.pLocation.value = appState.personal.location || "";
  elements.pWebsite.value = appState.personal.website || "";
  elements.pLinkedin.value = appState.personal.linkedin || "";
  elements.pGithub.value = appState.personal.github || "";
  elements.pSummary.value = appState.personal.summary || "";

  // Set avatar preview thumb
  elements.avatarPreviewThumb.src = appState.personal.avatar || "";

  // Update gallery active classes
  elements.galleryThumbs.forEach(thumb => {
    const dataUrl = thumb.getAttribute("data-url");
    if (appState.personal.avatar === dataUrl) {
      thumb.classList.add("active");
    } else {
      thumb.classList.remove("active");
    }
  });

  // Dynamic Lists
  renderExperienceEditor();
  renderEducationEditor();
  renderProjectsEditor();
  renderSkillsEditor();

  // Design Settings
  elements.templateRadios.forEach(radio => {
    radio.checked = radio.value === appState.design.template;
  });
  elements.colorAccent.value = appState.design.accentColor;
  elements.colorAccentHex.textContent = appState.design.accentColor;
  elements.colorText.value = appState.design.textColor;
  elements.colorTextHex.textContent = appState.design.textColor;
  elements.colorBg.value = appState.design.bgColor;
  elements.colorBgHex.textContent = appState.design.bgColor;
  elements.selectFont.value = appState.design.fontFamily;
  elements.selectSpacing.value = appState.design.spacing;
  elements.selectFontSize.value = appState.design.fontSize;
  elements.chkAvatar.checked = appState.design.showAvatar;

  // Render Drag and drop list elements
  renderSectionOrderEditor();
}

function bindPersonalListeners() {
  const fields = ["name", "title", "email", "phone", "location", "website", "linkedin", "github", "summary"];
  fields.forEach(field => {
    let inputEl;
    if (field === "name") inputEl = elements.pName;
    else if (field === "title") inputEl = elements.pTitle;
    else if (field === "email") inputEl = elements.pEmail;
    else if (field === "phone") inputEl = elements.pPhone;
    else if (field === "location") inputEl = elements.pLocation;
    else if (field === "website") inputEl = elements.pWebsite;
    else if (field === "linkedin") inputEl = elements.pLinkedin;
    else if (field === "github") inputEl = elements.pGithub;
    else if (field === "summary") inputEl = elements.pSummary;

    if (inputEl) {
      inputEl.addEventListener("input", (e) => {
        appState.personal[field] = e.target.value;
        saveToLocalStorage();
        renderResume();
      });
    }
  });

  // Avatar Upload Listener (custom image upload)
  elements.fileAvatar.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
      appState.personal.avatar = event.target.result;
      saveToLocalStorage();
      syncStateToInputs();
      renderResume();
    };
    reader.readAsDataURL(file);
  });

  // Avatar Remove Listener
  elements.btnRemoveAvatar.addEventListener("click", () => {
    appState.personal.avatar = "";
    saveToLocalStorage();
    syncStateToInputs();
    renderResume();
  });

  // Avatar Gallery Select Listener
  elements.galleryThumbs.forEach(thumb => {
    thumb.addEventListener("click", () => {
      const dataUrl = thumb.getAttribute("data-url");
      appState.personal.avatar = dataUrl;
      saveToLocalStorage();
      syncStateToInputs();
      renderResume();
    });
  });
}
// ==========================================================================
// 6. Dynamic Form Builders (Experience, Education, Projects, Skills)
// ==========================================================================

// Experience list
function renderExperienceEditor() {
  elements.experienceList.innerHTML = "";
  appState.experience.forEach((exp, idx) => {
    const card = document.createElement("div");
    card.className = "card-item";
    card.dataset.id = exp.id;
    card.innerHTML = `
      <div class="card-header-flex">
        <div class="card-header-title">
          <i data-lucide="briefcase"></i>
          <span>${exp.role || "Untitled Job"} - ${exp.company || "Company"}</span>
        </div>
        <div class="card-actions">
          <button class="card-btn toggle-body-btn" title="Toggle collapse"><i data-lucide="chevron-down"></i></button>
          <button class="card-btn delete-btn" title="Delete job"><i data-lucide="trash-2"></i></button>
        </div>
      </div>
      <div class="card-body">
        <div class="form-grid">
          <div class="form-group">
            <label>Job Title</label>
            <input type="text" class="exp-role" value="${exp.role || ""}" placeholder="e.g. Lead Software Engineer">
          </div>
          <div class="form-group">
            <label>Company / Organization</label>
            <input type="text" class="exp-company" value="${exp.company || ""}" placeholder="e.g. CloudScale Solutions">
          </div>
          <div class="form-group">
            <label>Location</label>
            <input type="text" class="exp-location" value="${exp.location || ""}" placeholder="e.g. Seattle, WA">
          </div>
          <div class="form-group">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem;">
              <div>
                <label>Start Date</label>
                <input type="text" class="exp-start" value="${exp.startDate || ""}" placeholder="YYYY-MM or Present">
              </div>
              <div>
                <label>End Date</label>
                <input type="text" class="exp-end" value="${exp.endDate || ""}" placeholder="YYYY-MM or Present">
              </div>
            </div>
          </div>
          <div class="form-group full-width">
            <label>Roles & Responsibilities (bullet list using •)</label>
            <textarea class="exp-desc" rows="3" placeholder="• Action achieved result...">${exp.description || ""}</textarea>
          </div>
        </div>
      </div>
    `;

    // Listeners for values change
    const updateHandler = () => {
      exp.role = card.querySelector(".exp-role").value;
      exp.company = card.querySelector(".exp-company").value;
      exp.location = card.querySelector(".exp-location").value;
      exp.startDate = card.querySelector(".exp-start").value;
      exp.endDate = card.querySelector(".exp-end").value;
      exp.description = card.querySelector(".exp-desc").value;
      
      // Update heading preview text dynamically
      card.querySelector(".card-header-title span").textContent = 
        `${exp.role || "Untitled Job"} - ${exp.company || "Company"}`;
      
      saveToLocalStorage();
      renderResume();
    };

    card.querySelectorAll("input, textarea").forEach(el => {
      el.addEventListener("input", updateHandler);
    });

    // Delete handler
    card.querySelector(".delete-btn").addEventListener("click", () => {
      appState.experience = appState.experience.filter(item => item.id !== exp.id);
      saveToLocalStorage();
      renderExperienceEditor();
      renderResume();
    });

    // Toggle collapse
    card.querySelector(".card-header-flex").addEventListener("click", (e) => {
      if (e.target.closest(".delete-btn")) return;
      const body = card.querySelector(".card-body");
      const icon = card.querySelector(".toggle-body-btn i");
      body.classList.toggle("collapsed");
      if (body.classList.contains("collapsed")) {
        icon.setAttribute("data-lucide", "chevron-right");
      } else {
        icon.setAttribute("data-lucide", "chevron-down");
      }
      updateIcons();
    });

    elements.experienceList.appendChild(card);
  });
  updateIcons();
}

// Education list
function renderEducationEditor() {
  elements.educationList.innerHTML = "";
  appState.education.forEach((edu, idx) => {
    const card = document.createElement("div");
    card.className = "card-item";
    card.dataset.id = edu.id;
    card.innerHTML = `
      <div class="card-header-flex">
        <div class="card-header-title">
          <i data-lucide="graduation-cap"></i>
          <span>${edu.degree || "Degree"} - ${edu.school || "School"}</span>
        </div>
        <div class="card-actions">
          <button class="card-btn toggle-body-btn" title="Toggle collapse"><i data-lucide="chevron-down"></i></button>
          <button class="card-btn delete-btn" title="Delete edu"><i data-lucide="trash-2"></i></button>
        </div>
      </div>
      <div class="card-body">
        <div class="form-grid">
          <div class="form-group">
            <label>School / University</label>
            <input type="text" class="edu-school" value="${edu.school || ""}" placeholder="e.g. University of Washington">
          </div>
          <div class="form-group">
            <label>Degree</label>
            <input type="text" class="edu-degree" value="${edu.degree || ""}" placeholder="e.g. Master of Science">
          </div>
          <div class="form-group">
            <label>Field of Study</label>
            <input type="text" class="edu-field" value="${edu.field || ""}" placeholder="e.g. Computer Science">
          </div>
          <div class="form-group">
            <label>Dates / Graduation Year</label>
            <input type="text" class="edu-date" value="${edu.date || ""}" placeholder="e.g. 2018 to 2020">
          </div>
          <div class="form-group">
            <label>Location</label>
            <input type="text" class="edu-location" value="${edu.location || ""}" placeholder="e.g. Seattle, WA">
          </div>
          <div class="form-group full-width">
            <label>Details / GPA / Honors</label>
            <textarea class="edu-desc" rows="2" placeholder="e.g. Specialized in AI. GPA: 3.9">${edu.description || ""}</textarea>
          </div>
        </div>
      </div>
    `;

    const updateHandler = () => {
      edu.school = card.querySelector(".edu-school").value;
      edu.degree = card.querySelector(".edu-degree").value;
      edu.field = card.querySelector(".edu-field").value;
      edu.date = card.querySelector(".edu-date").value;
      edu.location = card.querySelector(".edu-location").value;
      edu.description = card.querySelector(".edu-desc").value;

      card.querySelector(".card-header-title span").textContent = 
        `${edu.degree || "Degree"} - ${edu.school || "School"}`;
      
      saveToLocalStorage();
      renderResume();
    };

    card.querySelectorAll("input, textarea").forEach(el => {
      el.addEventListener("input", updateHandler);
    });

    card.querySelector(".delete-btn").addEventListener("click", () => {
      appState.education = appState.education.filter(item => item.id !== edu.id);
      saveToLocalStorage();
      renderEducationEditor();
      renderResume();
    });

    card.querySelector(".card-header-flex").addEventListener("click", (e) => {
      if (e.target.closest(".delete-btn")) return;
      const body = card.querySelector(".card-body");
      const icon = card.querySelector(".toggle-body-btn i");
      body.classList.toggle("collapsed");
      if (body.classList.contains("collapsed")) {
        icon.setAttribute("data-lucide", "chevron-right");
      } else {
        icon.setAttribute("data-lucide", "chevron-down");
      }
      updateIcons();
    });

    elements.educationList.appendChild(card);
  });
  updateIcons();
}

// Projects list
function renderProjectsEditor() {
  elements.projectsList.innerHTML = "";
  appState.projects.forEach((proj, idx) => {
    const card = document.createElement("div");
    card.className = "card-item";
    card.dataset.id = proj.id;
    card.innerHTML = `
      <div class="card-header-flex">
        <div class="card-header-title">
          <i data-lucide="folder-git-2"></i>
          <span>${proj.name || "Untitled Project"}</span>
        </div>
        <div class="card-actions">
          <button class="card-btn toggle-body-btn" title="Toggle collapse"><i data-lucide="chevron-down"></i></button>
          <button class="card-btn delete-btn" title="Delete project"><i data-lucide="trash-2"></i></button>
        </div>
      </div>
      <div class="card-body">
        <div class="form-grid">
          <div class="form-group">
            <label>Project Name</label>
            <input type="text" class="proj-name" value="${proj.name || ""}" placeholder="e.g. NexusDB: Distributed KV Store">
          </div>
          <div class="form-group">
            <label>Role</label>
            <input type="text" class="proj-role" value="${proj.role || ""}" placeholder="e.g. Lead Developer / Creator">
          </div>
          <div class="form-group">
            <label>Project Link URL</label>
            <input type="url" class="proj-link" value="${proj.link || ""}" placeholder="e.g. https://github.com/...">
          </div>
          <div class="form-group">
            <label>Technologies Used</label>
            <input type="text" class="proj-tech" value="${proj.tech || ""}" placeholder="e.g. React, Node.js, WebAssembly">
          </div>
          <div class="form-group full-width">
            <label>Description</label>
            <textarea class="proj-desc" rows="3" placeholder="Describe achievements, technical hurdles overcome...">${proj.description || ""}</textarea>
          </div>
        </div>
      </div>
    `;

    const updateHandler = () => {
      proj.name = card.querySelector(".proj-name").value;
      proj.role = card.querySelector(".proj-role").value;
      proj.link = card.querySelector(".proj-link").value;
      proj.tech = card.querySelector(".proj-tech").value;
      proj.description = card.querySelector(".proj-desc").value;

      card.querySelector(".card-header-title span").textContent = proj.name || "Untitled Project";

      saveToLocalStorage();
      renderResume();
    };

    card.querySelectorAll("input, textarea").forEach(el => {
      el.addEventListener("input", updateHandler);
    });

    card.querySelector(".delete-btn").addEventListener("click", () => {
      appState.projects = appState.projects.filter(item => item.id !== proj.id);
      saveToLocalStorage();
      renderProjectsEditor();
      renderResume();
    });

    card.querySelector(".card-header-flex").addEventListener("click", (e) => {
      if (e.target.closest(".delete-btn")) return;
      const body = card.querySelector(".card-body");
      const icon = card.querySelector(".toggle-body-btn i");
      body.classList.toggle("collapsed");
      if (body.classList.contains("collapsed")) {
        icon.setAttribute("data-lucide", "chevron-right");
      } else {
        icon.setAttribute("data-lucide", "chevron-down");
      }
      updateIcons();
    });

    elements.projectsList.appendChild(card);
  });
  updateIcons();
}

// Skills Category list
function renderSkillsEditor() {
  elements.skillsList.innerHTML = "";
  appState.skills.forEach((skill, idx) => {
    const card = document.createElement("div");
    card.className = "card-item";
    card.dataset.id = skill.id;
    card.innerHTML = `
      <div class="card-header-flex">
        <div class="card-header-title">
          <i data-lucide="award"></i>
          <span>${skill.category || "Skill Category"}</span>
        </div>
        <div class="card-actions">
          <button class="card-btn toggle-body-btn" title="Toggle collapse"><i data-lucide="chevron-down"></i></button>
          <button class="card-btn delete-btn" title="Delete category"><i data-lucide="trash-2"></i></button>
        </div>
      </div>
      <div class="card-body">
        <div class="form-grid">
          <div class="form-group">
            <label>Category Title</label>
            <input type="text" class="skill-cat" value="${skill.category || ""}" placeholder="e.g. Programming Languages">
          </div>
          <div class="form-group">
            <label>Skills (comma separated list)</label>
            <input type="text" class="skill-items" value="${skill.items || ""}" placeholder="e.g. JavaScript, Go, HTML/CSS">
          </div>
        </div>
      </div>
    `;

    const updateHandler = () => {
      skill.category = card.querySelector(".skill-cat").value;
      skill.items = card.querySelector(".skill-items").value;

      card.querySelector(".card-header-title span").textContent = skill.category || "Skill Category";

      saveToLocalStorage();
      renderResume();
    };

    card.querySelectorAll("input").forEach(el => {
      el.addEventListener("input", updateHandler);
    });

    card.querySelector(".delete-btn").addEventListener("click", () => {
      appState.skills = appState.skills.filter(item => item.id !== skill.id);
      saveToLocalStorage();
      renderSkillsEditor();
      renderResume();
    });

    card.querySelector(".card-header-flex").addEventListener("click", (e) => {
      if (e.target.closest(".delete-btn")) return;
      const body = card.querySelector(".card-body");
      const icon = card.querySelector(".toggle-body-btn i");
      body.classList.toggle("collapsed");
      if (body.classList.contains("collapsed")) {
        icon.setAttribute("data-lucide", "chevron-right");
      } else {
        icon.setAttribute("data-lucide", "chevron-down");
      }
      updateIcons();
    });

    elements.skillsList.appendChild(card);
  });
  updateIcons();
}

// Add actions listeners
function bindAddActionListeners() {
  elements.addExperience.addEventListener("click", () => {
    appState.experience.push({
      id: generateId("exp"),
      role: "",
      company: "",
      location: "",
      startDate: "",
      endDate: "",
      description: ""
    });
    saveToLocalStorage();
    renderExperienceEditor();
    renderResume();
  });

  elements.addEducation.addEventListener("click", () => {
    appState.education.push({
      id: generateId("edu"),
      school: "",
      degree: "",
      field: "",
      location: "",
      date: "",
      description: ""
    });
    saveToLocalStorage();
    renderEducationEditor();
    renderResume();
  });

  elements.addProject.addEventListener("click", () => {
    appState.projects.push({
      id: generateId("proj"),
      name: "",
      role: "",
      link: "",
      tech: "",
      description: ""
    });
    saveToLocalStorage();
    renderProjectsEditor();
    renderResume();
  });

  elements.addSkillGroup.addEventListener("click", () => {
    appState.skills.push({
      id: generateId("skill"),
      category: "",
      items: ""
    });
    saveToLocalStorage();
    renderSkillsEditor();
    renderResume();
  });
}

// ==========================================================================
// 7. Design Configuration Handlers & Sortable order list
// ==========================================================================

function bindDesignListeners() {
  // Template radios
  elements.templateRadios.forEach(radio => {
    radio.addEventListener("change", () => {
      if (radio.checked) {
        appState.design.template = radio.value;
        saveToLocalStorage();
        renderResume();
      }
    });
  });

  // Colors
  elements.colorAccent.addEventListener("input", (e) => {
    appState.design.accentColor = e.target.value;
    elements.colorAccentHex.textContent = e.target.value;
    saveToLocalStorage();
    applyDesignVariables();
  });
  elements.colorText.addEventListener("input", (e) => {
    appState.design.textColor = e.target.value;
    elements.colorTextHex.textContent = e.target.value;
    saveToLocalStorage();
    applyDesignVariables();
  });
  elements.colorBg.addEventListener("input", (e) => {
    appState.design.bgColor = e.target.value;
    elements.colorBgHex.textContent = e.target.value;
    saveToLocalStorage();
    applyDesignVariables();
  });

  // Layout drop downs
  elements.selectFont.addEventListener("change", (e) => {
    appState.design.fontFamily = e.target.value;
    saveToLocalStorage();
    applyDesignVariables();
  });
  elements.selectSpacing.addEventListener("change", (e) => {
    appState.design.spacing = e.target.value;
    saveToLocalStorage();
    applyDesignVariables();
  });
  elements.selectFontSize.addEventListener("change", (e) => {
    appState.design.fontSize = e.target.value;
    saveToLocalStorage();
    applyDesignVariables();
  });

  // Avatar switch
  elements.chkAvatar.addEventListener("change", (e) => {
    appState.design.showAvatar = e.target.checked;
    saveToLocalStorage();
    renderResume();
  });
}

// Reordering sections in design tab
function renderSectionOrderEditor() {
  elements.sectionOrderList.innerHTML = "";
  appState.design.sectionOrder.forEach((sec, idx) => {
    const li = document.createElement("li");
    li.className = "sort-item";
    li.dataset.section = sec;
    
    let label = "";
    if (sec === "summary") label = "Professional Summary";
    else if (sec === "experience") label = "Work Experience";
    else if (sec === "projects") label = "Projects";
    else if (sec === "education") label = "Education";
    else if (sec === "skills") label = "Skills";

    li.innerHTML = `
      <span class="sort-handle"><i data-lucide="grip-vertical"></i></span>
      <span>${label}</span>
      <div class="sort-arrows">
        <button class="sort-arrow-up" title="Move up"><i data-lucide="chevron-up"></i></button>
        <button class="sort-arrow-down" title="Move down"><i data-lucide="chevron-down"></i></button>
      </div>
    `;

    // Arrow controls
    li.querySelector(".sort-arrow-up").addEventListener("click", () => {
      if (idx > 0) {
        const temp = appState.design.sectionOrder[idx];
        appState.design.sectionOrder[idx] = appState.design.sectionOrder[idx - 1];
        appState.design.sectionOrder[idx - 1] = temp;
        saveToLocalStorage();
        renderSectionOrderEditor();
        renderResume();
      }
    });

    li.querySelector(".sort-arrow-down").addEventListener("click", () => {
      if (idx < appState.design.sectionOrder.length - 1) {
        const temp = appState.design.sectionOrder[idx];
        appState.design.sectionOrder[idx] = appState.design.sectionOrder[idx + 1];
        appState.design.sectionOrder[idx + 1] = temp;
        saveToLocalStorage();
        renderSectionOrderEditor();
        renderResume();
      }
    });

    elements.sectionOrderList.appendChild(li);
  });
  updateIcons();
}

function applyDesignVariables() {
  const sheet = elements.resumeSheet;
  
  // Apply design variables in sheet inline-style
  sheet.style.setProperty("--accent-color", appState.design.accentColor);
  sheet.style.setProperty("--text-color", appState.design.textColor);
  sheet.style.setProperty("--bg-color", appState.design.bgColor);
  sheet.style.setProperty("--font-family", appState.design.fontFamily);
  sheet.style.setProperty("--base-font-size", appState.design.fontSize);

  // Set spacing & template classes
  sheet.className = `resume-sheet template-${appState.design.template} spacing-${appState.design.spacing}`;
}

// ==========================================================================
// 8. HTML Renderer (Live Preview Builder)
// ==========================================================================

function renderResume() {
  applyDesignVariables();

  const temp = appState.design.template;
  let html = "";

  if (temp === "sidebar") {
    html = renderSidebarTemplate();
  } else if (temp === "executive") {
    html = renderExecutiveTemplate();
  } else {
    html = renderModernTemplate();
  }

  elements.resumeSheet.innerHTML = html;
  updateIcons();
}

// Template 1: Modern Minimalist
function renderModernTemplate() {
  const p = appState.personal;
  
  // Header
  let headerHtml = `
    <div class="res-header">
      <div class="res-header-info">
        <h1 class="res-name">${p.name || "Your Name"}</h1>
        <div class="res-title res-accent-text">${p.title || "Job Title"}</div>
        <div class="res-contact-grid">
          ${p.email ? `<div class="res-contact-item"><i data-lucide="mail"></i> <span>${p.email}</span></div>` : ""}
          ${p.phone ? `<div class="res-contact-item"><i data-lucide="phone"></i> <span>${p.phone}</span></div>` : ""}
          ${p.location ? `<div class="res-contact-item"><i data-lucide="map-pin"></i> <span>${p.location}</span></div>` : ""}
          ${p.website ? `<div class="res-contact-item"><i data-lucide="globe"></i> <span><a href="${p.website}" target="_blank">${p.website.replace(/^https?:\/\//, '')}</a></span></div>` : ""}
          ${p.linkedin ? `<div class="res-contact-item"><i data-lucide="linkedin"></i> <span><a href="${p.linkedin}" target="_blank">LinkedIn</a></span></div>` : ""}
          ${p.github ? `<div class="res-contact-item"><i data-lucide="github"></i> <span><a href="${p.github}" target="_blank">GitHub</a></span></div>` : ""}
        </div>
      </div>
      ${appState.design.showAvatar && p.avatar ? `<img src="${p.avatar}" alt="${p.name}" class="res-avatar">` : ""}
    </div>
  `;

  // Dynamic Content sections ordered
  let sectionsHtml = "";
  appState.design.sectionOrder.forEach(sec => {
    if (sec === "summary" && p.summary) {
      sectionsHtml += `
        <div class="resume-section" id="res-section-summary">
          <h2 class="resume-section-title res-accent-border">Professional Summary</h2>
          <div class="resume-item-desc">${p.summary}</div>
        </div>
      `;
    } 
    else if (sec === "experience" && appState.experience.length > 0) {
      let expItemsHtml = "";
      appState.experience.forEach(exp => {
        if (!exp.role && !exp.company) return;
        expItemsHtml += `
          <div class="resume-item">
            <div class="resume-item-header">
              <span class="resume-item-title">${exp.role || "Role"}</span>
              <span class="resume-item-org res-accent-text">${exp.company || "Company"}</span>
            </div>
            <div class="resume-item-meta">
              <span>${exp.location || ""}</span>
              <span>${exp.startDate || ""} - ${exp.endDate || ""}</span>
            </div>
            ${exp.description ? `<div class="resume-item-desc">${formatDescription(exp.description)}</div>` : ""}
          </div>
        `;
      });
      if (expItemsHtml) {
        sectionsHtml += `
          <div class="resume-section" id="res-section-experience">
            <h2 class="resume-section-title res-accent-border">Work Experience</h2>
            ${expItemsHtml}
          </div>
        `;
      }
    } 
    else if (sec === "projects" && appState.projects.length > 0) {
      let projItemsHtml = "";
      appState.projects.forEach(proj => {
        if (!proj.name) return;
        projItemsHtml += `
          <div class="resume-item">
            <div class="resume-item-header">
              <span class="resume-item-title">
                ${proj.name} 
                ${proj.link ? `<a href="${proj.link}" target="_blank" style="font-size: 0.8rem; font-weight: normal; color: var(--accent-color); margin-left: 0.5rem; text-decoration: none;"><i data-lucide="external-link" style="width:12px; height:12px; vertical-align:middle;"></i></a>` : ""}
              </span>
              <span class="resume-item-org res-accent-text">${proj.role || ""}</span>
            </div>
            ${proj.tech ? `<div class="resume-item-meta"><span>Technologies: ${proj.tech}</span></div>` : ""}
            ${proj.description ? `<div class="resume-item-desc">${proj.description}</div>` : ""}
          </div>
        `;
      });
      if (projItemsHtml) {
        sectionsHtml += `
          <div class="resume-section" id="res-section-projects">
            <h2 class="resume-section-title res-accent-border">Projects</h2>
            ${projItemsHtml}
          </div>
        `;
      }
    } 
    else if (sec === "education" && appState.education.length > 0) {
      let eduItemsHtml = "";
      appState.education.forEach(edu => {
        if (!edu.degree && !edu.school) return;
        eduItemsHtml += `
          <div class="resume-item">
            <div class="resume-item-header">
              <span class="resume-item-title">${edu.degree || "Degree"} ${edu.field ? `in ${edu.field}` : ""}</span>
              <span class="resume-item-org res-accent-text">${edu.school || "School"}</span>
            </div>
            <div class="resume-item-meta">
              <span>${edu.location || ""}</span>
              <span>${edu.date || ""}</span>
            </div>
            ${edu.description ? `<div class="resume-item-desc">${edu.description}</div>` : ""}
          </div>
        `;
      });
      if (eduItemsHtml) {
        sectionsHtml += `
          <div class="resume-section" id="res-section-education">
            <h2 class="resume-section-title res-accent-border">Education</h2>
            ${eduItemsHtml}
          </div>
        `;
      }
    } 
    else if (sec === "skills" && appState.skills.length > 0) {
      let skillsItemsHtml = "";
      appState.skills.forEach(skill => {
        if (!skill.category && !skill.items) return;
        skillsItemsHtml += `
          <div class="resume-skill-cat">
            <span class="resume-skill-cat-title">${skill.category || "Category"}:</span>
            <span class="resume-skill-cat-items">${skill.items || ""}</span>
          </div>
        `;
      });
      if (skillsItemsHtml) {
        sectionsHtml += `
          <div class="resume-section" id="res-section-skills">
            <h2 class="resume-section-title res-accent-border">Skills</h2>
            <div class="resume-skills-grid">
              ${skillsItemsHtml}
            </div>
          </div>
        `;
      }
    }
  });

  return headerHtml + sectionsHtml;
}

// Template 2: Creative Sidebar
function renderSidebarTemplate() {
  const p = appState.personal;

  // 1. Sidebar Column (Left)
  let sidebarHtml = `
    <div class="res-sidebar-col">
      <div class="res-header">
        ${appState.design.showAvatar && p.avatar ? `<img src="${p.avatar}" alt="${p.name}" class="res-avatar">` : ""}
        <h1 class="res-name">${p.name || "Your Name"}</h1>
        <div class="res-title res-accent-text">${p.title || "Job Title"}</div>
      </div>
      
      <div class="res-contact-list">
        ${p.email ? `<div class="res-contact-item"><i data-lucide="mail"></i> <span><a href="mailto:${p.email}">${p.email}</a></span></div>` : ""}
        ${p.phone ? `<div class="res-contact-item"><i data-lucide="phone"></i> <span>${p.phone}</span></div>` : ""}
        ${p.location ? `<div class="res-contact-item"><i data-lucide="map-pin"></i> <span>${p.location}</span></div>` : ""}
        ${p.website ? `<div class="res-contact-item"><i data-lucide="globe"></i> <span><a href="${p.website}" target="_blank">${p.website.replace(/^https?:\/\//, '')}</a></span></div>` : ""}
        ${p.linkedin ? `<div class="res-contact-item"><i data-lucide="linkedin"></i> <span><a href="${p.linkedin}" target="_blank">LinkedIn</a></span></div>` : ""}
        ${p.github ? `<div class="res-contact-item"><i data-lucide="github"></i> <span><a href="${p.github}" target="_blank">GitHub</a></span></div>` : ""}
      </div>
  `;

  // Render sidebar-specific skills lists
  const skillSectionOrderIndex = appState.design.sectionOrder.indexOf("skills");
  if (skillSectionOrderIndex !== -1 && appState.skills.length > 0) {
    let sidebarSkills = `
      <div class="sidebar-skills">
        <h3 class="res-sidebar-section-title">Skills</h3>
        <div class="sidebar-skills-list">
    `;
    appState.skills.forEach(skill => {
      if (!skill.category && !skill.items) return;
      const tags = skill.items.split(",").map(t => t.trim()).filter(Boolean);
      sidebarSkills += `
        <div class="sidebar-skill-group">
          <div class="sidebar-skill-cat-title">${skill.category}</div>
          <div class="sidebar-skill-tags">
            ${tags.map(tag => `<span class="sidebar-skill-tag">${tag}</span>`).join('')}
          </div>
        </div>
      `;
    });
    sidebarSkills += `
        </div>
      </div>
    `;
    sidebarHtml += sidebarSkills;
  }

  sidebarHtml += `</div>`; // Close sidebar column

  // 2. Main Column (Right)
  let mainHtml = `<div class="res-main-col">`;
  appState.design.sectionOrder.forEach(sec => {
    // Summary
    if (sec === "summary" && p.summary) {
      mainHtml += `
        <div class="resume-section">
          <h2 class="resume-section-title">Profile Summary</h2>
          <div class="resume-item-desc">${p.summary}</div>
        </div>
      `;
    }
    // Experience
    else if (sec === "experience" && appState.experience.length > 0) {
      let items = "";
      appState.experience.forEach(exp => {
        if (!exp.role && !exp.company) return;
        items += `
          <div class="resume-item">
            <div class="resume-item-header">
              <span class="resume-item-title">${exp.role || "Role"}</span>
              <span class="resume-item-org res-accent-text">${exp.company || "Company"}</span>
            </div>
            <div class="resume-item-meta">
              <span>${exp.location || ""}</span>
              <span>${exp.startDate || ""} - ${exp.endDate || ""}</span>
            </div>
            ${exp.description ? `<div class="resume-item-desc">${formatDescription(exp.description)}</div>` : ""}
          </div>
        `;
      });
      if (items) {
        mainHtml += `
          <div class="resume-section">
            <h2 class="resume-section-title">Experience</h2>
            ${items}
          </div>
        `;
      }
    }
    // Projects
    else if (sec === "projects" && appState.projects.length > 0) {
      let items = "";
      appState.projects.forEach(proj => {
        if (!proj.name) return;
        items += `
          <div class="resume-item">
            <div class="resume-item-header">
              <span class="resume-item-title">
                ${proj.name}
                ${proj.link ? `<a href="${proj.link}" target="_blank" style="font-size: 0.8rem; color: var(--accent-color); text-decoration: none;"><i data-lucide="external-link" style="width:12px; height:12px; margin-left:0.25rem;"></i></a>` : ""}
              </span>
              <span class="resume-item-org res-accent-text">${proj.role || ""}</span>
            </div>
            ${proj.tech ? `<div class="resume-item-meta"><span>Technologies: ${proj.tech}</span></div>` : ""}
            ${proj.description ? `<div class="resume-item-desc">${proj.description}</div>` : ""}
          </div>
        `;
      });
      if (items) {
        mainHtml += `
          <div class="resume-section">
            <h2 class="resume-section-title">Projects</h2>
            ${items}
          </div>
        `;
      }
    }
    // Education
    else if (sec === "education" && appState.education.length > 0) {
      let items = "";
      appState.education.forEach(edu => {
        if (!edu.degree && !edu.school) return;
        items += `
          <div class="resume-item">
            <div class="resume-item-header">
              <span class="resume-item-title">${edu.degree || "Degree"} ${edu.field ? `in ${edu.field}` : ""}</span>
              <span class="resume-item-org res-accent-text">${edu.school || "School"}</span>
            </div>
            <div class="resume-item-meta">
              <span>${edu.location || ""}</span>
              <span>${edu.date || ""}</span>
            </div>
            ${edu.description ? `<div class="resume-item-desc">${edu.description}</div>` : ""}
          </div>
        `;
      });
      if (items) {
        mainHtml += `
          <div class="resume-section">
            <h2 class="resume-section-title">Education</h2>
            ${items}
          </div>
        `;
      }
    }
  });

  mainHtml += `</div>`; // Close main column

  return sidebarHtml + mainHtml;
}

// Template 3: Executive Elegant
function renderExecutiveTemplate() {
  const p = appState.personal;

  // Header
  let headerHtml = `
    <div class="res-header">
      <div class="res-header-flex">
        ${appState.design.showAvatar && p.avatar ? `<img src="${p.avatar}" alt="${p.name}" class="res-avatar">` : ""}
        <div>
          <h1 class="res-name">${p.name || "Your Name"}</h1>
          <div class="res-title">${p.title || "Job Title"}</div>
        </div>
      </div>
      <div class="res-contact-grid">
        ${p.email ? `<div class="res-contact-item"><i data-lucide="mail"></i> <span><a href="mailto:${p.email}">${p.email}</a></span></div>` : ""}
        ${p.phone ? `<div class="res-contact-item"><i data-lucide="phone"></i> <span>${p.phone}</span></div>` : ""}
        ${p.location ? `<div class="res-contact-item"><i data-lucide="map-pin"></i> <span>${p.location}</span></div>` : ""}
        ${p.website ? `<div class="res-contact-item"><i data-lucide="globe"></i> <span><a href="${p.website}" target="_blank">${p.website.replace(/^https?:\/\//, '')}</a></span></div>` : ""}
        ${p.linkedin ? `<div class="res-contact-item"><i data-lucide="linkedin"></i> <span><a href="${p.linkedin}" target="_blank">LinkedIn</a></span></div>` : ""}
        ${p.github ? `<div class="res-contact-item"><i data-lucide="github"></i> <span><a href="${p.github}" target="_blank">GitHub</a></span></div>` : ""}
      </div>
    </div>
  `;

  // Dynamic Content sections ordered
  let sectionsHtml = "";
  appState.design.sectionOrder.forEach(sec => {
    if (sec === "summary" && p.summary) {
      sectionsHtml += `
        <div class="resume-section">
          <h2 class="resume-section-title">Executive Summary</h2>
          <div class="resume-item-desc" style="text-align: justify;">${p.summary}</div>
        </div>
      `;
    } 
    else if (sec === "experience" && appState.experience.length > 0) {
      let items = "";
      appState.experience.forEach(exp => {
        if (!exp.role && !exp.company) return;
        items += `
          <div class="resume-item">
            <div class="resume-item-header">
              <span class="resume-item-title">${exp.role || "Role"}</span>
              <span class="resume-item-org res-accent-text">${exp.company || "Company"}</span>
            </div>
            <div class="resume-item-meta">
              <span>${exp.location || ""}</span>
              <span>${exp.startDate || ""} - ${exp.endDate || ""}</span>
            </div>
            ${exp.description ? `<div class="resume-item-desc">${formatDescription(exp.description)}</div>` : ""}
          </div>
        `;
      });
      if (items) {
        sectionsHtml += `
          <div class="resume-section">
            <h2 class="resume-section-title">Professional History</h2>
            ${items}
          </div>
        `;
      }
    } 
    else if (sec === "projects" && appState.projects.length > 0) {
      let items = "";
      appState.projects.forEach(proj => {
        if (!proj.name) return;
        items += `
          <div class="resume-item">
            <div class="resume-item-header">
              <span class="resume-item-title">
                ${proj.name}
                ${proj.link ? `<a href="${proj.link}" target="_blank" style="font-size: 0.8rem; color: var(--accent-color); text-decoration: none;"><i data-lucide="external-link" style="width:12px; height:12px; margin-left:0.25rem;"></i></a>` : ""}
              </span>
              <span class="resume-item-org res-accent-text">${proj.role || ""}</span>
            </div>
            ${proj.tech ? `<div class="resume-item-meta"><span>Keywords: ${proj.tech}</span></div>` : ""}
            ${proj.description ? `<div class="resume-item-desc">${proj.description}</div>` : ""}
          </div>
        `;
      });
      if (items) {
        sectionsHtml += `
          <div class="resume-section">
            <h2 class="resume-section-title">Selected Projects</h2>
            ${items}
          </div>
        `;
      }
    } 
    else if (sec === "education" && appState.education.length > 0) {
      let items = "";
      appState.education.forEach(edu => {
        if (!edu.degree && !edu.school) return;
        items += `
          <div class="resume-item">
            <div class="resume-item-header">
              <span class="resume-item-title">${edu.degree || "Degree"} ${edu.field ? `in ${edu.field}` : ""}</span>
              <span class="resume-item-org res-accent-text">${edu.school || "School"}</span>
            </div>
            <div class="resume-item-meta">
              <span>${edu.location || ""}</span>
              <span>${edu.date || ""}</span>
            </div>
            ${edu.description ? `<div class="resume-item-desc">${edu.description}</div>` : ""}
          </div>
        `;
      });
      if (items) {
        sectionsHtml += `
          <div class="resume-section">
            <h2 class="resume-section-title">Academic Credentials</h2>
            ${items}
          </div>
        `;
      }
    } 
    else if (sec === "skills" && appState.skills.length > 0) {
      let items = "";
      appState.skills.forEach(skill => {
        if (!skill.category && !skill.items) return;
        items += `
          <div class="resume-skill-cat">
            <span class="resume-skill-cat-title">${skill.category}:</span>
            <span class="resume-skill-cat-items">${skill.items || ""}</span>
          </div>
        `;
      });
      if (items) {
        sectionsHtml += `
          <div class="resume-section">
            <h2 class="resume-section-title">Technical Expertise</h2>
            <div class="resume-skills-grid">
              ${items}
            </div>
          </div>
        `;
      }
    }
  });

  return headerHtml + sectionsHtml;
}

// Convert newline bullet characters into HTML lists nicely
function formatDescription(desc) {
  if (!desc) return "";
  const lines = desc.split("\n").map(l => l.trim()).filter(Boolean);
  let bullets = [];
  let html = "";
  
  lines.forEach(line => {
    if (line.startsWith("•") || line.startsWith("-") || line.startsWith("*")) {
      bullets.push(line.replace(/^[•\-*]\s*/, ""));
    } else {
      if (bullets.length > 0) {
        html += `<ul>${bullets.map(b => `<li>${b}</li>`).join('')}</ul>`;
        bullets = [];
      }
      html += `<p>${line}</p>`;
    }
  });
  
  if (bullets.length > 0) {
    html += `<ul>${bullets.map(b => `<li>${b}</li>`).join('')}</ul>`;
  }
  
  return html || desc;
}

// ==========================================================================
// 9. Zooming, Importing/Exporting and Printing Controls
// ==========================================================================

function bindToolbarActions() {
  // Zooming
  elements.zoomIn.addEventListener("click", () => {
    if (zoomFactor < 1.5) {
      zoomFactor += 0.1;
      applyZoom();
    }
  });

  elements.zoomOut.addEventListener("click", () => {
    if (zoomFactor > 0.5) {
      zoomFactor -= 0.1;
      applyZoom();
    }
  });

  function applyZoom() {
    elements.resumeSheet.style.transform = `scale(${zoomFactor})`;
    elements.zoomValue.textContent = `${Math.round(zoomFactor * 100)}%`;
  }

  // PDF Download using html2pdf
  elements.btnDownloadPdf.addEventListener("click", () => {
    const element = elements.resumeSheet;
    const opt = {
      margin: 0,
      filename: `${appState.personal.name || 'resume'}-${new Date().toISOString().slice(0, 10)}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2,
        useCORS: true,
        letterRendering: true,
        width: 210 * 3.78, // A4 width in px
        height: 297 * 3.78 // A4 height in px
      },
      jsPDF: { 
        unit: 'mm', 
        format: 'a4', 
        orientation: 'portrait'
      }
    };
    
    // Show loading state
    const originalText = elements.btnDownloadPdf.innerHTML;
    elements.btnDownloadPdf.innerHTML = '<i data-lucide="loader"></i> Generating PDF...';
    elements.btnDownloadPdf.disabled = true;
    updateIcons();
    
    // Generate PDF
    html2pdf().set(opt).from(element).save().then(() => {
      // Reset button state
      elements.btnDownloadPdf.innerHTML = originalText;
      elements.btnDownloadPdf.disabled = false;
      updateIcons();
    }).catch((error) => {
      console.error('PDF generation failed:', error);
      elements.btnDownloadPdf.innerHTML = originalText;
      elements.btnDownloadPdf.disabled = false;
      alert('Failed to generate PDF. Please try again or use the Print option.');
      updateIcons();
    });
  });

  // Print
  elements.btnPrint.addEventListener("click", () => {
    window.print();
  });

  // Export JSON file
  elements.btnExport.addEventListener("click", () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appState, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `apex-resume-${appState.personal.name.toLowerCase().replace(/\s+/g, '-')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  });

  // Import JSON file
  elements.btnImport.addEventListener("click", () => {
    elements.fileImport.click();
  });

  elements.fileImport.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
      try {
        const parsed = JSON.parse(event.target.result);
        
        // Simple schema validation
        if (parsed.personal && parsed.experience && parsed.education && parsed.skills) {
          appState = parsed;
          saveToLocalStorage();
          syncStateToInputs();
          renderResume();
          alert("Resume data imported successfully!");
        } else {
          alert("Invalid file schema. Please upload a valid ApexResume JSON file.");
        }
      } catch (err) {
        alert("Failed to parse JSON file.");
        console.error(err);
      }
    };
    reader.readAsText(file);
    // Reset file input value so same file can be loaded again
    elements.fileImport.value = "";
  });

  // Reset/Reload sample defaults
  elements.btnLoadSample.addEventListener("click", () => {
    if (confirm("This will overwrite your current changes. Are you sure you want to load sample data?")) {
      appState = JSON.parse(JSON.stringify(DEFAULT_DATA));
      saveToLocalStorage();
      syncStateToInputs();
      renderResume();
    }
  });
}

// ==========================================================================
// 10. Initialization Entrypoint
// ==========================================================================

function init() {
  loadFromLocalStorage();
  syncStateToInputs();
  bindPersonalListeners();
  bindAddActionListeners();
  bindDesignListeners();
  bindToolbarActions();
  initTabs();
  renderResume();
}

window.addEventListener("DOMContentLoaded", init);