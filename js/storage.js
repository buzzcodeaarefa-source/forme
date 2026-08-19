/* 
   AAREFA RIZWAN - LOCAL STORAGE CMS DATA ENGINE
   Provides seed data and persistent CRUD operations for Projects & Certificates.
*/

const STORAGE_KEYS = {
  PROJECTS: 'aarefa_portfolio_projects_v2',
  CERTIFICATES: 'aarefa_portfolio_certificates_v2'
};

// Initial Seed Data for Projects
const SEED_PROJECTS = [
  {
    id: 'proj-1',
    name: 'PulseFlow SaaS Analytics Platform',
    category: 'WEB',
    shortDesc: 'High-performance cloud financial analytics platform built with modern web techniques and real-time visualization.',
    fullDesc: 'PulseFlow is an enterprise-grade analytics dashboard designed for fast, data-heavy decision-making. Built with modular web components, custom charts, and real-time WebSockets streaming, it handles high-throughput financial telemetry seamlessly.',
    image: 'assets/images/project-1.jpg',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'Chart.js', 'WebSockets'],
    liveUrl: 'https://example.com/pulseflow',
    githubUrl: 'https://github.com/aarefa/pulseflow',
    date: '2026-06',
    featured: true,
    status: 'Completed',
    problem: 'Clients needed a real-time web interface capable of processing 10,000+ data ticks per second without UI thread freeze.',
    solution: 'Designed an asynchronous worker pipeline, leveraging Canvas 2D/WebGL rendering with optimized glassmorphic layout tokens.',
    features: ['Real-time WebSocket Data Feeds', 'Custom Glassmorphism UI Components', 'Multi-tenant Workspace Switcher', 'Exportable PDF & CSV Telemetry Reports']
  },
  {
    id: 'proj-2',
    name: 'Aura AI Studio & Code Assistant',
    category: 'APP',
    shortDesc: 'A futuristic browser-based code editing suite powered by generative AI tools and custom syntax highlighters.',
    fullDesc: 'Aura AI Studio combines intelligent code generation, automated refactoring, and context-aware snippet search into a sleek dark-themed workspace interface. Built for developers by developers.',
    image: 'assets/images/project-2.jpg',
    technologies: ['JavaScript', 'Python', 'Flask', 'Monaco Editor', 'REST API', 'Bootstrap 5'],
    liveUrl: 'https://example.com/aura-ai',
    githubUrl: 'https://github.com/aarefa/aura-ai-studio',
    date: '2026-04',
    featured: true,
    status: 'Active Development',
    problem: 'Existing developer code extensions lacked unified visual feedback and fast context retrieval.',
    solution: 'Engineered a lightweight web interface with custom hotkeys, dark studio themes, and REST integration with LLM backends.',
    features: ['Contextual Code Autocomplete', 'Translucent Glass Split View', 'Custom Keymap Bindings', 'Local Cache Persistence']
  },
  {
    id: 'proj-3',
    name: 'Nexus 3D Spatial Visualizer',
    category: 'DESIGN',
    shortDesc: 'Interactive WebGL spatial data network visualizer displaying multi-dimensional cluster graphs.',
    fullDesc: 'Nexus 3D is a browser visualizer designed for exploring complex graph structures, neural networks, and spatial datasets in 3D environment space.',
    image: 'assets/images/project-3.jpg',
    technologies: ['Three.js', 'JavaScript', 'HTML5', 'CSS3', 'WebGL', 'GSAP'],
    liveUrl: 'https://example.com/nexus-3d',
    githubUrl: 'https://github.com/aarefa/nexus-3d-visualizer',
    date: '2026-02',
    featured: true,
    status: 'Completed',
    problem: 'Visualizing multi-dimensional graph relationships in 2D led to cluttered, incomprehensible diagrams.',
    solution: 'Utilized Three.js node rendering with interactive raycasting mouse picking, camera dolly controls, and ambient glowing shaders.',
    features: ['3D Orbital Camera Controls', 'Custom Particle Shader Network', 'Dynamic Node Filtering', 'High FPS Mobile Optimization']
  },
  {
    id: 'proj-4',
    name: 'Verve Smart Home Mobile Ecosystem',
    category: 'APP',
    shortDesc: 'Sleek IoT control mobile application dashboard for smart home device management and energy analytics.',
    fullDesc: 'Verve delivers an intuitive mobile UX for controlling connected IoT devices, automating lighting schedules, and tracking real-time energy metrics.',
    image: 'assets/images/project-4.jpg',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'PWA', 'Figma'],
    liveUrl: 'https://example.com/verve-app',
    githubUrl: 'https://github.com/aarefa/verve-smart-home',
    date: '2025-11',
    featured: false,
    status: 'Completed',
    problem: 'Smart home apps often suffer from bloated multi-tap navigation hierarchies.',
    solution: 'Designed a unified single-thumb visual control center with dynamic haptic feedback and ambient dark color schemes.',
    features: ['Single-tap Scene Quick Actions', 'Real-time Energy Consumption Gauge', 'Offline Device Sync', 'Custom Dark UI Tokens']
  }
];

// Initial Seed Data for Certificates
const SEED_CERTIFICATES = [
  {
    id: 'cert-1',
    name: 'Senior Full Stack Web Development Certification',
    org: 'Meta / Coursera Professional Certificate',
    date: '2026-05-15',
    credentialId: 'META-FS-9847291',
    credentialUrl: 'https://coursera.org/verify/META-FS-9847291',
    image: 'assets/images/certificate-1.jpg'
  },
  {
    id: 'cert-2',
    name: 'Cloud Architecture & Web Services Specialist',
    org: 'Amazon Web Services (AWS)',
    date: '2025-12-10',
    credentialId: 'AWS-CLOUD-448102',
    credentialUrl: 'https://aws.amazon.com/verification',
    image: 'assets/images/certificate-1.jpg'
  }
];

// Initialize Storage
function initStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(SEED_PROJECTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.CERTIFICATES)) {
    localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(SEED_CERTIFICATES));
  }
}

// Projects Storage API
function getProjects() {
  initStorage();
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS)) || [];
  } catch (e) {
    console.error('Error loading projects:', e);
    return SEED_PROJECTS;
  }
}

function getProjectById(id) {
  const projects = getProjects();
  return projects.find(p => p.id === id) || projects[0];
}

function saveProject(projectData) {
  const projects = getProjects();
  if (projectData.id) {
    // Edit existing
    const idx = projects.findIndex(p => p.id === projectData.id);
    if (idx !== -1) {
      projects[idx] = { ...projects[idx], ...projectData };
    }
  } else {
    // Create new
    projectData.id = 'proj-' + Date.now();
    projects.unshift(projectData);
  }
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  return projectData;
}

function deleteProject(id) {
  let projects = getProjects();
  projects = projects.filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
}

// Certificates Storage API
function getCertificates() {
  initStorage();
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CERTIFICATES)) || [];
  } catch (e) {
    console.error('Error loading certificates:', e);
    return SEED_CERTIFICATES;
  }
}

function saveCertificate(certData) {
  const certs = getCertificates();
  if (certData.id) {
    const idx = certs.findIndex(c => c.id === certData.id);
    if (idx !== -1) {
      certs[idx] = { ...certs[idx], ...certData };
    }
  } else {
    certData.id = 'cert-' + Date.now();
    certs.unshift(certData);
  }
  localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(certs));
  return certData;
}

function deleteCertificate(id) {
  let certs = getCertificates();
  certs = certs.filter(c => c.id !== id);
  localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(certs));
}

// Run initial check
initStorage();
