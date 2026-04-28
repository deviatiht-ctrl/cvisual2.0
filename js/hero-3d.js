// Scene Three.js — Hero 3D background

(function() {
  let scene, camera, renderer, clock;
  let particlesMesh, ring1, ring2, orb;
  let mouseX = 0, mouseY = 0;
  let targetX = 0, targetY = 0;

  function initHero3D() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    scene    = new THREE.Scene();
    camera   = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    clock    = new THREE.Clock();

    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    camera.position.z = 5;

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambient);

    const light1 = new THREE.PointLight(0x7C3AED, 3, 12);
    light1.position.set(3, 3, 3);
    scene.add(light1);

    const light2 = new THREE.PointLight(0x06B6D4, 3, 12);
    light2.position.set(-3, -2, 2);
    scene.add(light2);

    createParticleField();
    createFloatingRings();
    createDistortionOrb();

    window.addEventListener('mousemove', e => {
      mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    window.addEventListener('resize', onResize);
    animate();
  }

  function createParticleField() {
    const count     = 1800;
    const geometry  = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors    = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16;

      const r = Math.random();
      if (r < 0.33) {
        colors[i*3]=0.49; colors[i*3+1]=0.23; colors[i*3+2]=0.93;
      } else if (r < 0.66) {
        colors[i*3]=0.02; colors[i*3+1]=0.71; colors[i*3+2]=0.83;
      } else {
        colors[i*3]=0.9; colors[i*3+1]=0.9; colors[i*3+2]=1.0;
      }
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color',    new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      sizeAttenuation: true,
    });

    particlesMesh = new THREE.Points(geometry, material);
    scene.add(particlesMesh);
  }

  function createFloatingRings() {
    const geo1 = new THREE.TorusGeometry(2.6, 0.009, 16, 120);
    const mat1 = new THREE.MeshBasicMaterial({ color: 0x7C3AED, transparent: true, opacity: 0.3 });
    ring1 = new THREE.Mesh(geo1, mat1);
    ring1.rotation.x = Math.PI / 4;
    scene.add(ring1);

    const geo2 = new THREE.TorusGeometry(3.4, 0.006, 16, 120);
    const mat2 = new THREE.MeshBasicMaterial({ color: 0x06B6D4, transparent: true, opacity: 0.2 });
    ring2 = new THREE.Mesh(geo2, mat2);
    ring2.rotation.x = -Math.PI / 6;
    ring2.rotation.y =  Math.PI / 4;
    scene.add(ring2);

    // Third decorative ring
    const geo3 = new THREE.TorusGeometry(4.0, 0.004, 16, 120);
    const mat3 = new THREE.MeshBasicMaterial({ color: 0xA855F7, transparent: true, opacity: 0.12 });
    const ring3 = new THREE.Mesh(geo3, mat3);
    ring3.rotation.x = Math.PI / 3;
    ring3.rotation.z = Math.PI / 5;
    scene.add(ring3);
    scene.userData.ring3 = ring3;
  }

  function createDistortionOrb() {
    const geo = new THREE.SphereGeometry(0.9, 64, 64);
    const mat = new THREE.MeshPhongMaterial({
      color: 0x7C3AED,
      emissive: 0x3D1A7A,
      transparent: true,
      opacity: 0.13,
    });
    orb = new THREE.Mesh(geo, mat);
    orb.position.set(2.2, 0.5, -1.5);
    scene.add(orb);

    // Second smaller cyan orb
    const geo2 = new THREE.SphereGeometry(0.5, 32, 32);
    const mat2 = new THREE.MeshPhongMaterial({
      color: 0x06B6D4,
      emissive: 0x0A3040,
      transparent: true,
      opacity: 0.1,
    });
    const orb2 = new THREE.Mesh(geo2, mat2);
    orb2.position.set(-2.5, -1, -1);
    scene.add(orb2);
    scene.userData.orb2 = orb2;
  }

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    targetX += (mouseX - targetX) * 0.04;
    targetY += (mouseY - targetY) * 0.04;

    if (particlesMesh) {
      particlesMesh.rotation.y = t * 0.04;
      particlesMesh.rotation.x = t * 0.015;
    }

    if (ring1) ring1.rotation.z = t * 0.25;
    if (ring2) {
      ring2.rotation.z = -t * 0.18;
      ring2.rotation.y =  t * 0.08;
    }
    if (scene.userData.ring3) {
      scene.userData.ring3.rotation.z = t * 0.1;
    }

    if (orb) {
      orb.scale.setScalar(1 + Math.sin(t * 1.8) * 0.06);
      orb.position.y = 0.5 + Math.sin(t * 1.2) * 0.35;
    }
    if (scene.userData.orb2) {
      scene.userData.orb2.position.y = -1 + Math.sin(t * 0.8 + 1) * 0.2;
    }

    camera.position.x += (targetX * 0.4 - camera.position.x) * 0.04;
    camera.position.y += (-targetY * 0.25 - camera.position.y) * 0.04;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }

  function onResize() {
    if (!camera || !renderer) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  document.addEventListener('DOMContentLoaded', initHero3D);
})();
