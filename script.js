/* ============================================
   AL AWIR HYDRAULICS — PREMIUM DEMO SCRIPTS
   Three.js 3D Hydraulic Piston + GSAP Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    initThreeJS();
    initNavbar();
    initScrollReveal();
    initCounters();
    initSMSAnimation();
    initGauge();
    initFormHandler();
    initFloatingBtn();
    initParticles();
    initTiltEffects();
});

/* ============================================
   THREE.JS — 3D HYDRAULIC PISTON HERO
   ============================================ */
function initThreeJS() {
    const container = document.getElementById('three-canvas');
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x333344, 0.6);
    scene.add(ambientLight);

    const redLight = new THREE.PointLight(0xE63946, 1.5, 50);
    redLight.position.set(5, 5, 5);
    scene.add(redLight);

    const blueLight = new THREE.PointLight(0x3A86FF, 1.2, 50);
    blueLight.position.set(-5, -3, 5);
    scene.add(blueLight);

    const topLight = new THREE.DirectionalLight(0xffffff, 0.4);
    topLight.position.set(0, 10, 5);
    scene.add(topLight);

    // Materials
    const metalMaterial = new THREE.MeshStandardMaterial({
        color: 0x4A4A5C,
        metalness: 0.85,
        roughness: 0.25,
    });

    const chromeMaterial = new THREE.MeshStandardMaterial({
        color: 0xCCCCDD,
        metalness: 0.95,
        roughness: 0.1,
    });

    const redMaterial = new THREE.MeshStandardMaterial({
        color: 0xE63946,
        metalness: 0.7,
        roughness: 0.3,
        emissive: 0xE63946,
        emissiveIntensity: 0.15,
    });

    const sealMaterial = new THREE.MeshStandardMaterial({
        color: 0x111111,
        metalness: 0.2,
        roughness: 0.8,
    });

    // --- Build Hydraulic Piston Assembly ---
    const pistonGroup = new THREE.Group();

    // Outer Cylinder (barrel)
    const outerCylinder = new THREE.Mesh(
        new THREE.CylinderGeometry(0.8, 0.8, 5, 32),
        metalMaterial
    );
    outerCylinder.position.y = -0.5;
    pistonGroup.add(outerCylinder);

    // Cylinder end caps
    const endCapGeo = new THREE.CylinderGeometry(0.9, 0.9, 0.3, 32);
    const topCap = new THREE.Mesh(endCapGeo, metalMaterial);
    topCap.position.y = 2.1;
    pistonGroup.add(topCap);

    const bottomCap = new THREE.Mesh(endCapGeo, metalMaterial);
    bottomCap.position.y = -3.1;
    pistonGroup.add(bottomCap);

    // Piston rod (chrome)
    const pistonRod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.35, 0.35, 6, 32),
        chromeMaterial
    );
    pistonRod.position.y = 3;
    pistonGroup.add(pistonRod);

    // Piston head
    const pistonHead = new THREE.Mesh(
        new THREE.CylinderGeometry(0.75, 0.75, 0.5, 32),
        redMaterial
    );
    pistonHead.position.y = 0;
    pistonGroup.add(pistonHead);

    // Seals (rubber rings)
    const sealGeo = new THREE.TorusGeometry(0.82, 0.06, 8, 32);
    [-2.5, -1.0, 0.5, 2.0].forEach(y => {
        const seal = new THREE.Mesh(sealGeo, sealMaterial);
        seal.position.y = y;
        seal.rotation.x = Math.PI / 2;
        pistonGroup.add(seal);
    });

    // Hydraulic port connectors
    const portGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.6, 16);
    const port1 = new THREE.Mesh(portGeo, redMaterial);
    port1.rotation.z = Math.PI / 2;
    port1.position.set(1.1, -1.5, 0);
    pistonGroup.add(port1);

    const port2 = new THREE.Mesh(portGeo, redMaterial);
    port2.rotation.z = Math.PI / 2;
    port2.position.set(1.1, 1.0, 0);
    pistonGroup.add(port2);

    // Mounting eye (bottom)
    const eyeGeo = new THREE.TorusGeometry(0.4, 0.12, 16, 32);
    const mountingEye = new THREE.Mesh(eyeGeo, metalMaterial);
    mountingEye.position.y = -3.5;
    pistonGroup.add(mountingEye);

    // Rod end eye (top)
    const rodEye = new THREE.Mesh(eyeGeo, chromeMaterial);
    rodEye.position.y = 6.2;
    pistonGroup.add(rodEye);

    // Position the assembly
    pistonGroup.position.set(2, -1, 0);
    pistonGroup.rotation.z = -0.15;
    scene.add(pistonGroup);

    // --- Gear wheels (background decoration) ---
    const gearGroup = new THREE.Group();

    function createGear(radius, teeth, thickness, color) {
        const gear = new THREE.Group();
        // Main ring
        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(radius, thickness, 8, teeth * 2),
            new THREE.MeshStandardMaterial({ color, metalness: 0.8, roughness: 0.3, transparent: true, opacity: 0.4 })
        );
        gear.add(ring);
        // Hub
        const hub = new THREE.Mesh(
            new THREE.CylinderGeometry(radius * 0.25, radius * 0.25, thickness * 4, 16),
            new THREE.MeshStandardMaterial({ color, metalness: 0.8, roughness: 0.3, transparent: true, opacity: 0.3 })
        );
        hub.rotation.x = Math.PI / 2;
        gear.add(hub);
        return gear;
    }

    const gear1 = createGear(2, 20, 0.15, 0xE63946);
    gear1.position.set(-5, 3, -6);
    gearGroup.add(gear1);

    const gear2 = createGear(1.5, 16, 0.12, 0x3A86FF);
    gear2.position.set(-3, -2, -5);
    gearGroup.add(gear2);

    const gear3 = createGear(1, 12, 0.1, 0x2EC4B6);
    gear3.position.set(6, -3, -7);
    gearGroup.add(gear3);

    scene.add(gearGroup);

    // --- Floating particles in scene ---
    const particlesGeometry = new THREE.BufferGeometry();
    const particleCount = 80;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 20;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        color: 0xE63946,
        size: 0.03,
        transparent: true,
        opacity: 0.5,
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    camera.position.set(0, 1, 10);
    camera.lookAt(0, 0, 0);

    // Mouse interaction
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    // Animation loop
    let time = 0;
    function animate() {
        requestAnimationFrame(animate);
        time += 0.01;

        // Piston stroke animation
        const stroke = Math.sin(time * 1.5) * 1.5;
        pistonRod.position.y = 3 + stroke;
        pistonHead.position.y = stroke;
        rodEye.position.y = 6.2 + stroke;

        // Slow rotation
        pistonGroup.rotation.y = Math.sin(time * 0.3) * 0.2;
        pistonGroup.rotation.x = Math.sin(time * 0.2) * 0.05;

        // Mouse-driven camera
        camera.position.x += (mouseX * 2 - camera.position.x) * 0.02;
        camera.position.y += (mouseY * 1 + 1 - camera.position.y) * 0.02;
        camera.lookAt(0, 0, 0);

        // Gear rotations
        gear1.rotation.z += 0.003;
        gear2.rotation.z -= 0.004;
        gear3.rotation.z += 0.005;

        // Particles drift
        particles.rotation.y += 0.0005;

        // Pulsing lights
        redLight.intensity = 1.5 + Math.sin(time * 2) * 0.3;
        blueLight.intensity = 1.2 + Math.cos(time * 1.5) * 0.2;

        renderer.render(scene, camera);
    }
    animate();

    // Resize handler
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}

/* ============================================
   NAVIGATION
   ============================================ */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (toggle && links) {
        toggle.addEventListener('click', () => {
            links.classList.toggle('active');
            const spans = toggle.querySelectorAll('span');
            toggle.classList.toggle('open');
        });

        links.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                links.classList.remove('active');
            });
        });
    }
}

/* ============================================
   SCROLL REVEAL
   ============================================ */
function initScrollReveal() {
    // Add reveal class to elements
    const revealSelectors = [
        '.service-card',
        '.auto-feature',
        '.stat-card',
        '.team-card',
        '.conv-stat',
        '.contact-item',
        '.contact-form-wrap',
        '.section-header',
        '.emergency-content',
        '.phone-mockup-container',
    ];

    revealSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach((el, i) => {
            el.classList.add('reveal');
            if (i < 5) el.classList.add(`reveal-delay-${i + 1}`);
        });
    });

    // Use GSAP ScrollTrigger for reveals
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        document.querySelectorAll('.reveal').forEach(el => {
            ScrollTrigger.create({
                trigger: el,
                start: 'top 85%',
                onEnter: () => el.classList.add('revealed'),
                once: true,
            });
        });

        // Stat bars animation
        document.querySelectorAll('.stat-bar-fill').forEach(bar => {
            const targetWidth = bar.style.width;
            bar.style.width = '0%';
            ScrollTrigger.create({
                trigger: bar,
                start: 'top 90%',
                onEnter: () => {
                    bar.style.width = targetWidth;
                },
                once: true,
            });
        });

        // Hero entrance animation
        gsap.from('.hero-badge', { y: 30, opacity: 0, duration: 1, delay: 0.3, ease: 'power3.out' });
        gsap.from('.title-line', { y: 60, opacity: 0, duration: 1, stagger: 0.15, delay: 0.5, ease: 'power3.out' });
        gsap.from('.hero-subtitle', { y: 30, opacity: 0, duration: 1, delay: 1, ease: 'power3.out' });
        gsap.from('.hero-actions', { y: 30, opacity: 0, duration: 1, delay: 1.2, ease: 'power3.out' });
        gsap.from('.hero-stats-row', { y: 30, opacity: 0, duration: 1, delay: 1.4, ease: 'power3.out' });
    } else {
        // Fallback: simple intersection observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }
}

/* ============================================
   ANIMATED COUNTERS
   ============================================ */
function initCounters() {
    const counters = document.querySelectorAll('[data-count]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'));
                animateCounter(el, target);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el, target) {
    const duration = 2000;
    const start = Date.now();
    const initial = 0;

    function update() {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(initial + (target - initial) * eased);
        el.textContent = current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    update();
}

/* ============================================
   SMS ANIMATION
   ============================================ */
function initSMSAnimation() {
    const bubbles = document.querySelectorAll('.sms-bubble');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Stagger animation for SMS bubbles
                bubbles.forEach((bubble, i) => {
                    setTimeout(() => {
                        bubble.classList.add('visible');
                    }, i * 600);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const smsContainer = document.querySelector('.sms-messages');
    if (smsContainer) observer.observe(smsContainer);
}

/* ============================================
   PRESSURE GAUGE
   ============================================ */
function initGauge() {
    const gauge = document.querySelector('.gauge');
    if (!gauge) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                gauge.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(gauge);
}

/* ============================================
   FORM HANDLER
   ============================================ */
function initFormHandler() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;

        btn.innerHTML = '<span style="display:inline-flex;align-items:center;gap:8px;"><svg class="spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg> Sending...</span>';
        btn.style.opacity = '0.7';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = '<span style="display:inline-flex;align-items:center;gap:8px;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg> Request Sent!</span>';
            btn.style.background = '#2EC4B6';
            btn.style.opacity = '1';

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.disabled = false;
                form.reset();
            }, 3000);
        }, 1500);
    });
}

/* ============================================
   FLOATING EMERGENCY BUTTON
   ============================================ */
function initFloatingBtn() {
    const btn = document.getElementById('floating-btn');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });
}

/* ============================================
   AMBIENT PARTICLES (Canvas overlay)
   ============================================ */
function initParticles() {
    const overlay = document.getElementById('particles-overlay');
    if (!overlay) return;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    overlay.appendChild(canvas);

    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const particles = [];
    const particleCount = 40;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            size: Math.random() * 2 + 0.5,
            opacity: Math.random() * 0.15 + 0.03,
            color: ['230,57,70', '58,134,255', '46,196,182'][Math.floor(Math.random() * 3)],
        });
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
            ctx.fill();
        });

        requestAnimationFrame(animateParticles);
    }
    animateParticles();
}

/* ============================================
   TILT EFFECTS (3D Card Hover)
   ============================================ */
function initTiltEffects() {
    const cards = document.querySelectorAll('[data-tilt]');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / centerY * -5;
            const rotateY = (x - centerX) / centerX * 5;

            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });
    });
}
