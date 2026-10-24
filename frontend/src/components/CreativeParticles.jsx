import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * CreativeParticles - WebGL 3D Point-Cloud Canvas
 * Modeled after Daniel Ingrassia's award-winning creative portfolio:
 * - 12,000+ glowing particles
 * - Realistic anatomical human bust silhouette
 * - Sliced / fragmented transformation on scroll
 * - Double-helix DNA strand morph on scroll
 * - Orbital ring & cosmic stardust states
 * - Interactive cursor repulsion & smooth 3D tilt tracking
 */
export default function CreativeParticles({ scrollProgress, activeSection }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 11;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // --- Point Sprite Texture ---
    const createParticleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.2, 'rgba(230, 240, 255, 0.9)');
      gradient.addColorStop(0.5, 'rgba(180, 210, 255, 0.35)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(32, 32, 32, 0, Math.PI * 2);
      ctx.fill();
      return new THREE.CanvasTexture(canvas);
    };

    const particleTexture = createParticleTexture();

    // --- Generate Point Clouds ---
    const PARTICLE_COUNT = 11000;
    const geometry = new THREE.BufferGeometry();

    const currentPositions = new Float32Array(PARTICLE_COUNT * 3);
    const targetPositions = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const colors = new Float32Array(PARTICLE_COUNT * 3);

    // Shape 0: Realistic Human Silhouette Bust (Ingrassia inspired)
    const shapeBust = new Float32Array(PARTICLE_COUNT * 3);
    // Shape 1: Sliced Horizontal Cut State
    const shapeSliced = new Float32Array(PARTICLE_COUNT * 3);
    // Shape 2: Double-Helix DNA Stream
    const shapeHelix = new Float32Array(PARTICLE_COUNT * 3);
    // Shape 3: Planetary Orbit Vortex Ring
    const shapeVortex = new Float32Array(PARTICLE_COUNT * 3);
    // Shape 4: Galaxy Constellation
    const shapeConstellation = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;

      // Random jitter factors
      const u = Math.random();
      const v = Math.random();
      const w = Math.random();

      // 1. HUMAN BUST SHAPE (Head, neck, shoulders, chin, hair)
      let bx = 0, by = 0, bz = 0;
      if (i < PARTICLE_COUNT * 0.45) {
        // Head / Face / Cranium
        const theta = u * Math.PI * 2;
        const phi = Math.acos(2 * v - 1);
        const rHead = 1.6 + (Math.sin(theta * 3) * Math.cos(phi * 2) * 0.15) + (w * 0.2);
        
        let hx = rHead * Math.sin(phi) * Math.cos(theta) * 0.82;
        let hy = rHead * Math.cos(phi) * 1.1 + 0.8;
        let hz = rHead * Math.sin(phi) * Math.sin(theta) * 0.95;

        // Taper for jawline and chin
        if (hy < 0.8) {
          const jawFactor = (hy + 0.8) / 1.6;
          hx *= 0.65 + 0.35 * jawFactor;
          hz = Math.max(hz, -0.6); // Chin forward
        }

        // Cranium volume and hair curls on top/back
        if (hy > 0.8) {
          hy += Math.sin(theta * 8) * 0.12 * (w - 0.5);
          hx += Math.cos(theta * 6) * 0.1 * (w - 0.5);
        }

        bx = hx;
        by = hy;
        bz = hz;
      } else if (i < PARTICLE_COUNT * 0.62) {
        // Neck cylinder
        const theta = u * Math.PI * 2;
        const hNeck = (v * 1.2) - 0.9; // -0.9 to 0.3
        const rNeck = 0.65 + (w * 0.15);
        bx = Math.cos(theta) * rNeck * 0.85;
        by = hNeck;
        bz = Math.sin(theta) * rNeck * 0.95;
      } else {
        // Torso / Shoulders / Chest slope
        const tShoulder = u; // 0 to 1
        const shoulderWidth = 4.8;
        const sx = (v - 0.5) * shoulderWidth;
        const sy = -1.2 - (Math.abs(sx) * 0.55) - (w * 1.8);
        const sz = (Math.random() - 0.5) * (1.6 - Math.abs(sx) * 0.2);

        bx = sx;
        by = sy;
        bz = sz;
      }

      shapeBust[i3] = bx;
      shapeBust[i3 + 1] = by;
      shapeBust[i3 + 2] = bz;

      // 2. SLICED SHAPE (Horizontal clean cut at eye level, upper part floating up & back)
      let sx = bx;
      let sy = by;
      let sz = bz;
      if (by > 0.65) {
        sy += 0.85;
        sz -= 0.45;
        sx += (Math.random() - 0.5) * 0.2;
      } else {
        sy -= 0.35;
        sz += 0.25;
      }
      shapeSliced[i3] = sx;
      shapeSliced[i3 + 1] = sy;
      shapeSliced[i3 + 2] = sz;

      // 3. DOUBLE-HELIX DNA WAVE SHAPE (Exact match to Daniel's screenshot 4!)
      const helixT = (i / PARTICLE_COUNT) * Math.PI * 12; // 6 full turns
      const helixRadius = 1.4 + (Math.sin(helixT * 0.5) * 0.3);
      const isStrandA = i % 2 === 0;
      const strandOffset = isStrandA ? 0 : Math.PI;
      const waveX = ((i / PARTICLE_COUNT) - 0.5) * 11.0;
      const waveY = (waveX * 0.45) + Math.sin(helixT + strandOffset) * helixRadius;
      const waveZ = Math.cos(helixT + strandOffset) * helixRadius;
      
      // Some rungs connecting the two strands
      let hx = waveX;
      let hy = waveY;
      let hz = waveZ;
      if (i % 7 === 0) {
        const rungLerp = Math.random();
        hy = (waveX * 0.45) + Math.sin(helixT) * helixRadius * (1 - 2 * rungLerp);
        hz = Math.cos(helixT) * helixRadius * (1 - 2 * rungLerp);
      }
      shapeHelix[i3] = hx + (Math.random() - 0.5) * 0.15;
      shapeHelix[i3 + 1] = hy + (Math.random() - 0.5) * 0.15;
      shapeHelix[i3 + 2] = hz + (Math.random() - 0.5) * 0.15;

      // 4. PLANETARY VORTEX RING SHAPE
      const ringAngle = u * Math.PI * 2;
      const ringRadius = 2.2 + Math.pow(v, 1.8) * 3.5;
      const ringHeight = (w - 0.5) * 0.8 * (1 + ringRadius * 0.2);
      shapeVortex[i3] = Math.cos(ringAngle) * ringRadius;
      shapeVortex[i3 + 1] = Math.sin(ringAngle) * ringRadius * 0.4 + ringHeight;
      shapeVortex[i3 + 2] = Math.sin(ringAngle) * ringRadius * 0.85 + (w - 0.5);

      // 5. GALAXY / EXPANDED CONSTELLATION SHAPE
      const armAngle = u * Math.PI * 4;
      const armDist = 0.5 + Math.pow(v, 0.7) * 6.5;
      shapeConstellation[i3] = Math.cos(armAngle) * armDist + (Math.random() - 0.5) * 1.5;
      shapeConstellation[i3 + 1] = (Math.random() - 0.5) * 4.5;
      shapeConstellation[i3 + 2] = Math.sin(armAngle) * armDist * 0.6 + (Math.random() - 0.5) * 2.0;

      // Initialize current position to Bust
      currentPositions[i3] = shapeBust[i3];
      currentPositions[i3 + 1] = shapeBust[i3 + 1];
      currentPositions[i3 + 2] = shapeBust[i3 + 2];

      targetPositions[i3] = shapeBust[i3];
      targetPositions[i3 + 1] = shapeBust[i3 + 1];
      targetPositions[i3 + 2] = shapeBust[i3 + 2];

      // Particle sizes
      sizes[i] = Math.random() < 0.12 ? 2.8 : Math.random() < 0.35 ? 2.0 : 1.3;

      // Colors: Minimalist monochrome with soft cyan/starlight tint
      const tint = Math.random();
      if (tint > 0.88) {
        colors[i3] = 0.75;
        colors[i3 + 1] = 0.92;
        colors[i3 + 2] = 1.0; // Cool cyan starlight
      } else if (tint > 0.65) {
        colors[i3] = 0.95;
        colors[i3 + 1] = 0.95;
        colors[i3 + 2] = 1.0; // Pure luminous white
      } else {
        colors[i3] = 0.80;
        colors[i3 + 1] = 0.82;
        colors[i3 + 2] = 0.88; // Silver pearl
      }
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(currentPositions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.055,
      map: particleTexture,
      transparent: true,
      opacity: 0.85,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Dynamic camera distance for mobile vs desktop
    const updateCameraDistance = () => {
      const isMobile = window.innerWidth < 768;
      camera.position.z = isMobile ? 15.5 : 11;
    };
    updateCameraDistance();

    // --- Mouse & Touch Tracking & Raycasting ---
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const raycaster = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const mouse3D = new THREE.Vector3();

    const handleMouseMove = (e) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;

      raycaster.setFromCamera(new THREE.Vector2(mouse.targetX, mouse.targetY), camera);
      raycaster.ray.intersectPlane(plane, mouse3D);
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        const touch = e.touches[0];
        mouse.targetX = (touch.clientX / window.innerWidth) * 2 - 1;
        mouse.targetY = -(touch.clientY / window.innerHeight) * 2 + 1;

        raycaster.setFromCamera(new THREE.Vector2(mouse.targetX, mouse.targetY), camera);
        raycaster.ray.intersectPlane(plane, mouse3D);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    // --- Resize Handler ---
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      updateCameraDistance();
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    // --- Animation Loop ---
    let animationFrameId;
    let clock = new THREE.Clock();

    const render = () => {
      animationFrameId = requestAnimationFrame(render);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse follow (inertial damping)
      mouse.x += (mouse.targetX - mouse.x) * 0.045;
      mouse.y += (mouse.targetY - mouse.y) * 0.045;

      // Read current scroll progress ref or prop
      const p = window.__portfolioScrollProgress !== undefined ? window.__portfolioScrollProgress : 0;

      // Calculate Target Positions based on scroll segments
      // Segment 0: 0.0 - 0.22 (Bust)
      // Segment 1: 0.22 - 0.45 (Sliced)
      // Segment 2: 0.45 - 0.70 (Double Helix)
      // Segment 3: 0.70 - 0.88 (Vortex)
      // Segment 4: 0.88 - 1.00 (Constellation)

      let shapeSource, shapeDest, t;
      if (p < 0.22) {
        shapeSource = shapeBust;
        shapeDest = shapeSliced;
        t = (p - 0.08) / 0.14;
      } else if (p < 0.46) {
        shapeSource = shapeSliced;
        shapeDest = shapeHelix;
        t = (p - 0.22) / 0.24;
      } else if (p < 0.72) {
        shapeSource = shapeHelix;
        shapeDest = shapeVortex;
        t = (p - 0.46) / 0.26;
      } else {
        shapeSource = shapeVortex;
        shapeDest = shapeConstellation;
        t = (p - 0.72) / 0.28;
      }

      t = Math.max(0, Math.min(1, t));
      // Smooth Hermite interpolation
      const smoothT = t * t * (3 - 2 * t);

      // Repulsion radius from 3D mouse
      const repulsionRadiusSq = 1.9 * 1.9;

      const posAttr = geometry.attributes.position;
      const posArray = posAttr.array;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;

        // Base interpolated coordinate between current states
        let targetX = shapeSource[i3] * (1 - smoothT) + shapeDest[i3] * smoothT;
        let targetY = shapeSource[i3 + 1] * (1 - smoothT) + shapeDest[i3 + 1] * smoothT;
        let targetZ = shapeSource[i3 + 2] * (1 - smoothT) + shapeDest[i3 + 2] * smoothT;

        // Subtle organic breathing noise
        const noise = Math.sin(elapsedTime * 1.5 + i * 0.1) * 0.035;
        targetX += noise;
        targetY += noise * 0.7;

        // Mouse 3D repulsion physics
        const dx = targetX - mouse3D.x;
        const dy = targetY - mouse3D.y;
        const dz = targetZ - mouse3D.z;
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < repulsionRadiusSq && distSq > 0.0001) {
          const force = (1 - distSq / repulsionRadiusSq) * 0.65;
          targetX += (dx / Math.sqrt(distSq)) * force;
          targetY += (dy / Math.sqrt(distSq)) * force;
          targetZ += (dz / Math.sqrt(distSq)) * force * 0.5;
        }

        // Spring lerp to target
        posArray[i3] += (targetX - posArray[i3]) * 0.085;
        posArray[i3 + 1] += (targetY - posArray[i3 + 1]) * 0.085;
        posArray[i3 + 2] += (targetZ - posArray[i3 + 2]) * 0.085;
      }

      posAttr.needsUpdate = true;

      // Group rotation based on mouse & scroll
      points.rotation.y = mouse.x * 0.45 + elapsedTime * 0.04;
      points.rotation.x = -mouse.y * 0.35 + Math.sin(elapsedTime * 0.3) * 0.05;
      points.rotation.z = Math.sin(elapsedTime * 0.2) * 0.03;

      renderer.render(scene, camera);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      particleTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none'
      }}
    />
  );
}
