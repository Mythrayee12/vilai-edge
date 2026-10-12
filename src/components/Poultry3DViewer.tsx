import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const Poultry3DViewer: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hasWebGl, setHasWebGl] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check WebGL support
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGl(false);
        setIsLoading(false);
        return;
      }
    } catch {
      setHasWebGl(false);
      setIsLoading(false);
      return;
    }

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const width = container.clientWidth || 460;
    const height = container.clientHeight || 500;
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 4.2);

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // 4. Soft Studio Lighting (AgridFlow style)
    const ambientLight = new THREE.AmbientLight(0xf2f7f0, 1.2);
    scene.add(ambientLight);

    // Warm Key Light from upper-left
    const keyLight = new THREE.DirectionalLight(0xfffaed, 2.4);
    keyLight.position.set(3.5, 4.5, 3.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 10;
    keyLight.shadow.bias = -0.001;
    scene.add(keyLight);

    // Soft Botanical Fill Light from lower-right
    const fillLight = new THREE.DirectionalLight(0xe8efe4, 1.0);
    fillLight.position.set(-3, 1, 2);
    scene.add(fillLight);

    // Rim / Backlight for subtle feather silhouette
    const rimLight = new THREE.DirectionalLight(0xa5d6a7, 1.6);
    rimLight.position.set(0, 3, -4);
    scene.add(rimLight);

    // 5. Stylized 3D Chicken Model (Artisanal Botanical Poultry Sculpture)
    const chickenGroup = new THREE.Group();

    // Materials with soft subsurface-like finish
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xf5f3ea, // Warm off-white plumage
      roughness: 0.65,
      metalness: 0.05,
    });

    const featherLayerMat = new THREE.MeshStandardMaterial({
      color: 0xeadfc9, // Warm earthy secondary feather tone
      roughness: 0.75,
      metalness: 0.02,
    });

    const combMat = new THREE.MeshStandardMaterial({
      color: 0xb33927, // Natural terracotta/crimson comb
      roughness: 0.5,
      metalness: 0.05,
    });

    const beakMat = new THREE.MeshStandardMaterial({
      color: 0xd99b38, // Warm amber beak
      roughness: 0.4,
      metalness: 0.1,
    });

    const eyeMat = new THREE.MeshStandardMaterial({
      color: 0x1a241b,
      roughness: 0.2,
      metalness: 0.8,
    });

    // Main Body (Graceful tapered egg shape)
    const bodyGeo = new THREE.SphereGeometry(0.72, 32, 24);
    bodyGeo.scale(1.0, 1.15, 1.45);
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.position.set(0, 0, 0);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    chickenGroup.add(bodyMesh);

    // Breast / Chest plumage contour
    const breastGeo = new THREE.SphereGeometry(0.55, 24, 20);
    breastGeo.scale(0.9, 1.1, 1.1);
    const breastMesh = new THREE.Mesh(breastGeo, featherLayerMat);
    breastMesh.position.set(0, -0.1, 0.45);
    breastMesh.castShadow = true;
    chickenGroup.add(breastMesh);

    // Neck & Head
    const neckGeo = new THREE.CylinderGeometry(0.24, 0.38, 0.75, 24);
    const neckMesh = new THREE.Mesh(neckGeo, bodyMat);
    neckMesh.position.set(0, 0.65, 0.55);
    neckMesh.rotation.x = 0.25;
    neckMesh.castShadow = true;
    chickenGroup.add(neckMesh);

    const headGeo = new THREE.SphereGeometry(0.32, 24, 20);
    headGeo.scale(0.9, 1.05, 1.15);
    const headMesh = new THREE.Mesh(headGeo, bodyMat);
    headMesh.position.set(0, 1.05, 0.72);
    headMesh.castShadow = true;
    chickenGroup.add(headMesh);

    // Comb (Crest) - 3 scalloped tiers
    const combGroup = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const scallopGeo = new THREE.SphereGeometry(0.08 + i * 0.02, 16, 12);
      scallopGeo.scale(0.35, 1.3, 0.8);
      const scallop = new THREE.Mesh(scallopGeo, combMat);
      scallop.position.set(0, 0.25 + i * 0.03, -0.12 + i * 0.1);
      combGroup.add(scallop);
    }
    combGroup.position.set(0, 1.18, 0.75);
    chickenGroup.add(combGroup);

    // Wattles under beak
    const wattleGeo = new THREE.SphereGeometry(0.09, 14, 12);
    wattleGeo.scale(0.4, 1.4, 0.6);
    const wattleL = new THREE.Mesh(wattleGeo, combMat);
    wattleL.position.set(-0.04, 0.9, 0.95);
    const wattleR = new THREE.Mesh(wattleGeo, combMat);
    wattleR.position.set(0.04, 0.9, 0.95);
    chickenGroup.add(wattleL, wattleR);

    // Beak
    const beakGeo = new THREE.ConeGeometry(0.09, 0.24, 16);
    const beakMesh = new THREE.Mesh(beakGeo, beakMat);
    beakMesh.rotation.x = Math.PI / 2 + 0.15;
    beakMesh.position.set(0, 1.02, 1.1);
    chickenGroup.add(beakMesh);

    // Eyes
    const eyeGeo = new THREE.SphereGeometry(0.035, 12, 12);
    const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
    eyeL.position.set(-0.25, 1.1, 0.82);
    const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
    eyeR.position.set(0.25, 1.1, 0.82);
    chickenGroup.add(eyeL, eyeR);

    // Wings (Layered feathers on sides)
    const wingGeo = new THREE.SphereGeometry(0.45, 20, 16);
    wingGeo.scale(0.22, 0.95, 1.4);
    const wingL = new THREE.Mesh(wingGeo, featherLayerMat);
    wingL.position.set(-0.62, 0.08, -0.05);
    wingL.rotation.set(0.1, 0, -0.15);
    wingL.castShadow = true;

    const wingR = new THREE.Mesh(wingGeo, featherLayerMat);
    wingR.position.set(0.62, 0.08, -0.05);
    wingR.rotation.set(0.1, 0, 0.15);
    wingR.castShadow = true;
    chickenGroup.add(wingL, wingR);

    // Tail Feathers (Gracefully arched fan)
    const tailGroup = new THREE.Group();
    for (let t = -3; t <= 3; t++) {
      const tailFeatherGeo = new THREE.CylinderGeometry(0.02, 0.14, 0.95, 12);
      tailFeatherGeo.scale(0.3, 1.2, 0.8);
      const tailFeather = new THREE.Mesh(tailFeatherGeo, featherLayerMat);
      tailFeather.position.set(t * 0.05, 0.45 + (3 - Math.abs(t)) * 0.05, -0.75 - Math.abs(t) * 0.04);
      tailFeather.rotation.x = -0.75 + Math.abs(t) * 0.06;
      tailFeather.rotation.z = t * 0.08;
      tailFeather.castShadow = true;
      tailGroup.add(tailFeather);
    }
    chickenGroup.add(tailGroup);

    // Soft Ground Shadow disc
    const shadowGeo = new THREE.CircleGeometry(1.2, 32);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x17452b,
      transparent: true,
      opacity: 0.12,
    });
    const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.set(0, -0.95, 0);
    scene.add(shadowDisc);

    // Adjust entire chicken group position and initial slight turn
    chickenGroup.position.set(0, -0.1, 0);
    chickenGroup.rotation.y = -0.45; // Three-quarter portrait angle
    scene.add(chickenGroup);

    setIsLoading(false);

    // Mouse Tracking for subtle interactive responsiveness
    let mouseX = 0;
    let mouseY = 0;
    let targetRotY = -0.45;
    let targetRotX = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX = x;
      mouseY = y;
      targetRotY = -0.45 + mouseX * 0.6;
      targetRotX = mouseY * 0.25;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop (Subtle breathing and head glance)
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Restrained organic breathing motion
      chickenGroup.position.y = -0.1 + Math.sin(elapsedTime * 1.6) * 0.025;
      headMesh.rotation.y = Math.sin(elapsedTime * 0.8) * 0.04;
      headMesh.position.y = 1.05 + Math.sin(elapsedTime * 1.6) * 0.015;

      // Smooth interpolation toward mouse target
      chickenGroup.rotation.y += (targetRotY - chickenGroup.rotation.y) * 0.05;
      chickenGroup.rotation.x += (targetRotX - chickenGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[420px] sm:h-[480px] lg:h-[520px] flex items-center justify-center select-none">
      {/* 3D Canvas Mount */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing"></div>

      {/* Loading Indicator */}
      {isLoading && hasWebGl && (
        <div className="absolute inset-0 flex items-center justify-center bg-agrid-warm/40 backdrop-blur-xs">
          <div className="flex items-center gap-2 text-xs font-sans text-agrid-secondary">
            <span className="w-2 h-2 rounded-full bg-agrid-leaf animate-pulse"></span>
            <span>Rendering Studio Lighting...</span>
          </div>
        </div>
      )}

      {/* Graceful Static Fallback for low-end devices or WebGL unavailable */}
      {!hasWebGl && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-agrid-warm/80 border border-agrid-border rounded-2xl text-center">
          <div className="w-20 h-20 rounded-full bg-agrid-sage/50 flex items-center justify-center text-agrid-forest mb-3">
            <svg viewBox="0 0 48 48" className="w-12 h-12 fill-current">
              <path d="M24 6c-3.3 0-6 2.7-6 6 0 1.5.6 2.9 1.5 4-4.8 1.4-8.5 5.5-9.3 10.6C7.3 27 5 30 5 33.5 5 37.6 8.4 41 12.5 41h23c4.1 0 7.5-3.4 7.5-7.5 0-3.5-2.3-6.5-5.2-6.9-.8-5.1-4.5-9.2-9.3-10.6.9-1.1 1.5-2.5 1.5-4 0-3.3-2.7-6-6-6z"/>
            </svg>
          </div>
          <span className="font-serif text-lg text-agrid-forest">Poultry Observation Focal</span>
          <span className="text-xs text-agrid-secondary font-sans mt-1">High-Definition Visual Screening</span>
        </div>
      )}

      {/* Discreet Caption Tag */}
      <div className="absolute bottom-2 right-4 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-agrid-border/80 bg-white/80 text-[10px] text-agrid-secondary font-sans tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-agrid-leaf"></span>
          Studio 3D Subject • Move cursor to inspect
        </span>
      </div>
    </div>
  );
};
