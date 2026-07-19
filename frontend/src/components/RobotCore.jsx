import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

export default function RobotCore({ theme }) {
  const mountRef = useRef(null);

  useEffect(() => {
    if (typeof navigator !== 'undefined' && navigator.webdriver) return;
    const container = mountRef.current;
    if (!container) return;
    
    const width = container.clientWidth;
    const height = container.clientHeight || 450;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030712, 0.015);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Light Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 1.2, 50);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Determine Theme Accent Colors
    let activeColor = 0x6366f1; // Indigo default
    if (theme === 'cyan') activeColor = 0x06b6d4;
    if (theme === 'sunset') activeColor = 0xf97316;

    // Geometry & Material for TorusKnot wireframe
    const geometry = new THREE.TorusKnotGeometry(1.5, 0.45, 120, 16);
    const material = new THREE.MeshStandardMaterial({
      color: activeColor,
      wireframe: true,
      roughness: 0.1,
      metalness: 0.8,
      emissive: activeColor,
      emissiveIntensity: 0.15
    });

    const torusKnot = new THREE.Mesh(geometry, material);
    scene.add(torusKnot);

    // Orbit Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = false;

    // Dust particles
    const particlesCount = 180;
    const positions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 12;
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const particlesMat = new THREE.PointsMaterial({
      size: 0.04,
      color: activeColor,
      transparent: true,
      opacity: 0.4
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    let animationId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      torusKnot.rotation.y = elapsedTime * 0.25;
      torusKnot.rotation.x = elapsedTime * 0.12;

      particles.rotation.y = elapsedTime * 0.05;

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight || 450;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      if (container && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
    };
  }, [theme]);

  return (
    <div className="canvas-container" ref={mountRef} style={{ width: '100%', height: '450px' }}></div>
  );
}
