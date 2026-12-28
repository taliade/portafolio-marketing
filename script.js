/* =========================================================
   DATOS DE CASOS DE ESTUDIO (6 PROYECTOS PRE-CARGADOS)
   =========================================================
   REEMPLAZAR AQUÍ CON TU IMAGEN / VIDEO / CARRUSEL / PDF:
   Cada proyecto soporta 5 modos en `mediaType`:
   - 'placeholder' : Muestra el contenedor editorial con el aspect ratio correcto.
   - 'image'       : Muestra una imagen única (usa `mediaUrl: 'assets/archivo.png'`).
   - 'video'       : Muestra un video (usa `mediaUrl: 'assets/reel.mp4'`).
   - 'carousel'    : Slider interactivo en el modal (usa `mediaSlides: ['assets/carrusel-1/slide-1.jpg', ...]`).
   - 'pdf'         : Portada en tarjeta + visor PDF en el modal (usa `pdfUrl: 'assets/doc.pdf'` y opcional `mediaUrl` como portada).
   ========================================================= */
const PROJECTS = [
  {
    id: 1,
    category: 'contenido',
    title: 'Estrategia de Carruseles Educativos',
    objective: 'Autoridad',
    aspectClass: 'aspect-4-5',
    aspectLabel: '4:5 CARRUSEL',
    mediaType: 'carousel',
    mediaUrl: 'assets/carrusel-1/1.png',
    mediaSlides: [
      'assets/carrusel-1/1.png',
      'assets/carrusel-1/2.png',
      'assets/carrusel-1/3.png',
      'assets/carrusel-1/4.png',
      'assets/carrusel-1/5.png',
      'assets/carrusel-1/6.png',
      'assets/carrusel-1/7.png',
      'assets/carrusel-1/8.png',
      'assets/carrusel-1/9.png',
      'assets/carrusel-1/10.png',
      'assets/carrusel-1/11.png'
    ],
    shortDesc: 'Transforma temas técnicos complejos en secuencias visuales guardables que posicionan tu marca y atraen leads orgánicos.',
    context: 'Las cuentas B2B y de servicios suelen publicar contenido denso que la audiencia ignora en los primeros 2 segundos, perdiendo alcance orgánico y autoridad.',
    solution: 'Diseñé un sistema modular en Canva basado en ganchos de lectura rápida, jerarquía tipográfica editorial y storytelling en 11 slides para maximizar guardados y compartidos.',
    tags: ['#Canva', '#Storytelling', '#Estrategia']
  },
  {
    id: 2,
    category: 'contenido',
    title: 'Reels de Marca & Producción con IA',
    objective: 'Retención',
    aspectClass: 'aspect-9-16',
    aspectLabel: '9:16 REEL',
    mediaType: 'carousel',
    mediaUrl: 'assets/Reels de Marca & Producción con IA/Aprende.mp4',
    mediaSlides: [
      'assets/Reels de Marca & Producción con IA/Aprende.mp4',
      'assets/Reels de Marca & Producción con IA/Trabajo.mp4'
    ],
    shortDesc: 'Acelera la producción de video vertical combinando edición dinámica con recursos generativos sin perder identidad visual.',
    context: 'Grabar recursos B-roll desde cero ralentizaba el calendario editorial y generaba cuellos de botella semanales en la producción.',
    solution: 'Integré assets generados con IA Generativa dentro de plantillas rítmicas en CapCut con subtítulos dinámicos, cortes cada 2.5 segundos y diseño sonoro enfocado en retención.',
    tags: ['#CapCut', '#IAGenerativa', '#Reels']
  },
  {
    id: 3,
    category: 'ilustracion',
    title: 'Desarrollo Narrativo y Arte Conceptual — Forbidden Shadows',
    objective: 'Worldbuilding',
    aspectClass: 'aspect-16-9',
    aspectLabel: '16:9 ARTE CONCEPTUAL',
    mediaType: 'video',
    mediaUrl: 'assets/videojuego/Forbidden Shadows.mp4',
    mediaSlides: [],
    pdfUrl: null,
    shortDesc: 'Construcción en equipo de la historia, atmósfera y dirección visual para el videojuego Forbidden Shadows desde la idea base hasta la pieza final.',
    context: 'Un proyecto de videojuego en equipo necesitaba traducir su historia y mecánicas en una dirección narrativa y visual coherente antes de pasar a producción.',
    solution: 'Documenté y desarrollé en equipo el arco narrativo, conceptos de personaje y atmósferas visuales (Krita + storytelling), unificando tono, siluetas y guías de estilo.',
    tags: ['#Krita', '#Storytelling', '#ConceptArt']
  },
  {
    id: 4,
    category: 'automatizacion',
    title: 'Flujo Automatizado de Captación y Publicación',
    objective: 'Eficiencia',
    aspectClass: 'aspect-16-9',
    aspectLabel: '16:9 FLUJO N8N',
    mediaType: 'carousel',
    mediaUrl: 'assets/automatizacion/Captura de pantalla 2025-05-15 120626.png',
    mediaSlides: [
      'assets/automatizacion/Captura de pantalla 2025-05-15 120626.png',
      'assets/automatizacion/Captura de pantalla 2026-12-22 212535.png'
    ],
    shortDesc: 'Elimina la carga manual conectando formularios, bases de datos y distribución de contenido en un pipeline autónomo 24/7.',
    context: 'El equipo perdía más de 8 horas semanales copiando leads manualmente desde formularios, etiquetando contactos y programando publicaciones.',
    solution: 'Construí un workflow en n8n conectado mediante APIs & Webhooks que valida leads en tiempo real, enriquece sus datos, notifica al equipo y dispara secuencias de contenido.',
    tags: ['#n8n', '#APIs', '#Webhooks']
  },
  {
    id: 5,
    category: 'automatizacion',
    title: 'Arquitectura de Embudo y Seguimiento',
    objective: 'Conversión',
    note: 'Caso de Estudio Documentado',
    aspectClass: 'aspect-16-9',
    aspectLabel: '16:9 EMBUDO CRM',
    mediaType: 'carousel',
    mediaUrl: 'assets/Arquitectura de Embudo y Seguimiento/embudos.png',
    mediaSlides: [
      'assets/Arquitectura de Embudo y Seguimiento/embudos.png',
      'assets/Arquitectura de Embudo y Seguimiento/embduso.png',
      'assets/Arquitectura de Embudo y Seguimiento/calendarios.png',
      'assets/Arquitectura de Embudo y Seguimiento/calendarios-1.png'
    ],
    pdfUrl: null,
    shortDesc: 'Convierte tráfico frío en citas calificadas mediante embudos, creación de calendarios automatizados y seguimiento sin fricción.',
    context: 'Los prospectos interesados se enfriaban por falta de seguimiento inmediato y ausencia de trazabilidad entre el primer contacto y la llamada de cierre.',
    solution: 'Documentación e implementación de arquitectura en GoHighLevel (CRM): construcción de embudos de captura, creación y sincronización de calendarios de citas, recordatorios por WhatsApp/Email y tablero de etapas.',
    tags: ['#GoHighLevel', '#CRM', '#Embudos']
  },
  {
    id: 6,
    category: 'contenido',
    title: 'Reels Cortos Educativos — Comunidad Remota',
    objective: 'Retención',
    aspectClass: 'aspect-9-16',
    aspectLabel: '9:16 REEL EDUCATIVO',
    mediaType: 'video',
    mediaUrl: 'assets/video-corto/vivir-de-internet.mp4',
    shortDesc: 'Edición dinámica de video corto para comunidad remota, estructurada para detener el scroll y comunicar valor en segundos.',
    context: 'Los videos informativos para comunidades digitales suelen perder audiencia en los primeros 3 segundos por falta de ritmo visual y estructura de guion.',
    solution: 'Edité la pieza en CapCut aplicando gancho inicial, subtítulos dinámicos, cortes ágiles y refuerzos visuales pensados para retener y conectar con trabajo remoto.',
    tags: ['#CapCut', '#Estrategia', '#Retención']
  },
  {
    id: 7,
    category: 'contenido',
    title: 'Gestión Integral y Programación de Redes',
    objective: 'Consistencia',
    aspectClass: 'aspect-16-9',
    aspectLabel: '16:9 GESTIÓN DE REDES',
    mediaType: 'carousel',
    mediaUrl: 'assets/gestion-redes/Captura de pantalla 2026-02-22 042549.png',
    mediaSlides: [
      'assets/gestion-redes/Captura de pantalla 2026-02-22 042549.png',
      'assets/gestion-redes/Screenshot 2026-01-19 012022.png',
      'assets/gestion-redes/Screenshot 2026-01-19 012043.png',
      'assets/gestion-redes/Screenshot 2026-01-21 230402.png',
      'assets/gestion-redes/Screenshot 2026-01-28 192353.png'
    ],
    shortDesc: 'Sube piezas, optimiza copys y hashtags por plataforma y programa publicaciones en horarios estratégicos sin depender de cargas diarias.',
    context: 'Publicar manualmente en múltiples plataformas generaba desorden en copys, hashtags inconsistentes y pérdida de horarios pico de audiencia.',
    solution: 'Estandaricé la subida de contenido, redacción de copys adaptados, selección de hashtags y programación en calendario editorial por franjas horarias de mayor alcance.',
    tags: ['#SocialMedia', '#Copywriting', '#Programación']
  }
];

/* =========================================================
   REFERENCIAS DEL DOM
   ========================================================= */
const projectsGrid = document.getElementById('projectsGrid');
const tabButtons = document.querySelectorAll('.tab-btn');
const tabIndicator = document.getElementById('tabIndicator');

const modalBackdrop = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalMedia = document.getElementById('modalMedia');
const modalObjective = document.getElementById('modalObjective');
const modalNote = document.getElementById('modalNote');
const modalTitle = document.getElementById('modalTitle');
const modalContext = document.getElementById('modalContext');
const modalSolution = document.getElementById('modalSolution');
const modalTags = document.getElementById('modalTags');

const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

let lastFocusedElement = null;

/* =========================================================
   RENDERIZADO DE MEDIOS (PLACEHOLDER, IMAGEN, VIDEO, CARRUSEL, PDF)
   ========================================================= */
function isVideoPath(src) {
  return /\.(mp4|webm|ogg)$/i.test(src);
}

function buildMediaMarkup(project, isModal = false) {
  // <!-- REEMPLAZAR AQUÍ CON TU IMAGEN/VIDEO -->
  if (project.mediaType === 'carousel' && Array.isArray(project.mediaSlides) && project.mediaSlides.length > 0) {
    if (!isModal) {
      const firstSrc = project.mediaSlides[0];
      return isVideoPath(firstSrc)
        ? `<video src="${firstSrc}" muted loop playsinline preload="metadata"></video>`
        : `<img src="${firstSrc}" alt="${project.title}" loading="lazy" />`;
    }

    return `
      <div class="carousel-viewer" data-carousel>
        <div class="carousel-track">
          ${project.mediaSlides.map((src, idx) => `
            <div class="carousel-slide ${idx === 0 ? 'is-active' : ''}">
              ${isVideoPath(src)
                ? `<video src="${src}" controls playsinline ${idx === 0 ? 'autoplay' : ''}></video>`
                : `<img src="${src}" alt="${project.title} - Slide ${idx + 1}" />`
              }
            </div>
          `).join('')}
        </div>
        ${project.mediaSlides.length > 1 ? `
          <button type="button" class="carousel-nav carousel-prev" aria-label="Slide anterior">&#8249;</button>
          <button type="button" class="carousel-nav carousel-next" aria-label="Siguiente slide">&#8250;</button>
          <div class="carousel-dots">
            ${project.mediaSlides.map((_, idx) => `
              <button type="button" class="carousel-dot ${idx === 0 ? 'is-active' : ''}" data-slide="${idx}" aria-label="Ir al slide ${idx + 1}"></button>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  if (project.mediaType === 'pdf' && project.pdfUrl) {
    if (!isModal) {
      if (project.mediaUrl) {
        return `<img src="${project.mediaUrl}" alt="${project.title}" loading="lazy" />`;
      }
      return `
        <div class="media-placeholder">
          <div class="placeholder-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
            </svg>
          </div>
          <span class="placeholder-ratio">DOCUMENTO PDF</span>
          <span class="placeholder-hint">Haz clic para abrir el caso documentado</span>
        </div>
      `;
    }

    return `
      <div class="pdf-viewer">
        <iframe class="pdf-frame" src="${project.pdfUrl}" title="${project.title}"></iframe>
        <div class="pdf-toolbar">
          <span>Documento PDF</span>
          <a class="pdf-link" href="${project.pdfUrl}" target="_blank" rel="noopener noreferrer">Abrir / Descargar PDF</a>
        </div>
      </div>
    `;
  }

  if (project.mediaType === 'image' && project.mediaUrl) {
    return `<img src="${project.mediaUrl}" alt="${project.title}" loading="${isModal ? 'eager' : 'lazy'}" />`;
  }

  if (project.mediaType === 'video' && project.mediaUrl) {
    const attrs = isModal
      ? 'controls autoplay playsinline'
      : 'muted loop playsinline preload="metadata"';
    return `<video src="${project.mediaUrl}" ${attrs}></video>`;
  }

  return `
    <div class="media-placeholder">
      <div class="placeholder-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="3"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <path d="m21 15-5-5L5 21"></path>
        </svg>
      </div>
      <span class="placeholder-ratio">${project.aspectLabel}</span>
      <span class="placeholder-hint">Espacio listo para tu imagen, video o PDF (${project.tags[0]})</span>
    </div>
  `;
}

function initModalCarousel() {
  const viewer = modalMedia.querySelector('[data-carousel]');
  if (!viewer) return;

  const slides = viewer.querySelectorAll('.carousel-slide');
  const dots = viewer.querySelectorAll('.carousel-dot');
  const prevBtn = viewer.querySelector('.carousel-prev');
  const nextBtn = viewer.querySelector('.carousel-next');
  let current = 0;

  function goTo(index) {
    const prevVideo = slides[current].querySelector('video');
    if (prevVideo) prevVideo.pause();

    slides[current].classList.remove('is-active');
    if (dots[current]) dots[current].classList.remove('is-active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('is-active');
    if (dots[current]) dots[current].classList.add('is-active');
  }

  if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));
  dots.forEach((dot) => {
    dot.addEventListener('click', () => goTo(Number(dot.dataset.slide)));
  });
}

/* =========================================================
   RENDERIZADO DE TARJETAS Y FILTRO POR PESTAÑAS
   ========================================================= */
function renderProjects(filter = 'all') {
  const filtered = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter((project) => project.category === filter);

  projectsGrid.innerHTML = filtered.map((project, index) => `
    <article
      class="project-card"
      tabindex="0"
      role="button"
      aria-label="Ver caso de estudio: ${project.title}"
      data-id="${project.id}"
      style="animation-delay: ${index * 45}ms"
    >
      <!-- REEMPLAZAR AQUÍ CON TU IMAGEN/VIDEO -->
      <div class="project-media ${project.aspectClass}">
        <span class="objective-badge">${project.objective}</span>
        ${project.note ? `<span class="case-note-badge">${project.note}</span>` : ''}
        ${buildMediaMarkup(project, false)}
      </div>

      <div class="project-body">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.shortDesc}</p>
        <div class="card-tags">
          ${project.tags.map((tag) => `<span class="card-tag">${tag}</span>`).join('')}
        </div>
      </div>
    </article>
  `).join('');
}

function moveTabIndicator(activeTab) {
  if (!activeTab || !tabIndicator) return;
  tabIndicator.style.width = `${activeTab.offsetWidth}px`;
  tabIndicator.style.height = `${activeTab.offsetHeight}px`;
  tabIndicator.style.transform = `translate(${activeTab.offsetLeft}px, ${activeTab.offsetTop}px)`;
}

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    tabButtons.forEach((btn) => {
      btn.classList.remove('is-active');
      btn.setAttribute('aria-selected', 'false');
    });

    button.classList.add('is-active');
    button.setAttribute('aria-selected', 'true');
    moveTabIndicator(button);
    renderProjects(button.dataset.filter);
  });
});

/* =========================================================
   MODAL DE DETALLE DE PROYECTO
   ========================================================= */
function openProjectModal(projectId) {
  const project = PROJECTS.find((item) => item.id === Number(projectId));
  if (!project) return;

  lastFocusedElement = document.activeElement;

  modalMedia.className = `modal-media ${project.aspectClass}`;
  modalMedia.innerHTML = buildMediaMarkup(project, true);
  initModalCarousel();
  modalObjective.textContent = project.objective;

  if (project.note) {
    modalNote.textContent = project.note;
    modalNote.hidden = false;
  } else {
    modalNote.hidden = true;
  }

  modalTitle.textContent = project.title;
  modalContext.textContent = project.context;
  modalSolution.textContent = project.solution;
  modalTags.innerHTML = project.tags.map((tag) => `<span class="card-tag">${tag}</span>`).join('');

  modalBackdrop.hidden = false;
  requestAnimationFrame(() => {
    modalBackdrop.classList.add('is-open');
  });
  document.body.classList.add('modal-open');
  modalClose.focus();
}

function closeProjectModal() {
  modalBackdrop.classList.remove('is-open');
  document.body.classList.remove('modal-open');

  setTimeout(() => {
    modalBackdrop.hidden = true;
    modalMedia.innerHTML = '';
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }, 220);
}

projectsGrid.addEventListener('click', (event) => {
  const card = event.target.closest('.project-card');
  if (card) openProjectModal(card.dataset.id);
});

projectsGrid.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    const card = event.target.closest('.project-card');
    if (card) {
      event.preventDefault();
      openProjectModal(card.dataset.id);
    }
  }
});

modalClose.addEventListener('click', closeProjectModal);

modalBackdrop.addEventListener('click', (event) => {
  if (event.target === modalBackdrop) {
    closeProjectModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modalBackdrop.classList.contains('is-open')) {
    closeProjectModal();
  }
});

/* =========================================================
   NAVEGACIÓN MÓVIL & FORMULARIO DE CONTACTO
   ========================================================= */
navToggle.addEventListener('click', () => {
  const isOpen = primaryNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

primaryNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    primaryNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

const CONTACT_EMAIL = 'taliaraodrigues@gmail.com';
const GOOGLE_FORM_ACTION = 'https://docs.google.com/forms/d/e/1FAIpQLScFAz8kveKGmD63W_t9ejV7uZVgKgkm807HpfAgPe_K_-U_6g/formResponse';

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  formFeedback.classList.remove('is-error');

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const service = contactForm.service.value;
  const message = contactForm.message.value.trim();
  const submitBtn = contactForm.querySelector('button[type="submit"]');

  if (!name || !email || !service || !message) {
    formFeedback.classList.add('is-error');
    formFeedback.textContent = 'Por favor completa todos los campos antes de enviar.';
    return;
  }

  submitBtn.disabled = true;
  formFeedback.textContent = 'Enviando consulta...';

  const formData = new FormData();
  formData.append('entry.210482780', name);
  formData.append('entry.817855379', email);
  formData.append('entry.1946294206', service);
  formData.append('entry.2109507816', message);

  try {
    await fetch(GOOGLE_FORM_ACTION, {
      method: 'POST',
      mode: 'no-cors',
      body: formData
    });

    formFeedback.textContent = `¡Gracias, ${name}! Tu consulta fue enviada y registrada correctamente.`;
    contactForm.reset();
  } catch (error) {
    const subject = encodeURIComponent(`Consulta Portafolio: ${service} - ${name}`);
    const body = encodeURIComponent(
      `Nombre: ${name}\nEmail: ${email}\nServicio: ${service}\n\nMensaje:\n${message}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    formFeedback.textContent = `Abriendo tu app de correo para enviar a ${CONTACT_EMAIL}...`;
  } finally {
    submitBtn.disabled = false;
  }
});

/* =========================================================
   DINAMISMO 3D ESTILO UNSEEN CON THREE.JS + SHADERS + TILT
   ========================================================= */
function initThreeScene() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas || typeof THREE === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 12.5);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Grupo escultórico principal (malla orgánica con shader + anillos orbitales)
  const heroGroup = new THREE.Group();
  heroGroup.position.set(window.innerWidth > 860 ? 3.3 : 0, 0.2, 0);
  scene.add(heroGroup);

  const uniforms = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uVelocity: { value: 0 },
    uColorA: { value: new THREE.Color(0xA855F7) },
    uColorB: { value: new THREE.Color(0xC4B5FD) }
  };

  // Malla fluida con deformación de vértices en tiempo real (ShaderMaterial)
  const fluidGeo = new THREE.IcosahedronGeometry(2.35, 32);
  const fluidMat = new THREE.ShaderMaterial({
    uniforms,
    wireframe: true,
    transparent: true,
    vertexShader: `
      uniform float uTime;
      uniform vec2 uMouse;
      uniform float uVelocity;
      varying float vWave;
      varying vec3 vNormal;

      void main() {
        vNormal = normal;
        vec3 pos = position;
        float wave1 = sin(pos.x * 1.8 + uTime * 1.1) * cos(pos.y * 1.6 + uTime * 0.9);
        float wave2 = sin(pos.z * 2.1 - uTime * 0.8 + uMouse.x * 2.0);
        float displacement = (wave1 * 0.22 + wave2 * 0.16) * (1.0 + uVelocity * 1.8);
        vWave = displacement;
        pos += normal * displacement;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying float vWave;
      varying vec3 vNormal;

      void main() {
        float mixFactor = clamp(vWave * 2.2 + 0.5, 0.0, 1.0);
        vec3 col = mix(uColorA, uColorB, mixFactor);
        float fresnel = pow(1.0 - abs(vNormal.z), 1.6);
        gl_FragColor = vec4(col, 0.22 + fresnel * 0.34);
      }
    `
  });

  const fluidMesh = new THREE.Mesh(fluidGeo, fluidMat);
  heroGroup.add(fluidMesh);

  // Anillos orbitales finos
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(3.5, 0.014, 16, 120),
    new THREE.MeshBasicMaterial({ color: 0xC4B5FD, transparent: true, opacity: 0.24 })
  );
  ring1.rotation.x = Math.PI / 2.6;
  ring1.rotation.y = Math.PI / 6;
  heroGroup.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(4.15, 0.01, 16, 120),
    new THREE.MeshBasicMaterial({ color: 0xA855F7, transparent: true, opacity: 0.16 })
  );
  ring2.rotation.x = -Math.PI / 3;
  ring2.rotation.z = Math.PI / 5;
  heroGroup.add(ring2);

  // Partículas flotantes (constelación editorial profunda)
  const particleCount = 220;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 28;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 15 - 2;
  }
  const particlesGeo = new THREE.BufferGeometry();
  particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particlesMat = new THREE.PointsMaterial({
    color: 0xC4B5FD,
    size: 0.055,
    transparent: true,
    opacity: 0.5
  });
  const particles = new THREE.Points(particlesGeo, particlesMat);
  scene.add(particles);

  // Seguimiento suave del cursor, velocidad y scroll
  let targetX = 0;
  let targetY = 0;
  let prevX = 0;
  let prevY = 0;
  let velocity = 0;
  let scrollProgress = 0;

  window.addEventListener('pointermove', (e) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = -(e.clientY / window.innerHeight - 0.5) * 2;
    const dx = nx - prevX;
    const dy = ny - prevY;
    velocity = Math.min(Math.hypot(dx, dy) * 3.5, 1.2);
    prevX = nx;
    prevY = ny;
    targetX = nx;
    targetY = ny;
  }, { passive: true });

  window.addEventListener('scroll', () => {
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    scrollProgress = window.scrollY / maxScroll;
  }, { passive: true });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    heroGroup.position.x = window.innerWidth > 860 ? 3.3 : 0;
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    velocity *= 0.92;
    uniforms.uTime.value = elapsed;
    uniforms.uVelocity.value += (velocity - uniforms.uVelocity.value) * 0.1;
    uniforms.uMouse.value.lerp(new THREE.Vector2(targetX, targetY), 0.08);

    fluidMesh.rotation.y = elapsed * 0.16 + scrollProgress * Math.PI * 1.4;
    fluidMesh.rotation.x = elapsed * 0.09;

    ring1.rotation.z = elapsed * 0.14;
    ring2.rotation.y = -elapsed * 0.11;

    heroGroup.position.y = Math.sin(elapsed * 0.75) * 0.25 - scrollProgress * 2.6;
    heroGroup.rotation.y += (targetX * 0.42 - heroGroup.rotation.y) * 0.05;
    heroGroup.rotation.x += (targetY * 0.24 - heroGroup.rotation.x) * 0.05;

    particles.rotation.y = elapsed * 0.025 + targetX * 0.09;
    particles.rotation.x = targetY * 0.06 + scrollProgress * 0.45;

    renderer.render(scene, camera);
  }
  animate();
}

function initUnseenInteractions() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Aura luminosa + anillo editorial estilo Unseen siguiendo al cursor con inercia
  const aura = document.createElement('div');
  aura.className = 'cursor-aura';
  aura.setAttribute('aria-hidden', 'true');
  document.body.appendChild(aura);

  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  ring.setAttribute('aria-hidden', 'true');
  document.body.appendChild(ring);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let pointerVisible = false;

  // Inercia de scroll para skew/peel-back estilo Unseen Projects
  let lastScrollY = window.scrollY;
  let scrollSkew = 0;

  window.addEventListener('pointermove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    pointerVisible = true;
    aura.style.opacity = '1';
    aura.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

    const overCard = e.target.closest('.project-card');
    const overInteractive = e.target.closest('a, button, .tool-badge');

    ring.classList.toggle('is-hidden-on-card', Boolean(overCard));
    ring.classList.toggle('is-hover-interactive', Boolean(!overCard && overInteractive));

    // Spotlight + tilt 3D sutil en tarjetas
    const card = e.target.closest('.project-card, .diff-card');
    if (card) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      const rotateY = ((x / rect.width) - 0.5) * 6;
      const rotateX = ((y / rect.height) - 0.5) * -6;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    }
  }, { passive: true });

  document.addEventListener('pointerout', (e) => {
    const card = e.target.closest('.project-card, .diff-card');
    if (card && !card.contains(e.relatedTarget)) {
      card.style.transform = '';
    }
  });

  function updateKineticLoop() {
    if (pointerVisible) {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.opacity = '1';
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
    }

    const currentScrollY = window.scrollY;
    const delta = currentScrollY - lastScrollY;
    lastScrollY = currentScrollY;

    const targetSkew = Math.max(Math.min(delta * 0.08, 3.5), -3.5);
    scrollSkew += (targetSkew - scrollSkew) * 0.14;

    if (Math.abs(scrollSkew) > 0.02) {
      projectsGrid.querySelectorAll('.project-card:not(:hover)').forEach((card) => {
        card.style.transform = `perspective(1000px) skewY(${scrollSkew.toFixed(2)}deg)`;
      });
    } else if (Math.abs(delta) === 0 && Math.abs(scrollSkew) <= 0.02) {
      projectsGrid.querySelectorAll('.project-card:not(:hover)').forEach((card) => {
        if (card.style.transform.includes('skewY')) {
          card.style.transform = '';
        }
      });
    }

    requestAnimationFrame(updateKineticLoop);
  }
  requestAnimationFrame(updateKineticLoop);
}

function initScrollReveal() {
  const targets = document.querySelectorAll('.stack-wrapper, .section-header, .diff-card, .process-card, .contact-card');
  targets.forEach((el) => el.classList.add('reveal-item'));

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach((el) => observer.observe(el));
}

/* =========================================================
   BOTÓN VOLVER ARRIBA (SCROLL SUAVE)
   ========================================================= */
function initScrollTop() {
  const backToTopBtn = document.getElementById('backToTop');
  const scrollTriggers = document.querySelectorAll('a[href="#top"], .js-scroll-top');

  scrollTriggers.forEach((el) => {
    el.addEventListener('click', (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('is-visible');
    } else {
      backToTopBtn.classList.remove('is-visible');
    }
  }, { passive: true });
}

/* =========================================================
   INICIALIZACIÓN
   ========================================================= */
document.getElementById('currentYear').textContent = new Date().getFullYear();
renderProjects('all');
initThreeScene();
initUnseenInteractions();
initScrollReveal();
initScrollTop();

window.addEventListener('load', () => {
  const activeTab = document.querySelector('.tab-btn.is-active');
  moveTabIndicator(activeTab);
});

window.addEventListener('resize', () => {
  const activeTab = document.querySelector('.tab-btn.is-active');
  moveTabIndicator(activeTab);
});
