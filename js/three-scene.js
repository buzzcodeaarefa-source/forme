/* 
   AAREFA RIZWAN - THREE.JS 3D HERO CANVAS ENGINE
   Interactive, optimized, responsive 3D scene with lighting, particles & mouse parallax.
*/

function initThreeHeroScene() {
  const container = document.getElementById('hero-3d-wrapper');
  if (!container) return;

  // WebGL Availability check
  if (typeof THREE === 'undefined') {
    createCSSFallback(container);
    return;
  }

  try {
    let scene, camera, renderer;
    let mainObject, particleSystem, lightGroup;
    let mouseX = 0, mouseY = 0;
    let targetX = 0, targetY = 0;
    let isVisible = true;

    const width = container.clientWidth;
    const height = container.clientHeight;
    const isMobile = window.innerWidth <= 768;

    // 1. Scene Setup
    scene = new THREE.Scene();

    // 2. Camera Setup
    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = isMobile ? 7 : 5.5;

    // 3. Renderer Setup
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile, // Disable MSAA on mobile for max FPS
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    // Clear previous canvas if any
    container.innerHTML = '';
    renderer.domElement.id = 'hero-canvas';
    container.appendChild(renderer.domElement);

    // 4. Lighting System
    lightGroup = new THREE.Group();

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    lightGroup.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0x6366f1, 2.5); // Indigo accent
    mainLight.position.set(5, 5, 5);
    lightGroup.add(mainLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 3, 20); // Cyan glow
    cyanLight.position.set(-4, -2, 2);
    lightGroup.add(cyanLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 2, 20);
    violetLight.position.set(3, -4, -2);
    lightGroup.add(violetLight);

    scene.add(lightGroup);

    // 5. Central 3D Geometry (Futuristic Floating Glass Structure)
    const geometry = isMobile 
      ? new THREE.IcosahedronGeometry(1.6, 1) // Lower poly for mobile
      : new THREE.TorusKnotGeometry(1.2, 0.38, 128, 32); // Torus Knot for desktop

    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x181824,
      metalness: 0.1,
      roughness: 0.15,
      transmission: 0.85, // Glass transparency
      ior: 1.5, // Index of refraction
      reflectivity: 0.9,
      thickness: 1.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      wireframe: false
    });

    mainObject = new THREE.Mesh(geometry, glassMaterial);
    scene.add(mainObject);

    // Inner Core Wireframe Geometry
    const coreGeometry = new THREE.IcosahedronGeometry(0.8, 1);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    mainObject.add(coreMesh);

    // 6. Floating Particle Field
    const particleCount = isMobile ? 100 : 350;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePos[i] = (Math.random() - 0.5) * 15;
      particlePos[i + 1] = (Math.random() - 0.5) * 15;
      particlePos[i + 2] = (Math.random() - 0.5) * 15;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.03,
      color: 0x6366f1,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // 7. Mouse Parallax Movement
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    function onMouseMove(event) {
      mouseX = (event.clientX - windowHalfX) * 0.0008;
      mouseY = (event.clientY - windowHalfY) * 0.0008;
    }

    window.addEventListener('mousemove', onMouseMove, false);

    // 8. Resize Handler
    function onWindowResize() {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    }

    window.addEventListener('resize', onWindowResize, false);

    // 9. Performance Optimization: Pause loop when off-screen
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isVisible = entry.isIntersecting;
      });
    }, { threshold: 0.1 });

    observer.observe(container);

    // 10. Animation Loop
    function animate() {
      requestAnimationFrame(animate);

      if (!isVisible) return; // Skip rendering when container is offscreen

      // Smooth mouse lerp
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      // Rotation logic
      mainObject.rotation.x += 0.004;
      mainObject.rotation.y += 0.006;
      coreMesh.rotation.y -= 0.008;

      mainObject.rotation.x += (targetY - mainObject.rotation.x) * 0.05;
      mainObject.rotation.y += (targetX - mainObject.rotation.y) * 0.05;

      particleSystem.rotation.y += 0.0005;

      renderer.render(scene, camera);
    }

    animate();

  } catch (err) {
    console.warn('Three.js initialization fallback:', err);
    createCSSFallback(container);
  }
}

// Fallback CSS visual representation if WebGL fails
function createCSSFallback(container) {
  container.innerHTML = `
    <div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center;">
      <div style="width:240px; height:240px; border-radius:50%; background: radial-gradient(circle, rgba(6,182,212,0.3) 0%, rgba(99,102,241,0.1) 60%, transparent 100%); border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 0 50px rgba(99,102,241,0.3); animation: floatLevitate 6s ease-in-out infinite;"></div>
    </div>
  `;
}

// Auto init on page load
document.addEventListener('DOMContentLoaded', () => {
  initThreeHeroScene();
});
