import { useEffect, useMemo, useState } from "react";
import "./App.css";

const starterProjects = [
  {
    id: 1,
    name: "My First Travel Vlog",
    category: "Travel Vlog",
    date: "Today",
    duration: "08:42",
    status: "Draft",
    thumbnail: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900"
  },
  {
    id: 2,
    name: "The Beauty of Nature",
    category: "Cinematic",
    date: "Yesterday",
    duration: "05:18",
    status: "Editing",
    thumbnail: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900"
  },
  {
    id: 3,
    name: "My Daily Routine",
    category: "Lifestyle",
    date: "Dec 15, 2026",
    duration: "12:30",
    status: "Draft",
    thumbnail: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900"
  }
];

const navigation = [
  {
    heading: "WORKSPACE",
    items: ["Dashboard", "My Projects", "Video Editor"]
  },
  {
    heading: "CREATION STUDIO",
    items: ["AI Studio", "Media Library", "Music Library", "Templates", "Thumbnail Studio"]
  }
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [projects, setProjects] = useState(() => {
    const savedProjects = localStorage.getItem("vexora-projects");
    return savedProjects ? JSON.parse(savedProjects) : starterProjects;
  });
  const [search, setSearch] = useState("");
  const [projectName, setProjectName] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("vexora-projects", JSON.stringify(projects));
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const searchText = search.trim().toLowerCase();
    return projects.filter((project) =>
      project.name.toLowerCase().includes(searchText)
    );
  }, [projects, search]);

  function createProject(event) {
    event.preventDefault();

    const cleanName = projectName.trim();
    if (!cleanName) return;

    const newProject = {
      id: Date.now(),
      name: cleanName,
      category: "New Project",
      date: "Just now",
      duration: "00:00",
      status: "Draft",
      thumbnail: ""
    };

    setProjects((currentProjects) => [newProject, ...currentProjects]);
    setProjectName("");
    setShowModal(false);
    setActivePage("My Projects");
  }

  function deleteProject(projectId) {
    const confirmed = window.confirm("Delete this project?");
    if (!confirmed) return;

    setProjects((currentProjects) =>
      currentProjects.filter((project) => project.id !== projectId)
    );
  }

  function openPage(pageName) {
    setActivePage(pageName);
    setMobileMenuOpen(false);
  }

  const editingCount = projects.filter(
    (project) => project.status === "Editing"
  ).length;

  const readyCount = projects.filter(
    (project) => project.status === "Ready"
  ).length;

  return (
    <div className="app-layout">
      {mobileMenuOpen && (
        <button
          className="mobile-overlay"
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileMenuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">V</div>
          <div>
            <h2>VEXORA</h2>
            <p>CREATIVE STUDIO</p>
          </div>
          <button
            className="close-sidebar"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            ×
          </button>
        </div>

        <button className="create-sidebar-button" onClick={() => setShowModal(true)}>
          <span>＋</span> Create New Project
        </button>

        <nav className="navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.heading}>
              <p className="nav-heading">{group.heading}</p>
              {group.items.map((item) => (
                <button
                  key={item}
                  className={`nav-item ${activePage === item ? "active" : ""}`}
                  onClick={() => openPage(item)}
                >
                  <span className="nav-symbol">
                    {item === "Dashboard" && "▦"}
                    {item === "My Projects" && "▤"}
                    {item === "Video Editor" && "▹"}
                    {item === "AI Studio" && "✧"}
                    {item === "Media Library" && "▧"}
                    {item === "Music Library" && "♫"}
                    {item === "Templates" && "▣"}
                    {item === "Thumbnail Studio" && "▧"}
                  </span>
                  {item}
                  {item === "AI Studio" && <span className="new-label">NEW</span>}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="storage-card">
            <div className="storage-title">☁ Cloud Storage</div>
            <div className="storage-track"><span /></div>
            <p>2.4 GB <span>of 10 GB used</span></p>
          </div>
          <button
            className={`nav-item ${activePage === "Settings" ? "active" : ""}`}
            onClick={() => openPage("Settings")}
          >
            <span className="nav-symbol">⚙</span> Settings
          </button>
          <div className="profile-card">
            <div className="profile-avatar">V</div>
            <div>
              <strong>Video Creator</strong>
              <span>Free Plan</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
            >
              ☰
            </button>
            <div className="breadcrumb">
              Workspace <span>/</span> <strong>{activePage}</strong>
            </div>
          </div>

          <div className="topbar-right">
            <label className="search-box">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search projects..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <button className="notification-button" aria-label="Notifications">♧</button>
            <div className="top-avatar">V</div>
          </div>
        </header>

        <div className="page-content">
          {activePage === "Dashboard" || activePage === "My Projects" ? (
            <>
              <section className="welcome-section">
                <div>
                  <div className="welcome-label"><span /> YOUR CREATIVE WORKSPACE</div>
                  <h1>
                    {activePage === "Dashboard" ? (
                      <>Create something <em>amazing.</em></>
                    ) : (
                      <>Your <em>projects.</em></>
                    )}
                  </h1>
                  <p>Bring your ideas to life with powerful video editing tools.</p>
                </div>
                <button className="gold-button" onClick={() => setShowModal(true)}>
                  ＋ New Project
                </button>
              </section>

              <section className="stats-grid">
                <div className="stat-card">
                  <span className="stat-icon">▤</span>
                  <p>Total Projects</p>
                  <strong>{projects.length}</strong>
                  <small>Your creative collection</small>
                </div>
                <div className="stat-card">
                  <span className="stat-icon">▹</span>
                  <p>Videos in Progress</p>
                  <strong>{editingCount}</strong>
                  <small>Currently being edited</small>
                </div>
                <div className="stat-card">
                  <span className="stat-icon">✓</span>
                  <p>Ready to Export</p>
                  <strong>{readyCount}</strong>
                  <small>Completed projects</small>
                </div>
                <div className="stat-card">
                  <span className="stat-icon">◷</span>
                  <p>Editing Time</p>
                  <strong>--</strong>
                  <small>Tracking coming soon</small>
                </div>
              </section>

              {activePage === "Dashboard" && (
                <section className="content-section">
                  <div className="section-heading">
                    <div>
                      <h2>Quick Create</h2>
                      <p>Choose how you want to start creating.</p>
                    </div>
                  </div>
                  <div className="quick-grid">
                    <button className="quick-card" onClick={() => setShowModal(true)}>
                      <span className="quick-icon">▹</span>
                      <span><strong>New Video</strong><small>Start a project from scratch</small></span>
                      <b>→</b>
                    </button>
                    <button className="quick-card" onClick={() => openPage("AI Studio")}>
                      <span className="quick-icon">✧</span>
                      <span><strong>AI Studio</strong><small>Explore AI creation tools</small></span>
                      <b>→</b>
                    </button>
                    <button className="quick-card" onClick={() => openPage("Thumbnail Studio")}>
                      <span className="quick-icon">▧</span>
                      <span><strong>Thumbnail Studio</strong><small>Create YouTube thumbnails</small></span>
                      <b>→</b>
                    </button>
                  </div>
                </section>
              )}

              <section className="content-section">
                <div className="section-heading">
                  <div>
                    <h2>{activePage === "Dashboard" ? "Recent Projects" : "All Projects"}</h2>
                    <p>{activePage === "Dashboard" ? "Pick up where you left off." : "Manage your video creations."}</p>
                  </div>
                  {activePage === "Dashboard" && (
                    <button className="text-button" onClick={() => setActivePage("My Projects")}>
                      View all →
                    </button>
                  )}
                </div>

                {filteredProjects.length > 0 ? (
                  <div className="projects-grid">
                    {(activePage === "Dashboard" ? filteredProjects.slice(0, 3) : filteredProjects).map((project) => (
                      <article className="project-card" key={project.id}>
                        <div className="project-image">
                          {project.thumbnail ? (
                            <img src={project.thumbnail} alt={project.name} />
                          ) : (
                            <div className="empty-thumbnail">▹</div>
                          )}
                          <span className={`status-label ${project.status.toLowerCase()}`}>
                            {project.status}
                          </span>
                          <span className="duration-label">{project.duration}</span>
                        </div>
                        <div className="project-details">
                          <div>
                            <h3>{project.name}</h3>
                            <p>{project.category} <span>•</span> {project.date}</p>
                          </div>
                          <div className="project-actions">
                            <button
                              title="Open editor"
                              aria-label={`Edit ${project.name}`}
                              onClick={() => setActivePage("Video Editor")}
                            >
                              ✎
                            </button>
                            <button
                              title="Delete project"
                              aria-label={`Delete ${project.name}`}
                              onClick={() => deleteProject(project.id)}
                            >
                              ×
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <span>⌕</span>
                    <h3>No projects found</h3>
                    <p>Try another search or create a new project.</p>
                  </div>
                )}
              </section>
            </>
          ) : (
            <section className="placeholder-page">
              <div className="placeholder-mark">V</div>
              <p className="welcome-label">VEXORA WORKSPACE</p>
              <h1>{activePage}</h1>
              <p>This section is ready for the next development phase.</p>
              <button className="gold-button" onClick={() => setActivePage("Dashboard")}>
                Back to Dashboard
              </button>
            </section>
          )}
        </div>
      </main>

      {showModal && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowModal(false);
        }}>
          <form className="project-modal" onSubmit={createProject}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setShowModal(false)}
              aria-label="Close"
            >
              ×
            </button>
            <p className="modal-eyebrow">START CREATING</p>
            <h2>Create a new project</h2>
            <p>Give your next video project a name.</p>
            <label htmlFor="project-name">Project name</label>
            <input
              id="project-name"
              value={projectName}
              onChange={(event) => setProjectName(event.target.value)}
              placeholder="e.g. My YouTube Travel Vlog"
              maxLength={80}
              autoFocus
            />
            <div className="modal-actions">
              <button type="button" className="cancel-button" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button type="submit" className="gold-button" disabled={!projectName.trim()}>
                Create Project
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;