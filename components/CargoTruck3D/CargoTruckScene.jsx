"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { RotateCcw, FastForward } from "lucide-react";
import { buildVintageTruck } from "./truckBuilder";
import { buildCrateMesh, CRATE_CONFIGS } from "./crateBuilder";

export default function CargoTruckScene({ onSelectCargo }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  // Interaction State
  const [phase, setPhase] = useState("entering"); // "entering" | "unloading" | "departing" | "unloaded"

  // Mutable refs for Three.js animation loops
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const truckRef = useRef(null);
  const cratesRef = useRef([]);
  const animFrameRef = useRef(null);
  const phaseRef = useRef("entering");
  const phaseStartTimeRef = useRef(0);
  const mouseRef = useRef(new THREE.Vector2(-999, -999));
  const raycasterRef = useRef(new THREE.Raycaster());

  // Keep phaseRef synchronized
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  // Skip animation directly to unloaded stacked crates
  const handleSkip = useCallback(() => {
    setPhase("unloaded");
    phaseRef.current = "unloaded";

    // Position crates directly into 2-2-1 stack
    cratesRef.current.forEach((item) => {
      item.mesh.position.set(item.mesh.userData.dockX, item.mesh.userData.defaultY, item.mesh.userData.dockZ);
      item.mesh.scale.set(1, 1, 1);
      item.isUnloaded = true;
    });

    // Move truck far off-screen to the right
    if (truckRef.current) {
      truckRef.current.position.set(65, 0, -0.6);
    }
  }, []);

  // Replay delivery and stacking sequence from the far left of the browser
  const handleReplay = useCallback(() => {
    setPhase("entering");
    phaseRef.current = "entering";
    phaseStartTimeRef.current = performance.now();

    // Reset truck far off the leftmost edge of the screen
    if (truckRef.current) {
      truckRef.current.position.set(-55, 0, -0.6);
      if (truckRef.current.userData.tailgate) {
        truckRef.current.userData.tailgate.rotation.z = 0;
      }
    }

    // Reset crates to inside truck bed
    cratesRef.current.forEach((item, idx) => {
      item.isUnloaded = false;
      item.unloadStartTime = 0;
      item.mesh.scale.set(1, 1, 1);
      const bedOffsetX = -1.2 - idx * 0.85;
      item.mesh.position.set(-55 + bedOffsetX, 1.85, -0.6);
    });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    // 1. Scene, Camera, Renderer Setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const width = container.clientWidth;
    const height = container.clientHeight;
    const aspect = width / height;

    const camera = new THREE.PerspectiveCamera(40, aspect, 0.1, 140);
    cameraRef.current = camera;

    // Responsive Camera Setup (Framing of cream road & 2-2-1 stack closer to top)
    const updateCamera = (asp) => {
      if (asp < 1.0) {
        // Mobile portrait: pull back slightly along Z
        const dist = 11.6 * (1.05 / Math.max(asp, 0.45));
        camera.position.set(0, 2.35, dist);
        camera.lookAt(0, 1.3, 0.5);
      } else {
        // Desktop / Laptop: cinematic eye-level framing, lifted slightly higher
        camera.position.set(0, 2.2, 10.8);
        camera.lookAt(0, 1.25, 0.5);
      }
    };
    updateCamera(aspect);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true, // Transparent canvas blending into portfolio desk-grid
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    rendererRef.current = renderer;

    // 2. Warm Sunlit Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xFFFBF2, 1.6);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xFFF3DD, 2.2);
    sunLight.position.set(10, 18, 14);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0xBAE6FD, 0.55);
    fillLight.position.set(-10, 10, -6);
    scene.add(fillLight);

    // 3. Full-Width Vintage Cream Road (Stretches across entire screen width)
    const roadMat = new THREE.MeshStandardMaterial({
      color: 0xEADBC0, // Warm vintage cream road
      roughness: 0.85,
      metalness: 0.05,
    });
    const roadGeom = new THREE.BoxGeometry(320, 0.15, 6.2);
    const road = new THREE.Mesh(roadGeom, roadMat);
    road.position.set(0, 0.075, 0.0);
    road.receiveShadow = true;
    scene.add(road);

    // Subtle vintage road curbs along edges
    const curbMat = new THREE.MeshStandardMaterial({
      color: 0xD0BE9C,
      roughness: 0.9,
    });
    const northCurb = new THREE.Mesh(new THREE.BoxGeometry(320, 0.22, 0.25), curbMat);
    northCurb.position.set(0, 0.11, -3.1);
    const southCurb = new THREE.Mesh(new THREE.BoxGeometry(320, 0.22, 0.25), curbMat);
    southCurb.position.set(0, 0.11, 3.1);
    scene.add(northCurb, southCurb);

    // 4. Build Procedural Vintage Freight Truck (Starts far left off-screen)
    const truck = buildVintageTruck();
    truck.position.set(-55, 0, -0.6);
    scene.add(truck);
    truckRef.current = truck;

    // 5. Build 5 Procedural 3D Cargo Crates (2-2-1 Formation)
    const crates = [];
    const allMaterials = [];
    const allTextures = [];

    const isMobile = aspect < 1.0;
    const spacingFactor = isMobile ? 0.92 : 1.0;

    CRATE_CONFIGS.forEach((cfg) => {
      const { mesh, textures, materials } = buildCrateMesh(cfg);
      allMaterials.push(...materials);
      allTextures.push(...textures);

      mesh.userData.dockX = cfg.dockX * spacingFactor;
      mesh.userData.dockY = cfg.dockY;
      mesh.userData.dockZ = 0.5; // Sit along the cream road
      mesh.userData.defaultY = cfg.dockY;

      // Start inside truck bed far to the left
      mesh.position.set(-55, 1.85, -0.6);

      scene.add(mesh);
      crates.push({
        mesh,
        id: cfg.id,
        stackLevel: cfg.stackLevel,
        isUnloaded: false,
        unloadStartTime: 0,
      });
    });
    cratesRef.current = crates;

    // 6. Animation Director Loop
    let startClock = false;
    let prevTime = performance.now();
    let prevTruckX = truck.position.x;

    const animate = (time) => {
      animFrameRef.current = requestAnimationFrame(animate);

      // Graceful first-frame clock synchronization (prevents first-load jump)
      if (!startClock) {
        startClock = true;
        phaseStartTimeRef.current = time + 250;
        prevTime = time;
      }

      const delta = Math.min((time - prevTime) / 1000, 0.05);
      prevTime = time;

      const currentPhase = phaseRef.current;
      const phaseElapsed = (time - phaseStartTimeRef.current) / 1000;

      // ----------------------------------------------------
      // PHASE: ENTERING (Truck drives in from the leftmost edge of browser)
      // ----------------------------------------------------
      if (currentPhase === "entering") {
        const enterDuration = 2.4;
        const rawProgress = Math.max(0, phaseElapsed / enterDuration);
        const progress = Math.min(1.0, rawProgress);
        const ease = 1 - Math.pow(1 - progress, 3);
        const targetX = -55 + ease * 55; // -55 to 0

        truck.position.x = targetX;
        truck.position.y = Math.sin(time * 0.015) * 0.03;

        // Carry crates inside truck bed
        crates.forEach((item, idx) => {
          if (!item.isUnloaded) {
            const bedOffsetX = -1.2 - idx * 0.85;
            item.mesh.position.set(truck.position.x + bedOffsetX, 1.85 + truck.position.y, -0.6);
          }
        });

        if (progress >= 1.0) {
          setPhase("unloading");
          phaseRef.current = "unloading";
          phaseStartTimeRef.current = time;
        }
      }

      // ----------------------------------------------------
      // PHASE: UNLOADING (Tailgate drops, crates stack 2, 2, 1)
      // ----------------------------------------------------
      else if (currentPhase === "unloading") {
        truck.position.x = 0;
        truck.position.y = 0;

        // Lower Tailgate Ramp (0 to 0.4s)
        const tailgate = truck.userData.tailgate;
        if (tailgate) {
          const rampProgress = Math.min(1.0, phaseElapsed / 0.4);
          tailgate.rotation.z = rampProgress * (Math.PI / 2);
        }

        // Unload Sequence:
        // Level 0 (ground crates: About Me, Tech Skills, Contact) unload first (0.35s to 1.3s)
        // Level 1 (top crates: Projects, Blogs) unload next and stack on top (1.35s to 2.3s)
        crates.forEach((item, idx) => {
          const delay = item.stackLevel === 0 ? 0.35 + idx * 0.3 : 1.3 + (idx % 2) * 0.35;

          if (phaseElapsed >= delay) {
            if (!item.isUnloaded) {
              item.isUnloaded = true;
              item.unloadStartTime = time;
            }

            const crateElapsed = (time - item.unloadStartTime) / 1000;
            const slideDur = 0.55;

            if (crateElapsed < slideDur) {
              const p = crateElapsed / slideDur;
              const startX = -2.8;
              const startY = 1.85;
              const startZ = -0.6;

              const targetX = item.mesh.userData.dockX;
              const targetY = item.mesh.userData.dockY;
              const targetZ = item.mesh.userData.dockZ;

              // Arc trajectory
              const arcY = Math.sin(p * Math.PI) * 0.4;
              item.mesh.position.x = THREE.MathUtils.lerp(startX, targetX, p);
              item.mesh.position.y = THREE.MathUtils.lerp(startY, targetY, p) + arcY;
              item.mesh.position.z = THREE.MathUtils.lerp(startZ, targetZ, p);
            } else {
              // Dampened spring bounce upon landing
              const bounceTime = crateElapsed - slideDur;
              const damp = Math.exp(-bounceTime * 8);
              const bounceOffset = Math.sin(bounceTime * 24) * 0.18 * damp;

              item.mesh.position.set(
                item.mesh.userData.dockX,
                item.mesh.userData.defaultY + Math.max(0, bounceOffset),
                item.mesh.userData.dockZ
              );
            }
          }
        });

        const totalUnloadTime = 2.4;
        if (phaseElapsed >= totalUnloadTime) {
          setPhase("departing");
          phaseRef.current = "departing";
          phaseStartTimeRef.current = time;
        }
      }

      // ----------------------------------------------------
      // PHASE: DEPARTING (Tailgate shuts, truck accelerates off past right screen edge)
      // ----------------------------------------------------
      else if (currentPhase === "departing") {
        // Shut tailgate
        const tailgate = truck.userData.tailgate;
        if (tailgate && phaseElapsed < 0.35) {
          const shutProgress = 1 - (phaseElapsed / 0.35);
          tailgate.rotation.z = shutProgress * (Math.PI / 2);
        } else if (tailgate) {
          tailgate.rotation.z = 0;
        }

        // Accelerate away to right
        if (phaseElapsed >= 0.3) {
          const departElapsed = phaseElapsed - 0.3;
          const departDur = 1.6;
          const p = Math.min(1.0, departElapsed / departDur);
          const easeIn = Math.pow(p, 2.2);
          truck.position.x = easeIn * 60; // Past right edge
          truck.position.y = Math.sin(time * 0.02) * 0.035;

          if (p >= 1.0) {
            setPhase("unloaded");
            phaseRef.current = "unloaded";
          }
        }
      }

      // ----------------------------------------------------
      // PHASE: UNLOADED (Crates resting on road, fully interactive)
      // ----------------------------------------------------
      else if (currentPhase === "unloaded") {
        truck.position.x = 65; // Off-screen right
      }

      // ----------------------------------------------------
      // SPIN WHEELS BASED ON TRUCK DELTA MOVEMENT
      // ----------------------------------------------------
      const dx = truck.position.x - prevTruckX;
      prevTruckX = truck.position.x;
      if (Math.abs(dx) > 0.0001 && truck.userData.wheels) {
        const wheelCircumference = 0.68 * Math.PI * 2;
        const angleDelta = (dx / wheelCircumference) * Math.PI * 2;
        truck.userData.wheels.forEach((w) => {
          w.rotation.z -= angleDelta;
        });
      }

      // ----------------------------------------------------
      // RAYCASTING & CRATE HOVER HIGHLIGHTS (Subtle 3D lift, no popup badge)
      // ----------------------------------------------------
      if (currentPhase === "unloaded" || currentPhase === "unloading") {
        raycasterRef.current.setFromCamera(mouseRef.current, camera);
        const crateMeshes = crates.map((c) => c.mesh);
        const intersects = raycasterRef.current.intersectObjects(crateMeshes, false);

        if (intersects.length > 0) {
          const hitMesh = intersects[0].object;
          const hitId = hitMesh.userData.id;
          if (container) container.style.cursor = "pointer";

          // Smoothly lift hovered crate slightly forward and up
          crates.forEach((item) => {
            if (item.mesh.userData.id === hitId) {
              item.mesh.position.y = THREE.MathUtils.lerp(
                item.mesh.position.y,
                item.mesh.userData.defaultY + 0.25,
                0.2
              );
              item.mesh.scale.set(1.03, 1.03, 1.03);
            } else if (item.isUnloaded) {
              item.mesh.position.y = THREE.MathUtils.lerp(
                item.mesh.position.y,
                item.mesh.userData.defaultY,
                0.15
              );
              item.mesh.scale.set(1.0, 1.0, 1.0);
            }
          });
        } else {
          if (container) container.style.cursor = "default";

          crates.forEach((item) => {
            if (item.isUnloaded) {
              item.mesh.position.y = THREE.MathUtils.lerp(
                item.mesh.position.y,
                item.mesh.userData.defaultY,
                0.15
              );
              item.mesh.scale.set(1.0, 1.0, 1.0);
            }
          });
        }
      }

      renderer.render(scene, camera);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    // 7. Mouse & Touch Event Handlers
    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouseRef.current.set(x, y);
    };

    const handlePointerLeave = () => {
      mouseRef.current.set(-999, -999);
    };

    const handleClick = () => {
      raycasterRef.current.setFromCamera(mouseRef.current, camera);
      const crateMeshes = cratesRef.current.map((c) => c.mesh);
      const intersects = raycasterRef.current.intersectObjects(crateMeshes, false);

      if (intersects.length > 0) {
        const hitMesh = intersects[0].object;
        const cargoId = hitMesh.userData.id;
        if (onSelectCargo) {
          onSelectCargo(cargoId);
        }
      }
    };

    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);
    canvas.addEventListener("click", handleClick);

    // 8. Resize Handler
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      const newAspect = newW / newH;

      camera.aspect = newAspect;
      updateCamera(newAspect);
      camera.updateProjectionMatrix();

      const isMob = newAspect < 1.0;
      const factor = isMob ? 0.92 : 1.0;
      cratesRef.current.forEach((item, idx) => {
        const cfg = CRATE_CONFIGS[idx];
        item.mesh.userData.dockX = cfg.dockX * factor;
        if (phaseRef.current === "unloaded") {
          item.mesh.position.x = item.mesh.userData.dockX;
        }
      });

      renderer.setSize(newW, newH);
    };

    window.addEventListener("resize", handleResize);

    // 9. Cleanup on Unmount
    return () => {
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      canvas.removeEventListener("click", handleClick);

      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }

      allTextures.forEach((tex) => tex.dispose());
      allMaterials.forEach((mat) => mat.dispose());
      renderer.dispose();
    };
  }, [onSelectCargo]);

  return (
    <div className="w-full flex flex-col items-center select-none pt-0 pb-1">
      {/* Replay & Skip Button (Clean, top-right aligned) */}
      <div className="w-full max-w-5xl mx-auto flex items-center justify-end px-4 z-10">
        {phase !== "unloaded" ? (
          <button
            onClick={handleSkip}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FAF3DE] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] text-[#1C1917] font-bold border border-[#C69234] shadow-2xs transition-all cursor-pointer active:scale-95 text-[11px]"
            title="Skip delivery animation"
          >
            <FastForward size={12} />
            <span>Skip Delivery</span>
          </button>
        ) : (
          <button
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FAF3DE] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] text-[#1C1917] font-bold border border-[#C69234] shadow-2xs transition-all cursor-pointer active:scale-95 text-[11px]"
            title="Watch delivery and stacking again"
          >
            <RotateCcw size={12} />
            <span>Replay Delivery</span>
          </button>
        )}
      </div>

      {/* 3D Canvas Container: Full Viewport Width */}
      <div
        ref={containerRef}
        className="relative w-full h-[320px] sm:h-[370px] md:h-[400px] -mt-2 sm:-mt-3 overflow-hidden flex items-center justify-center bg-transparent"
      >
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>
    </div>
  );
}
