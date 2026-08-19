/* 
   AAREFA RIZWAN - PORTFOLIO ADMIN CMS ENGINE
   Manages client-side modals for Add/Edit/Delete Projects & Certificates.
*/

let isAdminMode = true; // Enabled by default so owner can add/edit projects anytime

document.addEventListener('DOMContentLoaded', () => {
  initAdminUI();
});

function initAdminUI() {
  injectAdminModals();
  updateAdminVisibility();
}

function updateAdminVisibility() {
  const adminBtns = document.querySelectorAll('.admin-only-btn');
  adminBtns.forEach(btn => {
    btn.style.display = isAdminMode ? 'inline-flex' : 'none';
  });
}

// Dynamically Inject Admin Modals into HTML body
function injectAdminModals() {
  if (document.getElementById('admin-project-modal')) return;

  const modalWrap = document.createElement('div');
  modalWrap.innerHTML = `
    <!-- Project Admin Modal -->
    <div id="admin-project-modal" class="modal-custom-backdrop">
      <div class="modal-custom-content">
        <div class="d-flex align-items-center justify-content-between mb-3">
          <h3 class="h4 m-0" id="project-modal-title">Add New Project</h3>
          <button type="button" class="btn-secondary-custom" style="padding:0.2rem 0.6rem;" onclick="closeProjectModal()">✕</button>
        </div>
        
        <form id="project-admin-form" onsubmit="handleSaveProject(event)">
          <input type="hidden" id="proj-form-id" value="">
          
          <div class="row g-3 mb-3">
            <div class="col-md-8">
              <label class="form-label text-secondary small">Project Name *</label>
              <input type="text" id="proj-form-name" class="form-control-custom" required placeholder="e.g. PulseFlow SaaS Platform">
            </div>
            <div class="col-md-4">
              <label class="form-label text-secondary small">Category *</label>
              <select id="proj-form-category" class="form-control-custom" required style="background:var(--bg-dark);">
                <option value="WEB">WEB</option>
                <option value="APP">APP</option>
                <option value="DESIGN">DESIGN</option>
                <option value="DATA">DATA</option>
                <option value="OTHER">OTHER</option>
              </select>
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label text-secondary small">Short Description *</label>
            <input type="text" id="proj-form-short" class="form-control-custom" required placeholder="Brief summary of the project">
          </div>

          <div class="mb-3">
            <label class="form-label text-secondary small">Full Case Study Description</label>
            <textarea id="proj-form-full" class="form-control-custom" rows="3" placeholder="Detailed architectural breakdown"></textarea>
          </div>

          <div class="row g-3 mb-3">
            <div class="col-md-6">
              <label class="form-label text-secondary small">Image URL / Path *</label>
              <input type="text" id="proj-form-image" class="form-control-custom" required placeholder="assets/images/project-1.jpg">
            </div>
            <div class="col-md-6">
              <label class="form-label text-secondary small">Technologies (Comma separated) *</label>
              <input type="text" id="proj-form-tech" class="form-control-custom" required placeholder="HTML, CSS, JavaScript, Three.js">
            </div>
          </div>

          <div class="row g-3 mb-3">
            <div class="col-md-6">
              <label class="form-label text-secondary small">Live Demo URL</label>
              <input type="url" id="proj-form-live" class="form-control-custom" placeholder="https://example.com">
            </div>
            <div class="col-md-6">
              <label class="form-label text-secondary small">GitHub Repository URL</label>
              <input type="url" id="proj-form-github" class="form-control-custom" placeholder="https://github.com/user/repo">
            </div>
          </div>

          <div class="d-flex justify-content-end gap-2 mt-4 pt-3 border-top border-glass">
            <button type="button" class="btn-secondary-custom" onclick="closeProjectModal()">Cancel</button>
            <button type="submit" class="btn-primary-custom">Save Project</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Certificate Admin Modal -->
    <div id="admin-cert-modal" class="modal-custom-backdrop">
      <div class="modal-custom-content">
        <div class="d-flex align-items-center justify-content-between mb-3">
          <h3 class="h4 m-0" id="cert-modal-title">Add New Certificate</h3>
          <button type="button" class="btn-secondary-custom" style="padding:0.2rem 0.6rem;" onclick="closeCertModal()">✕</button>
        </div>
        
        <form id="cert-admin-form" onsubmit="handleSaveCertificate(event)">
          <input type="hidden" id="cert-form-id" value="">
          
          <div class="mb-3">
            <label class="form-label text-secondary small">Certificate Name *</label>
            <input type="text" id="cert-form-name" class="form-control-custom" required placeholder="e.g. AWS Certified Solutions Architect">
          </div>

          <div class="row g-3 mb-3">
            <div class="col-md-6">
              <label class="form-label text-secondary small">Issuing Organization *</label>
              <input type="text" id="cert-form-org" class="form-control-custom" required placeholder="e.g. Amazon Web Services">
            </div>
            <div class="col-md-6">
              <label class="form-label text-secondary small">Issue Date *</label>
              <input type="date" id="cert-form-date" class="form-control-custom" required>
            </div>
          </div>

          <div class="row g-3 mb-3">
            <div class="col-md-6">
              <label class="form-label text-secondary small">Credential ID</label>
              <input type="text" id="cert-form-cred-id" class="form-control-custom" placeholder="AWS-987123">
            </div>
            <div class="col-md-6">
              <label class="form-label text-secondary small">Credential Verification URL</label>
              <input type="url" id="cert-form-cred-url" class="form-control-custom" placeholder="https://aws.amazon.com/verify">
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label text-secondary small">Image URL / Badge *</label>
            <input type="text" id="cert-form-image" class="form-control-custom" required placeholder="assets/images/certificate-1.jpg">
          </div>

          <div class="d-flex justify-content-end gap-2 mt-4 pt-3 border-top border-glass">
            <button type="button" class="btn-secondary-custom" onclick="closeCertModal()">Cancel</button>
            <button type="submit" class="btn-primary-custom">Save Certificate</button>
          </div>
        </form>
      </div>
    </div>
  `;
  document.body.appendChild(modalWrap);
}

// Modal Trigger Functions
function openAdminAddProject() {
  document.getElementById('project-modal-title').innerText = 'Add New Project';
  document.getElementById('proj-form-id').value = '';
  document.getElementById('project-admin-form').reset();
  document.getElementById('admin-project-modal').classList.add('active');
}

function openAdminEditProject(id) {
  const project = getProjectById(id);
  if (!project) return;

  document.getElementById('project-modal-title').innerText = 'Edit Project';
  document.getElementById('proj-form-id').value = project.id;
  document.getElementById('proj-form-name').value = project.name;
  document.getElementById('proj-form-category').value = project.category;
  document.getElementById('proj-form-short').value = project.shortDesc;
  document.getElementById('proj-form-full').value = project.fullDesc || '';
  document.getElementById('proj-form-image').value = project.image || '';
  document.getElementById('proj-form-tech').value = (project.technologies || []).join(', ');
  document.getElementById('proj-form-live').value = project.liveUrl || '';
  document.getElementById('proj-form-github').value = project.githubUrl || '';

  document.getElementById('admin-project-modal').classList.add('active');
}

function closeProjectModal() {
  document.getElementById('admin-project-modal').classList.remove('active');
}

function handleSaveProject(e) {
  e.preventDefault();
  const id = document.getElementById('proj-form-id').value;
  const techStr = document.getElementById('proj-form-tech').value;
  const techArr = techStr.split(',').map(t => t.trim()).filter(Boolean);

  const projectData = {
    id: id || undefined,
    name: document.getElementById('proj-form-name').value,
    category: document.getElementById('proj-form-category').value,
    shortDesc: document.getElementById('proj-form-short').value,
    fullDesc: document.getElementById('proj-form-full').value,
    image: document.getElementById('proj-form-image').value,
    technologies: techArr,
    liveUrl: document.getElementById('proj-form-live').value,
    githubUrl: document.getElementById('proj-form-github').value,
    date: new Date().toISOString().slice(0,7),
    status: 'Completed'
  };

  saveProject(projectData);
  closeProjectModal();
  showToast(id ? 'Project updated successfully!' : 'New project added successfully!', 'success');

  if (typeof renderProjectsPage === 'function') {
    renderProjectsPage(typeof currentFilter !== 'undefined' ? currentFilter : 'ALL');
  }
  updateAdminVisibility();
}

function confirmDeleteProject(id) {
  const project = getProjectById(id);
  showConfirmModal('Delete Project', `Are you sure you want to delete "${project ? project.name : 'this project'}"? This action cannot be undone.`, () => {
    deleteProject(id);
    showToast('Project deleted', 'info');
    if (typeof renderProjectsPage === 'function') {
      renderProjectsPage(typeof currentFilter !== 'undefined' ? currentFilter : 'ALL');
    }
  });
}

// Certificate Admin Functions
function openAdminAddCertificate() {
  document.getElementById('cert-modal-title').innerText = 'Add New Certificate';
  document.getElementById('cert-form-id').value = '';
  document.getElementById('cert-admin-form').reset();
  document.getElementById('admin-cert-modal').classList.add('active');
}

function openAdminEditCertificate(id) {
  const certs = getCertificates();
  const cert = certs.find(c => c.id === id);
  if (!cert) return;

  document.getElementById('cert-modal-title').innerText = 'Edit Certificate';
  document.getElementById('cert-form-id').value = cert.id;
  document.getElementById('cert-form-name').value = cert.name;
  document.getElementById('cert-form-org').value = cert.org;
  document.getElementById('cert-form-date').value = cert.date;
  document.getElementById('cert-form-cred-id').value = cert.credentialId || '';
  document.getElementById('cert-form-cred-url').value = cert.credentialUrl || '';
  document.getElementById('cert-form-image').value = cert.image || '';

  document.getElementById('admin-cert-modal').classList.add('active');
}

function closeCertModal() {
  document.getElementById('admin-cert-modal').classList.remove('active');
}

function handleSaveCertificate(e) {
  e.preventDefault();
  const id = document.getElementById('cert-form-id').value;

  const certData = {
    id: id || undefined,
    name: document.getElementById('cert-form-name').value,
    org: document.getElementById('cert-form-org').value,
    date: document.getElementById('cert-form-date').value,
    credentialId: document.getElementById('cert-form-cred-id').value,
    credentialUrl: document.getElementById('cert-form-cred-url').value,
    image: document.getElementById('cert-form-image').value
  };

  saveCertificate(certData);
  closeCertModal();
  showToast(id ? 'Certificate updated!' : 'Certificate added successfully!', 'success');

  if (typeof renderCertificatesPage === 'function') {
    renderCertificatesPage();
  }
  updateAdminVisibility();
}

function confirmDeleteCertificate(id) {
  showConfirmModal('Delete Certificate', 'Are you sure you want to delete this certificate?', () => {
    deleteCertificate(id);
    showToast('Certificate deleted', 'info');
    if (typeof renderCertificatesPage === 'function') {
      renderCertificatesPage();
    }
  });
}
