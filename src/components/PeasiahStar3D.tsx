"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface PeasiahStar3DProps {
  isBlue?: boolean;
  dropProgressRef?: React.MutableRefObject<number>;
}

export default function PeasiahStar3D({ isBlue = false, dropProgressRef }: PeasiahStar3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animFrameId = 0;
    let isVisible = true;
    let disposed = false;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 5.6);

    // Studio Environment Reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    // Multi-point studio lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7cb3ff, 1.8);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const bounceLight = new THREE.PointLight(0x3a6bc4, 2.5, 14);
    bounceLight.position.set(0, -3.5, 2.5);
    scene.add(bounceLight);

    // Intense white core lights passing through the center (gold region) of the star along Z-axis
    const centerWhiteLightFront = new THREE.PointLight(0xffffff, 10.0, 7);
    centerWhiteLightFront.position.set(0, 0, 0.75);
    scene.add(centerWhiteLightFront);

    const centerWhiteLightBack = new THREE.PointLight(0xffffff, 10.0, 7);
    centerWhiteLightBack.position.set(0, 0, -0.75);
    scene.add(centerWhiteLightBack);

    // Visible glowing white light shot straight through the middle (Z-axis) of the star
    const coreGlowGroup = new THREE.Group();
    scene.add(coreGlowGroup);

    const coreOrbGeo = new THREE.SphereGeometry(0.22, 24, 24);
    const coreOrbMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
    });
    const coreOrb = new THREE.Mesh(coreOrbGeo, coreOrbMat);
    coreGlowGroup.add(coreOrb);

    // Horizontal/depth Z-axis shaft piercing through the gold center toward the viewer
    const beamGeo = new THREE.CylinderGeometry(0.05, 0.14, 4.2, 24, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const centerBeam = new THREE.Mesh(beamGeo, beamMat);
    centerBeam.rotation.x = Math.PI / 2; // Align along Z-axis (shot through the middle)
    coreGlowGroup.add(centerBeam);

    // Volumetric white spotlight shooting straight out through the star's center toward camera
    const centerShaft = new THREE.SpotLight(0xffffff, 9, 12, Math.PI / 6, 0.5, 1);
    centerShaft.position.set(0, 0, -1.5);
    centerShaft.target.position.set(0, 0, 2);
    scene.add(centerShaft);
    scene.add(centerShaft.target);

    // Pivot group for the loaded 3D star
    const starPivot = new THREE.Group();
    scene.add(starPivot);

    // Decorative orbital rings & floating particles
    const ringGroup = new THREE.Group();
    scene.add(ringGroup);

    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.008, 12, 96), ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.12;
    ringGroup.add(ring1);

    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.28,
    });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.006, 12, 96), ringMat2);
    ring2.rotation.x = -Math.PI * 0.32;
    ring2.rotation.y = -Math.PI * 0.18;
    ringGroup.add(ring2);

    // Floating ambient starlight particles
    const particleCount = 48;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.9 + Math.random() * 1.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Animation mixer (if GLB has embedded clips)
    let mixer: THREE.AnimationMixer | null = null;

    // Load peasiah-star.glb with local Draco decoder (zero CDN latency)
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("/draco/");
    dracoLoader.preload();

    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    gltfLoader.load(
      "/3D-element/peasiah-star.glb",
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;

        // Normalize model center and scale to fit stage cleanly
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const targetSize = 2.75;
        const scale = targetSize / maxDim;

        model.scale.setScalar(scale);
        model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

        starPivot.add(model);

        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(model);
          gltf.animations.forEach((clip) => {
            mixer?.clipAction(clip).play();
          });
        }

        setLoadProgress(100);
        setIsLoaded(true);
      },
      (xhr) => {
        if (xhr.total > 0) {
          setLoadProgress(Math.min(99, Math.round((xhr.loaded / xhr.total) * 100)));
        }
      },
      () => {
        if (!disposed) {
          setHasError(true);
        }
      }
    );

    // Interactive pointer tracking (only moves when pointer enters the 3D area)
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let isHovered = false;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isHovered) return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetMouseX = nx * 0.55;
      targetMouseY = ny * 0.38;
    };

    const handlePointerEnter = () => {
      isHovered = true;
    };

    const handlePointerLeave = () => {
      isHovered = false;
      targetMouseX = 0;
      targetMouseY = 0;
    };

    container.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerenter", handlePointerEnter, { passive: true });
    container.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(container);

    // Pause render loop when off-screen
    const visObs = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    visObs.observe(container);

    // Animation loop — completely still unless mouse enters the 3D area
    const timer = new THREE.Timer();
    const projVec = new THREE.Vector3();
    let smoothDrop = 0;

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      timer.update();
      const delta = Math.min(timer.getDelta(), 0.05);

      if (mixer) mixer.update(delta);

      // Smooth pointer lerp (returns to 0 when mouse leaves)
      currentMouseX += (targetMouseX - currentMouseX) * 0.08;
      currentMouseY += (targetMouseY - currentMouseY) * 0.08;

      // Mouse-follow translation & tilt only when hovered (returns smoothly to rest)
      const targetPosX = currentMouseX * 0.65;
      const targetPosY = -currentMouseY * 0.5;
      starPivot.position.x += (targetPosX - starPivot.position.x) * 0.08;
      starPivot.position.y += (targetPosY - starPivot.position.y) * 0.08;

      starPivot.rotation.y = currentMouseX * 0.95;
      starPivot.rotation.x = currentMouseY * 0.65;
      starPivot.rotation.z = -currentMouseX * 0.12;

      // Hover scale response
      const targetScale = isHovered ? 1.05 : 1.0;
      starPivot.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);

      // Keep central 3D white light anchored to star center
      coreGlowGroup.position.x = starPivot.position.x;
      coreGlowGroup.position.y = starPivot.position.y;

      // Subtle mouse-only response on orbital rings
      ring1.rotation.y = Math.PI * 0.12 + currentMouseX * 0.25;
      ring2.rotation.x = -Math.PI * 0.32 + currentMouseY * 0.25;

      // Project star center to screen pixels so the DOM light orb stays locked to center on mouse move,
      // and glides smoothly without React re-render lag along the curvy scroll drop path
      const orbEl = orbRef.current;
      if (orbEl) {
        projVec.copy(starPivot.position).project(camera);
        const cW = container.clientWidth || 500;
        const cH = container.clientHeight || 500;
        const centerOffsetX = projVec.x * (cW * 0.5);
        const centerOffsetY = -projVec.y * (cH * 0.5);

        const targetDrop = dropProgressRef ? dropProgressRef.current : 0;
        smoothDrop += (targetDrop - smoothDrop) * 0.22;

        const dropX = Math.sin(smoothDrop * Math.PI * 1.5) * 90;
        const dropY = smoothDrop * 480;

        orbEl.style.transform = `translate3d(calc(-50% + ${centerOffsetX + dropX}px), calc(-50% + ${centerOffsetY + dropY}px), 0)`;
        orbEl.style.opacity =
          smoothDrop > 0.94 ? String(Math.max(0, 1 - (smoothDrop - 0.94) / 0.06)) : "1";
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(animFrameId);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerenter", handlePointerEnter);
      container.removeEventListener("pointerleave", handlePointerLeave);
      resizeObs.disconnect();
      visObs.disconnect();
      dracoLoader.dispose();
      envTarget.dispose();
      pmremGenerator.dispose();
      ring1.geometry.dispose();
      ring2.geometry.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      coreOrbGeo.dispose();
      coreOrbMat.dispose();
      beamGeo.dispose();
      beamMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[520px] flex items-center justify-center select-none">
      {/* Three.js Canvas Mount */}
      <div
        ref={containerRef}
        className={`relative w-full h-full cursor-grab active:cursor-grabbing transition-opacity duration-700 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        aria-label="Interactive 3D Peasiah Star"
      />

      {/* Smooth 60fps White Glow Orb locked to 3D star center & curving down on scroll */}
      {isLoaded && (
        <div
          ref={orbRef}
          className="pointer-events-none absolute left-1/2 top-1/2 z-30 flex items-center justify-center will-change-transform"
          style={{ transform: "translate3d(-50%, -50%, 0)" }}
        >
          <div
            className="absolute w-24 h-24 rounded-full blur-xl"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.88) 0%, rgba(191,219,254,0.38) 45%, transparent 72%)",
            }}
          />
          <div
            className="relative w-5 h-5 rounded-full bg-white"
            style={{
              boxShadow:
                "0 0 26px 12px rgba(255, 255, 255, 0.95), 0 0 68px 26px rgba(147, 197, 253, 0.8)",
            }}
          />
        </div>
      )}

      {/* Loading Indicator while GLB streams */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 pointer-events-none">
          <div className="relative w-14 h-14 flex items-center justify-center">
            <div
              className={`absolute inset-0 rounded-full border-2 border-t-transparent animate-spin ${
                isBlue ? "border-white/60" : "border-[#1F4EAA]/60"
              }`}
            />
            <span
              className={`font-mono text-[11px] font-semibold ${
                isBlue ? "text-white" : "text-[#1F4EAA]"
              }`}
            >
              {loadProgress}%
            </span>
          </div>
          <span
            className={`font-mono text-[10px] uppercase tracking-widest ${
              isBlue ? "text-blue-100/80" : "text-[#6B6D70]"
            }`}
          >
            Loading 3D Experience
          </span>
        </div>
      )}
    </div>
  );
}
