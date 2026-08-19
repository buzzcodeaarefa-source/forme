/* 
   AAREFA RIZWAN - PROJECTS GALLERY & FILTERING ENGINE
*/

document.addEventListener('DOMContentLoaded', () => {
  renderProjectsPage();
  initProjectFilters();
});

let currentFilter = 'ALL';

function renderProjectsPage(filter = 'ALL') {
  const container = document.getElementById('projects-grid-container');
  if (!container) return;

  const projects = getProjects();
  const filteredProjects = filter === 'ALL' 
    ? projects 
    : projects.filter(p => p.category.toUpperCase() === filter.toUpperCase());

  if (filteredProjects.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center py-5">
        <p class="text-secondary">No projects found in category "${filter}".</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filteredProjects.map(project => {
    const techPills = (project.technologies || [])
      .slice(0, 4)
      .map(t => `<span class="tech-pill">${t}</span>`)
      .join('');

    return `
      <div class="col-lg-6 mb-4 reveal-card">
        <div class="glass-card h-100 d-flex flex-column">
          <div class="project-card-img-wrap">
            <img src="${project.image || 'assets/images/project-1.jpg'}" alt="${project.name}" class="project-card-img" onerror="this.src='assets/images/project-1.jpg'">
            <div class="position-absolute top-0 end-0 m-3">
              <span class="badge bg-dark border border-secondary text-cyan font-mono" style="font-size:0.75rem; color:var(--accent-cyan);">${project.category}</span>
            </div>
          </div>
          <div class="project-card-body d-flex flex-column flex-grow-1">
            <h3 class="h4 mb-2" style="font-size:1.35rem;">${project.name}</h3>
            <p class="text-secondary small mb-3 flex-grow-1" style="font-size:0.9rem; line-height:1.5;">${project.shortDesc}</p>
            
            <div class="d-flex flex-wrap gap-2 mb-4">
              ${techPills}
            </div>

            <div class="d-flex align-items-center justify-content-between pt-3 border-top border-glass">
              <a href="project-details.html?id=${project.id}" class="btn-secondary-custom" style="padding:0.45rem 1.1rem; font-size:0.85rem;">
                View Case Study →
              </a>
              <div class="d-flex gap-2">
                ${project.githubUrl ? `
                  <a href="${project.githubUrl}" target="_blank" rel="noopener" class="btn-secondary-custom" style="padding:0.45rem 0.75rem;" title="GitHub Source">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>
                  </a>
                ` : ''}
                ${project.liveUrl ? `
                  <a href="${project.liveUrl}" target="_blank" rel="noopener" class="btn-primary-custom" style="padding:0.45rem 0.85rem; font-size:0.85rem;" title="Live Preview">
                    Live Demo ↗
                  </a>
                ` : ''}
                <button onclick="openAdminEditProject('${project.id}')" class="btn-secondary-custom admin-only-btn" style="padding:0.45rem 0.65rem; display:none;" title="Edit Project">
                  ✎
                </button>
                <button onclick="confirmDeleteProject('${project.id}')" class="btn-secondary-custom admin-only-btn" style="padding:0.45rem 0.65rem; color:#ef4444; display:none;" title="Delete Project">
                  🗑
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Re-trigger scroll reveal if animations script loaded
  if (typeof initScrollAnimations === 'function') {
    initScrollAnimations();
  }
}

function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      const cat = e.target.getAttribute('data-filter') || 'ALL';
      currentFilter = cat;
      renderProjectsPage(currentFilter);
    });
  });
}
