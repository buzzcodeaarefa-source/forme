/* 
   AAREFA RIZWAN - CERTIFICATES GALLERY ENGINE
*/

document.addEventListener('DOMContentLoaded', () => {
  renderCertificatesPage();
});

function renderCertificatesPage() {
  const container = document.getElementById('certificates-grid-container');
  if (!container) return;

  const certs = getCertificates();

  if (certs.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center py-5">
        <p class="text-secondary">No certificates added yet.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = certs.map(cert => `
    <div class="col-lg-6 mb-4 reveal-card">
      <div class="glass-card certificate-card">
        <div class="certificate-badge">
          <img src="${cert.image || 'assets/images/certificate-1.jpg'}" alt="${cert.name}" onerror="this.src='assets/images/certificate-1.jpg'">
        </div>
        <div class="d-flex flex-column flex-grow-1">
          <span class="section-subtitle mb-1">${cert.org}</span>
          <h3 class="h4 mb-2" style="font-size:1.25rem;">${cert.name}</h3>
          
          <div class="d-flex flex-column gap-1 text-secondary small mb-3">
            <div><strong>Issue Date:</strong> ${cert.date || 'N/A'}</div>
            <div><strong>Credential ID:</strong> <span class="font-mono text-light">${cert.credentialId || 'N/A'}</span></div>
          </div>

          <div class="d-flex align-items-center justify-content-between mt-auto pt-3 border-top border-glass">
            <a href="${cert.credentialUrl || '#'}" target="_blank" rel="noopener" class="btn-secondary-custom" style="padding:0.45rem 1.1rem; font-size:0.85rem;">
              Verify Credential ↗
            </a>
            <div class="d-flex gap-2">
              <button onclick="openAdminEditCertificate('${cert.id}')" class="btn-secondary-custom admin-only-btn" style="padding:0.45rem 0.65rem; display:none;" title="Edit Certificate">
                ✎
              </button>
              <button onclick="confirmDeleteCertificate('${cert.id}')" class="btn-secondary-custom admin-only-btn" style="padding:0.45rem 0.65rem; color:#ef4444; display:none;" title="Delete Certificate">
                🗑
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  if (typeof initScrollAnimations === 'function') {
    initScrollAnimations();
  }
}
