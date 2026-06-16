// ========================================================
// TECHFEST IIT BOMBAY - THE QUANTUM DYSON SPHERE ENGINE
// Breathtaking 3D WebGL Experience with True Interactivity
// Built with Three.js & GSAP
// ========================================================

gsap.registerPlugin(ScrollTrigger);

// --- 1. SYNTHETIC WEB AUDIO API ENGINE (100% Guaranteed Sound) ---
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function getAudioContext() {
    if (!audioCtx) {
        audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

function playCyberClick() {
    try {
        const ctx = getAudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
    } catch(e) { console.log("Audio muted"); }
}

function playLaserBlast() {
    try {
        const ctx = getAudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(300, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.6);
        gain.gain.setValueAtTime(0.4, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.6);
    } catch(e) { console.log("Audio muted"); }
}

function playTurboSpin() {
    try {
        const ctx = getAudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 0.4);
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
    } catch(e) { console.log("Audio muted"); }
}

// Hook Audio to all Interactive UI
document.querySelectorAll('a, button, input').forEach(el => {
    el.addEventListener('mouseenter', playCyberClick);
});

// --- 2. THREE.JS IMMERSIVE SCENE SETUP ---
const container = document.getElementById('canvas-container');

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x04040f, 0.015);

const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 10);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
container.appendChild(renderer.domElement);

// --- 3. DYNAMIC LIGHTING ---
const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambientLight);

const pointLight1 = new THREE.PointLight(0x00f0ff, 4, 60);
pointLight1.position.set(6, 6, 6);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0xff0077, 4, 60);
pointLight2.position.set(-6, -6, 6);
scene.add(pointLight2);

const coreLight = new THREE.PointLight(0x00f0ff, 5, 20);
coreLight.position.set(0, 0, 0);
scene.add(coreLight);

// --- 4. THE QUANTUM DYSON SPHERE (Stunning 3D Objects) ---
const dysonGroup = new THREE.Group();
scene.add(dysonGroup);

// Materials (Highly Premium Solid Shaders)
const coreMat = new THREE.MeshStandardMaterial({
    color: 0x0a0a2a,
    emissive: 0x00f0ff,
    emissiveIntensity: 0.5,
    roughness: 0.1,
    metalness: 0.9,
    wireframe: false
});

const ringMat1 = new THREE.MeshStandardMaterial({
    color: 0x00f0ff,
    emissive: 0x005577,
    emissiveIntensity: 0.4,
    roughness: 0.3,
    metalness: 0.8,
    wireframe: false
});

const ringMat2 = new THREE.MeshStandardMaterial({
    color: 0x111122,
    emissive: 0xff0077,
    emissiveIntensity: 0.4,
    roughness: 0.2,
    metalness: 0.9,
    wireframe: false
});

const satelliteMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0x00f0ff,
    emissiveIntensity: 1,
    roughness: 0
});

// A. Inner Cyber Core (Solid Icosahedron)
const innerCore = new THREE.Mesh(new THREE.IcosahedronGeometry(2, 0), coreMat);
dysonGroup.add(innerCore);

// B. Dyson Sphere Interlocking Rings
const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.15, 32, 100), ringMat1);
ring1.rotation.x = Math.PI / 3;
dysonGroup.add(ring1);

const ring2 = new THREE.Mesh(new THREE.TorusGeometry(4.0, 0.1, 32, 100), ringMat2);
ring2.rotation.y = Math.PI / 4;
dysonGroup.add(ring2);

const ring3 = new THREE.Mesh(new THREE.TorusGeometry(4.8, 0.08, 32, 100), ringMat1);
ring3.rotation.z = Math.PI / 6;
dysonGroup.add(ring3);

// C. Orbiting Satellites
const satelliteGroup = new THREE.Group();
dysonGroup.add(satelliteGroup);

for (let i = 0; i < 5; i++) {
    const sat = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16), satelliteMat);
    const angle = (i / 5) * Math.PI * 2;
    sat.position.set(Math.cos(angle) * 5.8, Math.sin(angle) * 5.8, 0);
    satelliteGroup.add(sat);
}

// --- 5. REALISTIC QUANTUM STARFIELD (2000 Floating Particles) ---
const particlesCount = 2000;
const particlesGeo = new THREE.BufferGeometry();
const posArray = new Float32Array(particlesCount * 3);
const warpVelocities = new Float32Array(particlesCount);

for (let i = 0; i < particlesCount * 3; i += 3) {
    posArray[i] = (Math.random() - 0.5) * 80;     // X
    posArray[i + 1] = (Math.random() - 0.5) * 80; // Y
    posArray[i + 2] = (Math.random() - 0.5) * 80; // Z
    warpVelocities[i / 3] = Math.random() * 0.1 + 0.02;
}

particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const particlesMat = new THREE.PointsMaterial({
    size: 0.1,
    color: 0x00f0ff,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
});

const starfield = new THREE.Points(particlesGeo, particlesMat);
scene.add(starfield);

// --- 6. MOUSE INTERACTIVITY: RAYCASTING & DRAG ROTATION ---
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };
let targetRotationX = 0;
let targetRotationY = 0;
let userDragRotationX = 0;
let userDragRotationY = 0;

// Update Mouse Position for Parallax & Raycasting
window.addEventListener('mousemove', (event) => {
    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ( (event.clientX - rect.left) / rect.width ) * 2 - 1;
    mouse.y = - ( (event.clientY - rect.top) / rect.height ) * 2 + 1;

    // Normal Parallax
    if (!isDragging) {
        targetRotationY = mouse.x * 0.8;
        targetRotationX = mouse.y * 0.8;
    }

    // Drag Rotate Calculation
    if (isDragging) {
        const deltaX = event.clientX - previousMousePosition.x;
        const deltaY = event.clientY - previousMousePosition.y;
        userDragRotationY += deltaX * 0.008;
        userDragRotationX += deltaY * 0.008;
        previousMousePosition = { x: event.clientX, y: event.clientY };
    }

    // Direct Raycasting Hover Glow
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects([innerCore, ring1, ring2, ring3]);
    
    const tip = document.getElementById('canvas-tip');
    const tipText = document.getElementById('canvas-tip-text');

    if (intersects.length > 0) {
        document.body.style.cursor = 'pointer';
        innerCore.material.emissiveIntensity = 1.0;
        if (tipText) tipText.innerText = "🚀 CLICK CORE FOR TURBO BOOST!";
        if (tip) tip.classList.add('scale-110', 'border-pink-500', 'bg-pink-950/90');
    } else {
        document.body.style.cursor = 'default';
        if (!isOverloaded) innerCore.material.emissiveIntensity = 0.5;
        if (tipText) tipText.innerText = "Interactive 3D: Drag or Click Core";
        if (tip) tip.classList.remove('scale-110', 'border-pink-500', 'bg-pink-950/90');
    }
});

// Click Core for Turbo Boost
window.addEventListener('mousedown', (event) => {
    // Only execute if clicking the actual 3D WebGL background or tip, not UI overlays
    if (event.target.id === 'canvas-container') {
        isDragging = true;
        previousMousePosition = { x: event.clientX, y: event.clientY };

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects([innerCore, ring1, ring2, ring3]);
        
        if (intersects.length > 0) {
            playTurboSpin();
            // Perform 3D Turbo Burst
            gsap.to(dysonGroup.rotation, { y: "+=6.28", x: "+=3.14", duration: 1.5, ease: "power3.out" });
            gsap.fromTo(innerCore.scale, { x: 1.6, y: 1.6, z: 1.6 }, { x: 1, y: 1, z: 1, duration: 1, ease: "elastic.out(1, 0.3)" });
        }
    }
});

window.addEventListener('mouseup', () => { isDragging = false; });
window.addEventListener('mouseleave', () => { isDragging = false; });

// --- 7. GSAP 3D SCROLL & CAMERA FLY-THROUGH ---
function setupCameraScroll() {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
        // Hero to About: Camera flies closer and angles
        gsap.to(dysonGroup.position, {
            x: -3.8, y: 0, z: 1.5,
            ease: "power2.inOut",
            scrollTrigger: { trigger: "#about", start: "top bottom", end: "center center", scrub: 1 }
        });

        // About to Interactive Zone: Faces Dyson Sphere directly in center
        gsap.to(dysonGroup.position, {
            x: 0, y: 2.2, z: 3.5, // Brings incredibly close for control
            ease: "power2.inOut",
            scrollTrigger: { trigger: "#interactive-zone", start: "top bottom", end: "center center", scrub: 1 }
        });

        // Interactive Zone to Attractions: Roams to the right
        gsap.to(dysonGroup.position, {
            x: 4.0, y: -0.5, z: 0,
            ease: "power3.inOut",
            scrollTrigger: { trigger: "#attractions", start: "top bottom", end: "center center", scrub: 1 }
        });

        // Attractions to Final Join Hook: Epic cosmic perspective
        gsap.to(dysonGroup.position, {
            x: -1, y: 0, z: 4.5,
            ease: "power2.out",
            scrollTrigger: { trigger: "#ca-join", start: "top bottom", end: "center center", scrub: 1 }
        });
    });
}
setupCameraScroll();

// --- 8. ROCK-SOLID THEME & OVERLOAD CONTROLLER LOGIC ---
let rotationSpeed = 0.01;
let isOverloaded = false;
let warpDriveActive = false;

// Dynamic Color Switcher
window.setTheme = function(themeName) {
    playCyberClick();

    // Highlight active button beautifully
    document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active-theme'));
    const activeBtn = document.getElementById(`theme-${themeName}`);
    if (activeBtn) activeBtn.classList.add('active-theme');

    let coreCol, ringCol, secondLightCol;

    if (themeName === 'cyan') {
        coreCol = 0x00f0ff; ringCol = 0x00f0ff; secondLightCol = 0xff0077;
    } else if (themeName === 'magenta') {
        coreCol = 0xff0077; ringCol = 0xff0077; secondLightCol = 0x9900ff;
    } else if (themeName === 'matrix') {
        coreCol = 0x00ff66; ringCol = 0x00ff66; secondLightCol = 0x0088ff;
    } else if (themeName === 'solar') {
        coreCol = 0xffaa00; ringCol = 0xffaa00; secondLightCol = 0xff3300;
    }

    // Instantly Update THREE Colors with GSAP smoothness
    gsap.to(coreMat.emissive, { r: ((coreCol >> 16) & 255)/255, g: ((coreCol >> 8) & 255)/255, b: (coreCol & 255)/255, duration: 0.8 });
    gsap.to(ringMat1.color, { r: ((ringCol >> 16) & 255)/255, g: ((ringCol >> 8) & 255)/255, b: (ringCol & 255)/255, duration: 0.8 });
    gsap.to(satelliteMat.emissive, { r: ((coreCol >> 16) & 255)/255, g: ((coreCol >> 8) & 255)/255, b: (coreCol & 255)/255, duration: 0.8 });
    gsap.to(particlesMat.color, { r: ((coreCol >> 16) & 255)/255, g: ((coreCol >> 8) & 255)/255, b: (coreCol & 255)/255, duration: 0.8 });
    
    pointLight1.color.setHex(coreCol);
    pointLight2.color.setHex(secondLightCol);
    coreLight.color.setHex(coreCol);
};

// Velocity Slider
const speedSlider = document.getElementById('speed-slider');
const speedDisplay = document.getElementById('speed-display');

if (speedSlider) {
    speedSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        rotationSpeed = 0.01 * val;
        speedDisplay.innerText = `${val.toFixed(1)}X SPEED`;
    });
}

// Toggle Core Shape Mode
let isWireframeMode = false;
window.toggleCoreShape = function() {
    playCyberClick();
    isWireframeMode = !isWireframeMode;
    coreMat.wireframe = isWireframeMode;
    ringMat1.wireframe = isWireframeMode;
    ringMat2.wireframe = isWireframeMode;
    
    document.getElementById('shape-status').innerText = isWireframeMode ? "Hologram Wireframe" : "Solid Dyson Sphere";
    gsap.fromTo(dysonGroup.scale, { x: 1.3, y: 1.3, z: 1.3 }, { x: 1, y: 1, z: 1, duration: 0.6, ease: "elastic.out(1, 0.4)" });
};

// ⚠️ Breathtaking Pure JS Core Overload Explosion
window.executeOverload = function() {
    if (isOverloaded) return;
    isOverloaded = true;
    warpDriveActive = true;
    playLaserBlast();

    const btn = document.getElementById('overload-btn');
    btn.innerText = "🚀 STABILIZING QUANTUM REACTOR...";
    btn.classList.add('animate-pulse', 'from-red-600', 'to-orange-600');
    document.body.classList.add('canvas-shake');

    // Make core blazingly bright
    gsap.to(coreMat.emissiveIntensity, { value: 3.0, duration: 0.5, yoyo: true, repeat: 5 });

    // Explode Interlocking Rings Outward
    gsap.to(ring1.scale, { x: 6, y: 6, z: 6, duration: 1.5, ease: "power2.out" });
    gsap.to(ring2.scale, { x: 7, y: 7, z: 7, duration: 1.5, ease: "power2.out" });
    gsap.to(ring3.scale, { x: 8, y: 8, z: 8, duration: 1.5, ease: "power2.out" });

    // Accelerate Rings rapidly
    const oldSpeed = rotationSpeed;
    rotationSpeed = 0.2; // 20x Turbo

    // After 2.5 seconds, Magically Reassemble everything
    setTimeout(() => {
        playTurboSpin();
        document.body.classList.remove('canvas-shake');
        warpDriveActive = false;

        // Bring Rings back beautifully
        gsap.to(ring1.scale, { x: 1, y: 1, z: 1, duration: 2, ease: "power3.inOut" });
        gsap.to(ring2.scale, { x: 1, y: 1, z: 1, duration: 2, ease: "power3.inOut" });
        gsap.to(ring3.scale, { x: 1, y: 1, z: 1, duration: 2, ease: "power3.inOut" });

        gsap.to(coreMat.emissiveIntensity, { value: 0.5, duration: 2, onComplete: () => {
            isOverloaded = false;
            rotationSpeed = oldSpeed;
            btn.innerText = "⚠️ TRIGGER OVERLOAD";
            btn.classList.remove('animate-pulse', 'from-red-600', 'to-orange-600');
        }});
    }, 3000);
};

// --- 9. 3D HOLOGRAPHIC TILT CARDS ---
document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -12;
        const rotateY = ((x - centerX) / centerX) * 12;
        
        card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
});

// --- 10. HIGH PERFORMANCE RENDER LOOP ---
function animate() {
    requestAnimationFrame(animate);

    // Continuous Independent Rotations
    ring1.rotation.z += rotationSpeed * 1.2;
    ring2.rotation.x += rotationSpeed * 1.5;
    ring3.rotation.y += rotationSpeed * 1.8;
    innerCore.rotation.y += rotationSpeed * 0.5;
    satelliteGroup.rotation.z -= rotationSpeed * 0.8;

    // Apply User Drag OR Mouse Parallax Lerping
    dysonGroup.rotation.y += ((userDragRotationY + targetRotationY) - dysonGroup.rotation.y) * 0.08;
    dysonGroup.rotation.x += ((userDragRotationX + targetRotationX) - dysonGroup.rotation.x) * 0.08;

    // Gentle vertical levitation
    dysonGroup.position.y += Math.sin(Date.now() * 0.002) * 0.002;

    // Dynamic Starfield Logic (Drift or WARP SPEED)
    const positions = particlesGeo.attributes.position.array;
    for (let i = 2; i < particlesCount * 3; i += 3) {
        if (warpDriveActive) {
            positions[i] += warpVelocities[(i - 2) / 3] * 30; // Blast towards camera (Warp)
        } else {
            positions[i] += warpVelocities[(i - 2) / 3] * 0.5; // Slow drift forwards
        }
        
        // Reset particle when it flies past the camera
        if (positions[i] > 15) {
            positions[i] = -70;
            positions[i-1] = (Math.random() - 0.5) * 80;
            positions[i-2] = (Math.random() - 0.5) * 80;
        }
    }
    particlesGeo.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
}
animate();

// --- 11. WINDOW RESIZE UTILITY ---
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
