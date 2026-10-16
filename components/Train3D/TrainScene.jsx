"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * TrainScene Component
 * 5-Compartment Vintage Steam Train traveling on an infinite moving track.
 * Each compartment features ONE large, luminous vintage passenger window
 * with brass frames, grid mullions, and warm ambient interior glow.
 *
 * Compartments:
 * 1. About Me (The Engineer)
 * 2. Projects (Full-Stack Cargo)
 * 3. Tech Stack (Power Diagnostics)
 * 4. Blogs (Behind The Code)
 * 5. Contact (Telegraph Wire)
 */
const COMPARTMENTS_CONFIG = [
  {
    id: "about",
    number: "CAR 01",
    title: "ABOUT ME",
    subtitle: "Profile",
    isCrimson: false,
  },
  {
    id: "projects",
    number: "CAR 02",
    title: "PROJECTS",
    subtitle: "Full-Stack Cargo",
    isCrimson: true,
  },
  {
    id: "skills",
    number: "CAR 03",
    title: "TECH STACK",
    subtitle: "Power Diagnostics",
    isCrimson: false,
  },
  {
    id: "blogs",
    number: "CAR 04",
    title: "BLOGS",
    subtitle: "Behind The Code",
    isCrimson: true,
  },
  {
    id: "contact",
    number: "CAR 05",
    title: "CONTACT",
    subtitle: "Telegraph Wire",
    isCrimson: false,
  },
];

const calcCameraZ = (aspect) => {
  if (aspect < 1.6) {
    return Math.min(32.0, 16.0 * (1.6 / Math.max(aspect, 0.65)));
  }
  return 16.0;
};

export default function TrainScene({ onSelectWindow }) {
  const mountRef = useRef(null);
  const [hoveredWindow, setHoveredWindow] = useState(null);
  const [webglAvailable, setWebglAvailable] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // --- SCENE & RENDERER SETUP ---
    const scene = new THREE.Scene();
    scene.background = null;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 420;
    const aspect = width / height;

    const camera = new THREE.PerspectiveCamera(38, aspect, 0.1, 100);
    const initialZ = calcCameraZ(aspect);
    camera.position.set(-0.5, aspect < 1.6 ? 2.3 : 2.7, initialZ);
    camera.lookAt(-0.5, 0.75, 0);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: width > 768,
        powerPreference: "default",
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      if (width > 768) {
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFShadowMap;
      }
      container.appendChild(renderer.domElement);
    } catch (err) {
      console.warn("WebGL not supported or failed to create context:", err);
      setWebglAvailable(false);
      return;
    }

    // --- LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0xfff7e6, 1.5);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff2d4, 1.9);
    sunLight.position.set(10, 14, 12);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.left = -16;
    sunLight.shadow.camera.right = 16;
    sunLight.shadow.camera.top = 8;
    sunLight.shadow.camera.bottom = -8;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0xe8d0a9, 0.8);
    fillLight.position.set(-8, 3, 8);
    scene.add(fillLight);

    // --- SHARED MATERIALS PALETTE ---
    const materials = {
      crimson: new THREE.MeshStandardMaterial({
        color: 0x8f1d1d,
        roughness: 0.35,
        metalness: 0.25,
      }),
      crimsonDark: new THREE.MeshStandardMaterial({
        color: 0x5e1212,
        roughness: 0.5,
        metalness: 0.2,
      }),
      cream: new THREE.MeshStandardMaterial({
        color: 0xfaf3de,
        roughness: 0.45,
        metalness: 0.05,
      }),
      brass: new THREE.MeshStandardMaterial({
        color: 0xc69234,
        roughness: 0.25,
        metalness: 0.85,
      }),
      iron: new THREE.MeshStandardMaterial({
        color: 0x1f1d1a,
        roughness: 0.6,
        metalness: 0.6,
      }),
      woodTie: new THREE.MeshStandardMaterial({
        color: 0x3d352e,
        roughness: 0.9,
      }),
      railSteel: new THREE.MeshStandardMaterial({
        color: 0x9ca3af,
        metalness: 0.9,
        roughness: 0.25,
      }),
      plaqueMat: new THREE.MeshStandardMaterial({
        color: 0x24201c,
        roughness: 0.6,
        metalness: 0.4,
      }),
    };

    // --- CONFIGURATION FOR 5 COMPARTMENTS ---
    const compartmentsConfig = COMPARTMENTS_CONFIG;

    // --- ROOT HIERARCHY ---
    const trainGroup = new THREE.Group();
    scene.add(trainGroup);

    const rotatingWheels = [];
    const interactiveTargets = [];
    const compartmentsRegistry = [];

    // Helper: Wheel with spokes & rim
    const createWheel = (radius, thickness) => {
      const wheel = new THREE.Group();
      const tireGeo = new THREE.CylinderGeometry(radius, radius, thickness, 20);
      tireGeo.rotateX(Math.PI / 2);
      const tire = new THREE.Mesh(tireGeo, materials.iron);
      tire.castShadow = true;
      wheel.add(tire);

      const rimGeo = new THREE.TorusGeometry(radius * 0.85, 0.04, 8, 24);
      const rim = new THREE.Mesh(rimGeo, materials.brass);
      wheel.add(rim);

      for (let i = 0; i < 4; i++) {
        const spokeGeo = new THREE.BoxGeometry(radius * 1.7, 0.05, 0.05);
        spokeGeo.rotateZ((i * Math.PI) / 4);
        const spoke = new THREE.Mesh(spokeGeo, materials.brass);
        wheel.add(spoke);
      }

      rotatingWheels.push(wheel);
      return wheel;
    };

    // ========================================================
    // 1. FRONT STEAM LOCOMOTIVE
    // ========================================================
    const locomotive = new THREE.Group();
    locomotive.position.set(7.5, 0.6, 0);

    // Boiler barrel
    const boilerGeo = new THREE.CylinderGeometry(0.7, 0.7, 2.6, 24);
    boilerGeo.rotateZ(Math.PI / 2);
    const boiler = new THREE.Mesh(boilerGeo, materials.crimson);
    boiler.position.set(-0.2, 0.7, 0);
    boiler.castShadow = true;
    locomotive.add(boiler);

    // Boiler front cap
    const capGeo = new THREE.SphereGeometry(0.7, 20, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    capGeo.rotateZ(-Math.PI / 2);
    const boilerCap = new THREE.Mesh(capGeo, materials.crimsonDark);
    boilerCap.position.set(1.1, 0.7, 0);
    locomotive.add(boilerCap);

    // Brass boiler rings
    [-0.9, -0.2, 0.5].forEach((x) => {
      const ringGeo = new THREE.TorusGeometry(0.72, 0.03, 8, 30);
      ringGeo.rotateY(Math.PI / 2);
      const ring = new THREE.Mesh(ringGeo, materials.brass);
      ring.position.set(x, 0.7, 0);
      locomotive.add(ring);
    });

    // Smokestack & Lip
    const stackGeo = new THREE.CylinderGeometry(0.24, 0.18, 0.8, 16);
    const stack = new THREE.Mesh(stackGeo, materials.iron);
    stack.position.set(0.7, 1.6, 0);
    locomotive.add(stack);

    const stackLip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.08, 16),
      materials.brass
    );
    stackLip.position.set(0.7, 2.0, 0);
    locomotive.add(stackLip);

    // Steam dome
    const domeGeo = new THREE.SphereGeometry(0.3, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2);
    const dome = new THREE.Mesh(domeGeo, materials.brass);
    dome.position.set(-0.2, 1.4, 0);
    locomotive.add(dome);

    // Headlamp
    const lampBody = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.4), materials.iron);
    lampBody.position.set(1.6, 0.8, 0);
    locomotive.add(lampBody);

    const lampLensMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfef08a,
      emissiveIntensity: 0.9,
    });
    const lampLens = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.06, 16), lampLensMat);
    lampLens.rotateZ(Math.PI / 2);
    lampLens.position.set(1.82, 0.8, 0);
    locomotive.add(lampLens);

    // Cowcatcher
    const cowcatcherGeo = new THREE.ConeGeometry(0.7, 0.7, 4);
    cowcatcherGeo.rotateY(Math.PI / 4);
    cowcatcherGeo.rotateZ(-Math.PI / 2);
    const cowcatcher = new THREE.Mesh(cowcatcherGeo, materials.iron);
    cowcatcher.position.set(1.6, -0.1, 0);
    locomotive.add(cowcatcher);

    // Locomotive Cab
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.8, 1.6), materials.crimson);
    cab.position.set(-1.8, 0.9, 0);
    cab.castShadow = true;
    locomotive.add(cab);

    const cabRoofGeo = new THREE.CylinderGeometry(1.0, 1.0, 1.5, 20, 1, false, 0, Math.PI);
    cabRoofGeo.rotateZ(Math.PI / 2);
    const cabRoof = new THREE.Mesh(cabRoofGeo, materials.iron);
    cabRoof.position.set(-1.8, 1.8, 0);
    locomotive.add(cabRoof);

    const cabWinMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfef08a,
      emissiveIntensity: 0.45,
    });
    const cabWin = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 1.64), cabWinMat);
    cabWin.position.set(-1.8, 1.1, 0);
    locomotive.add(cabWin);

    // Locomotive Chassis & Wheels (3 large pairs)
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.25, 1.5), materials.iron);
    chassis.position.set(-0.5, -0.05, 0);
    locomotive.add(chassis);

    [-2.0, -0.8, 0.4].forEach((xPos) => {
      const wL = createWheel(0.55, 0.12);
      wL.position.set(xPos, -0.1, 0.85);
      locomotive.add(wL);

      const wR = createWheel(0.55, 0.12);
      wR.position.set(xPos, -0.1, -0.85);
      locomotive.add(wR);
    });

    trainGroup.add(locomotive);

    // ========================================================
    // 2. FIVE COMPARTMENTS WITH VINTAGE GLOWING WINDOWS
    // ========================================================
    const CAR_WIDTH = 2.6;
    const CAR_SPACING = 3.1;
    const FIRST_CAR_X = 4.0;

    compartmentsConfig.forEach((cfg, idx) => {
      const carX = FIRST_CAR_X - idx * CAR_SPACING;
      const car = new THREE.Group();
      car.position.set(carX, 0.6, 0);

      // Carriage Body
      const bodyMat = cfg.isCrimson ? materials.crimson : materials.cream;
      const body = new THREE.Mesh(new THREE.BoxGeometry(CAR_WIDTH, 1.7, 1.5), bodyMat);
      body.position.set(0, 0.85, 0);
      body.castShadow = true;
      body.userData = { id: cfg.id };
      car.add(body);
      interactiveTargets.push(body);

      // Waistband stripe
      const stripeMat = cfg.isCrimson ? materials.cream : materials.crimson;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(CAR_WIDTH + 0.04, 0.18, 1.52), stripeMat);
      stripe.position.set(0, 0.45, 0);
      stripe.userData = { id: cfg.id };
      car.add(stripe);
      interactiveTargets.push(stripe);

      // Curved Dark Roof
      const roofGeo = new THREE.CylinderGeometry(0.95, 0.95, CAR_WIDTH + 0.1, 20, 1, false, 0, Math.PI);
      roofGeo.rotateZ(Math.PI / 2);
      const roof = new THREE.Mesh(roofGeo, materials.iron);
      roof.position.set(0, 1.7, 0);
      roof.userData = { id: cfg.id };
      car.add(roof);
      interactiveTargets.push(roof);

      // Chassis
      const carChassis = new THREE.Mesh(new THREE.BoxGeometry(CAR_WIDTH + 0.2, 0.2, 1.4), materials.iron);
      carChassis.position.set(0, -0.05, 0);
      car.add(carChassis);

      // Wheels (2 pairs per compartment)
      [-0.8, 0.8].forEach((wX) => {
        const wF = createWheel(0.38, 0.1);
        wF.position.set(wX, -0.22, 0.82);
        car.add(wF);

        const wB = createWheel(0.38, 0.1);
        wB.position.set(wX, -0.22, -0.82);
        car.add(wB);
      });

      // Coupler to preceding car
      const coupler = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.15, 0.2), materials.iron);
      coupler.position.set(1.5, 0.05, 0);
      car.add(coupler);

      // ========================================================
      // CLEAN VINTAGE TRAIN WINDOW ASSEMBLY
      // ========================================================
      const windowGroup = new THREE.Group();
      windowGroup.position.set(0, 1.05, 0);

      // Front Window Glass (Warm glowing vintage passenger window)
      const winGlassMat = new THREE.MeshStandardMaterial({
        color: 0xfef08a,
        emissive: 0xfef08a,
        emissiveIntensity: 0.4,
        roughness: 0.15,
        metalness: 0.15,
      });

      const winGlass = new THREE.Mesh(
        new THREE.BoxGeometry(1.56, 0.94, 0.06),
        winGlassMat
      );
      winGlass.position.set(0, 0, 0.77);
      winGlass.userData = { id: cfg.id };
      windowGroup.add(winGlass);
      interactiveTargets.push(winGlass);

      compartmentsRegistry.push({
        id: cfg.id,
        glassMat: winGlassMat,
      });

      // Outer Window Frame Trim (Polished Brass)
      const frameTop = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.06, 0.06), materials.brass);
      frameTop.position.set(0, 0.49, 0.775);
      windowGroup.add(frameTop);

      const frameBottom = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.08, 0.09), materials.brass);
      frameBottom.position.set(0, -0.49, 0.78);
      windowGroup.add(frameBottom);

      const frameLeft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.98, 0.06), materials.brass);
      frameLeft.position.set(-0.80, 0, 0.775);
      windowGroup.add(frameLeft);

      const frameRight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.98, 0.06), materials.brass);
      frameRight.position.set(0.80, 0, 0.775);
      windowGroup.add(frameRight);

      // Polished Brass Handrail beneath the window
      const railGeo = new THREE.CylinderGeometry(0.02, 0.02, 1.6, 12);
      railGeo.rotateZ(Math.PI / 2);
      const handrail = new THREE.Mesh(railGeo, materials.brass);
      handrail.position.set(0, -0.62, 0.785);
      windowGroup.add(handrail);

      // Coach Identification Plaque beneath window
      const plaqueBack = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.18, 0.025), materials.brass);
      plaqueBack.position.set(0, -0.82, 0.765);
      windowGroup.add(plaqueBack);

      const plaqueCenter = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.14, 0.028), materials.plaqueMat);
      plaqueCenter.position.set(0, -0.82, 0.766);
      windowGroup.add(plaqueCenter);

      // Rear Window for depth & light pass-through
      const winGlassBack = new THREE.Mesh(
        new THREE.BoxGeometry(1.56, 0.94, 0.04),
        winGlassMat
      );
      winGlassBack.position.set(0, 0, -0.765);
      windowGroup.add(winGlassBack);

      const frameBackTop = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.06, 0.06), materials.brass);
      frameBackTop.position.set(0, 0.49, -0.775);
      windowGroup.add(frameBackTop);

      const frameBackBottom = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.08, 0.09), materials.brass);
      frameBackBottom.position.set(0, -0.49, -0.78);
      windowGroup.add(frameBackBottom);

      car.add(windowGroup);

      // If last car (Carriage 5 / Caboose), add tail lantern on rear!
      if (idx === compartmentsConfig.length - 1) {
        const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.35, 0.25), materials.iron);
        lantern.position.set(-1.45, 1.1, 0);
        car.add(lantern);

        const redLens = new THREE.Mesh(
          new THREE.SphereGeometry(0.08, 12, 12),
          new THREE.MeshBasicMaterial({ color: 0xef4444 })
        );
        redLens.position.set(-1.58, 1.1, 0);
        car.add(redLens);
      }

      trainGroup.add(car);
    });

    // ========================================================
    // 3. INFINITE MOVING RAILWAY TRACK & TIES
    // ========================================================
    const trackGroup = new THREE.Group();
    scene.add(trackGroup);

    // Continuous rails
    const railGeo = new THREE.BoxGeometry(60, 0.12, 0.08);
    const railLeft = new THREE.Mesh(railGeo, materials.railSteel);
    railLeft.position.set(0, 0.2, 0.72);
    trackGroup.add(railLeft);

    const railRight = new THREE.Mesh(railGeo, materials.railSteel);
    railRight.position.set(0, 0.2, -0.72);
    trackGroup.add(railRight);

    // Ballast stone gravel strip beneath track
    const ballastGeo = new THREE.BoxGeometry(60, 0.08, 2.8);
    const ballastMat = new THREE.MeshStandardMaterial({ color: 0x5a544e, roughness: 0.95 });
    const ballast = new THREE.Mesh(ballastGeo, ballastMat);
    ballast.position.set(0, 0.04, 0);
    ballast.receiveShadow = true;
    trackGroup.add(ballast);

    // 70 procedural wooden ties scrolling smoothly
    const NUM_TIES = 70;
    const TIE_SPACING = 0.75;
    const TRACK_SPAN = NUM_TIES * TIE_SPACING;
    const tieMeshes = [];

    const tieGeo = new THREE.BoxGeometry(0.24, 0.14, 2.2);
    for (let i = 0; i < NUM_TIES; i++) {
      const tie = new THREE.Mesh(tieGeo, materials.woodTie);
      tie.position.set(-TRACK_SPAN / 2 + i * TIE_SPACING, 0.12, 0);
      tie.receiveShadow = true;
      trackGroup.add(tie);
      tieMeshes.push(tie);
    }

    // ========================================================
    // 4. 3D SMOKE PARTICLES
    // ========================================================
    const smokePuffs = [];
    const MAX_PUFFS = 22;
    const smokeMat = new THREE.MeshStandardMaterial({
      color: 0xf5eedb,
      transparent: true,
      opacity: 0.65,
      roughness: 0.8,
    });

    for (let i = 0; i < MAX_PUFFS; i++) {
      const pGeo = new THREE.SphereGeometry(0.25, 8, 8);
      const puff = new THREE.Mesh(pGeo, smokeMat.clone());
      puff.visible = false;
      scene.add(puff);
      smokePuffs.push({
        mesh: puff,
        life: 0,
        maxLife: 1.8 + Math.random() * 0.8,
        vx: -(3.2 + Math.random() * 1.6),
        vy: 1.1 + Math.random() * 0.8,
        vz: (Math.random() - 0.5) * 0.6,
        growth: 0.8 + Math.random() * 0.4,
      });
    }

    let smokeSpawnTimer = 0;

    // ========================================================
    // 5. RAYCASTING & INTERACTION (MOVE-ONLY THROTTLED)
    // ========================================================
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-999, -999);
    let mouseMoved = true;

    const onMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouseMoved = true;

      // Subtle camera tilt with mouse
      const targetCamX = -0.5 + (e.clientX / window.innerWidth - 0.5) * 3.5;
      const targetCamY = 3.4 - (e.clientY / window.innerHeight - 0.5) * 1.0;
      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.lookAt(-0.5, 0.7, 0);
    };

    const onMouseLeave = (e) => {
      if (!e.relatedTarget) {
        mouse.set(-999, -999);
        mouseMoved = true;
      }
    };

    const handleInteraction = (clientX, clientY) => {
      if (!renderer || !renderer.domElement) return;
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(interactiveTargets, true);

      if (intersects.length > 0) {
        let target = intersects[0].object;
        while (target && !target.userData?.id && target.parent) {
          target = target.parent;
        }
        if (target && target.userData?.id && onSelectWindow) {
          onSelectWindow(target.userData.id);
        }
      }
    };

    const onClick = (e) => {
      handleInteraction(e.clientX, e.clientY);
    };

    const onTouchEnd = (e) => {
      if (e.changedTouches && e.changedTouches.length > 0) {
        const touch = e.changedTouches[0];
        handleInteraction(touch.clientX, touch.clientY);
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseout", onMouseLeave);
    renderer.domElement.addEventListener("click", onClick);
    renderer.domElement.addEventListener("touchend", onTouchEnd, { passive: true });

    // ========================================================
    // 6. ANIMATION LOOP
    // ========================================================
    let lastTime = performance.now();
    let animationFrameId;
    const TRAIN_SPEED = 6.8;

    const animate = (currentTime) => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;
      const elapsed = currentTime / 1000;

      // Moving track ties
      const shift = TRAIN_SPEED * delta;
      tieMeshes.forEach((tie) => {
        tie.position.x -= shift;
        if (tie.position.x < -TRACK_SPAN / 2) {
          tie.position.x += TRACK_SPAN;
        }
      });

      // Train suspension sway
      trainGroup.position.y = Math.sin(elapsed * 12) * 0.025;
      trainGroup.rotation.z = Math.sin(elapsed * 6) * 0.005;

      // Rotating wheels
      const wheelAngularSpeed = (TRAIN_SPEED / 0.55) * delta;
      rotatingWheels.forEach((w) => {
        w.rotation.z -= wheelAngularSpeed;
      });

      // 3D Smoke puff spawn & drift
      smokeSpawnTimer += delta;
      if (smokeSpawnTimer > 0.11) {
        smokeSpawnTimer = 0;
        const availablePuff = smokePuffs.find((p) => !p.mesh.visible);
        if (availablePuff) {
          availablePuff.mesh.visible = true;
          availablePuff.life = 0;
          availablePuff.mesh.position.set(8.2, 2.7, 0);
          availablePuff.mesh.scale.setScalar(0.4);
          availablePuff.mesh.material.opacity = 0.75;
        }
      }

      smokePuffs.forEach((p) => {
        if (!p.mesh.visible) return;
        p.life += delta;
        if (p.life > p.maxLife) {
          p.mesh.visible = false;
        } else {
          p.mesh.position.x += p.vx * delta;
          p.mesh.position.y += p.vy * delta;
          p.mesh.position.z += p.vz * delta;

          const progress = p.life / p.maxLife;
          p.mesh.scale.addScalar(p.growth * delta);
          p.mesh.material.opacity = 0.75 * (1 - progress);
        }
      });

      // Hover Raycasting: only calculate when pointer has actually moved
      if (mouseMoved) {
        mouseMoved = false;
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(interactiveTargets, true);

        if (intersects.length > 0) {
          let target = intersects[0].object;
          while (target && !target.userData?.id && target.parent) {
            target = target.parent;
          }
          if (target && target.userData?.id) {
            const activeId = target.userData.id;
            document.body.style.cursor = "pointer";
            setHoveredWindow(activeId);
            compartmentsRegistry.forEach((comp) => {
              if (comp.id === activeId) {
                comp.glassMat.emissiveIntensity = 0.95;
              } else {
                comp.glassMat.emissiveIntensity = 0.4;
              }
            });
          }
        } else {
          document.body.style.cursor = "default";
          setHoveredWindow(null);
          compartmentsRegistry.forEach((comp) => {
            comp.glassMat.emissiveIntensity = 0.4;
          });
        }
      }

      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(animate);

    // ========================================================
    // 7. BACKGROUND TAB SLEEP (0% CPU / GPU WHEN INACTIVE)
    // ========================================================
    let isPaused = false;
    const onVisibilityChange = () => {
      if (document.hidden) {
        isPaused = true;
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      } else {
        if (isPaused) {
          isPaused = false;
          lastTime = performance.now(); // reset delta so objects don't jump
          animationFrameId = requestAnimationFrame(animate);
        }
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);

    // Resize handler (Clamped to 1.5x DPI max for lightweight fill-rate)
    const handleResize = () => {
      if (!container || !renderer) return;
      const newW = container.clientWidth || 360;
      const newH = container.clientHeight || 420;
      const newAspect = newW / newH;
      camera.aspect = newAspect;
      camera.position.z = calcCameraZ(newAspect);
      camera.position.y = newAspect < 1.6 ? 2.3 : 2.7;
      camera.lookAt(-0.5, 0.75, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onMouseLeave);
      window.removeEventListener("resize", handleResize);
      if (renderer && renderer.domElement) {
        renderer.domElement.removeEventListener("click", onClick);
        renderer.domElement.removeEventListener("touchend", onTouchEnd);
      }
      document.body.style.cursor = "default";

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
    };
  }, [onSelectWindow]);

  const windowLabels = {
    about: "CAR 01: ABOUT ME (SUSMA SYANGDAN)",
    projects: "CAR 02: PROJECTS (FULL-STACK CARGO)",
    skills: "CAR 03: TECH STACK (DIAGNOSTICS)",
    blogs: "CAR 04: BLOGS (THE LOGBOOK)",
    contact: "CAR 05: CONTACT (TELEGRAPH WIRE)",
  };

  if (!webglAvailable) {
    return (
      <div className="w-full py-4 select-none">
        <div className="bg-[#FAF3DE] border-2 border-[#8F1D1D] rounded-2xl p-4 sm:p-6 shadow-md text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFE8D6] text-[#8F1D1D] font-mono text-xs font-bold border border-[#C69234]">
            <span>🚂 VINTAGE DISPATCH PLATFORM</span>
          </div>
          <p className="text-xs font-mono text-[#4A4641]">
            Tap any passenger coach below to board and inspect the dossier:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 pt-2">
            {COMPARTMENTS_CONFIG.map((car) => (
              <button
                key={car.id}
                onClick={() => onSelectWindow && onSelectWindow(car.id)}
                className="p-3.5 rounded-xl border-2 border-[#C69234] bg-[#FFFDF8] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] text-[#1C1917] transition-all cursor-pointer shadow-sm group active:scale-95"
              >
                <span className="block text-[10px] font-mono font-bold text-[#8F1D1D] group-hover:text-[#E0B55E]">
                  {car.number}
                </span>
                <span className="block font-serif-vintage text-base font-bold">
                  {car.title}
                </span>
                <span className="block text-[10px] font-mono text-[#78716C] group-hover:text-stone-300">
                  {car.subtitle}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[380px] sm:h-[480px] select-none">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {hoveredWindow && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none z-20">
          <span className="bg-[#8F1D1D] text-[#FAF6EE] px-5 py-2 rounded-full font-mono text-xs font-bold tracking-wider shadow-xl border-2 border-[#C69234] flex items-center gap-2">
            <span>{windowLabels[hoveredWindow] || hoveredWindow.toUpperCase()}</span>
            <span className="text-[#C69234]">➔ CLICK TO BOARD & OPEN NOTEBOOK</span>
          </span>
        </div>
      )}
    </div>
  );
}
