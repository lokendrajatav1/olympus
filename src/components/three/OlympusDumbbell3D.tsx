"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export type WeightPreset = "15KG" | "30KG" | "50KG";
export type EquipmentModel = "dumbbell" | "kettlebell" | "plate";

interface OlympusDumbbell3DProps {
  preset?: WeightPreset;
  equipment?: EquipmentModel;
  className?: string;
}

const PRESET_CONFIG: Record<
  WeightPreset,
  { radius: number; width: number; glowIntensity: number; scale: number }
> = {
  "15KG": { radius: 0.72, width: 0.56, glowIntensity: 2.2, scale: 0.88 },
  "30KG": { radius: 0.88, width: 0.72, glowIntensity: 3.1, scale: 1.0 },
  "50KG": { radius: 1.04, width: 0.92, glowIntensity: 4.5, scale: 1.12 },
};

export function OlympusDumbbell3D({
  preset = "30KG",
  equipment = "dumbbell",
  className = "",
}: OlympusDumbbell3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const presetRef = useRef<WeightPreset>(preset);
  const equipmentRef = useRef<EquipmentModel>(equipment);

  useEffect(() => {
    presetRef.current = preset;
  }, [preset]);

  useEffect(() => {
    equipmentRef.current = equipment;
  }, [equipment]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      container.innerHTML =
        '<div class="flex h-full w-full items-center justify-center text-sm text-zinc-400">Interactive 3D view unavailable on this device.</div>';
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(0, 0.85, 6.2);
    camera.lookAt(0, 0, 0);

    // Studio Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.5);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const crimsonRimLight = new THREE.PointLight(0xdc2626, 3.2, 16);
    crimsonRimLight.position.set(-3.2, 1.4, -2.2);
    scene.add(crimsonRimLight);

    const crimsonUnderLight = new THREE.PointLight(0x991b1b, 2.4, 14);
    crimsonUnderLight.position.set(2.5, -2.4, 1.6);
    scene.add(crimsonUnderLight);

    const rimFill = new THREE.DirectionalLight(0xd4d4d8, 1.15);
    rimFill.position.set(-4, 3, 3);
    scene.add(rimFill);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      metalness: 0.92,
      roughness: 0.22,
    });
    const knurlMat = new THREE.MeshStandardMaterial({
      color: 0x71717a,
      metalness: 0.85,
      roughness: 0.45,
    });
    const rubberHeadMat = new THREE.MeshStandardMaterial({
      color: 0x141418,
      metalness: 0.25,
      roughness: 0.6,
    });
    const castIronMat = new THREE.MeshStandardMaterial({
      color: 0x18181c,
      metalness: 0.52,
      roughness: 0.58,
    });
    const crimsonAnodizedMat = new THREE.MeshStandardMaterial({
      color: 0xb91c1c,
      metalness: 0.82,
      roughness: 0.22,
      emissive: 0x450a0a,
      emissiveIntensity: 0.5,
    });
    materials.push(
      chromeMat,
      knurlMat,
      rubberHeadMat,
      castIronMat,
      crimsonAnodizedMat
    );

    // 1. DUMBBELL GROUP
    const dumbbellGroup = new THREE.Group();
    rootGroup.add(dumbbellGroup);

    const shaftGeo = new THREE.CylinderGeometry(0.16, 0.16, 3.6, 32);
    shaftGeo.rotateZ(Math.PI / 2);
    geometries.push(shaftGeo);
    dumbbellGroup.add(new THREE.Mesh(shaftGeo, chromeMat));

    const gripGeo = new THREE.CylinderGeometry(0.185, 0.185, 1.35, 32);
    gripGeo.rotateZ(Math.PI / 2);
    geometries.push(gripGeo);
    dumbbellGroup.add(new THREE.Mesh(gripGeo, knurlMat));

    for (const offset of [-0.45, 0, 0.45]) {
      const bandGeo = new THREE.TorusGeometry(0.188, 0.012, 12, 32);
      bandGeo.rotateY(Math.PI / 2);
      geometries.push(bandGeo);
      const bandMesh = new THREE.Mesh(bandGeo, crimsonAnodizedMat);
      bandMesh.position.x = offset;
      dumbbellGroup.add(bandMesh);
    }

    const headPivotLeft = new THREE.Group();
    const headPivotRight = new THREE.Group();
    headPivotLeft.position.x = -1.35;
    headPivotRight.position.x = 1.35;
    dumbbellGroup.add(headPivotLeft, headPivotRight);

    const buildHexWeightEnd = (targetGroup: THREE.Group, sign: number) => {
      const collarGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.12, 32);
      collarGeo.rotateZ(Math.PI / 2);
      geometries.push(collarGeo);
      const collar = new THREE.Mesh(collarGeo, crimsonAnodizedMat);
      collar.position.x = -sign * 0.42;
      targetGroup.add(collar);

      const hexMainGeo = new THREE.CylinderGeometry(0.88, 0.88, 0.68, 6);
      hexMainGeo.rotateZ(Math.PI / 2);
      geometries.push(hexMainGeo);
      targetGroup.add(new THREE.Mesh(hexMainGeo, rubberHeadMat));

      const capGeo = new THREE.CylinderGeometry(0.68, 0.88, 0.14, 6);
      capGeo.rotateZ(Math.PI / 2);
      if (sign < 0) capGeo.rotateY(Math.PI);
      geometries.push(capGeo);
      const cap = new THREE.Mesh(capGeo, rubberHeadMat);
      cap.position.x = sign * 0.41;
      targetGroup.add(cap);

      const discGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.04, 24);
      discGeo.rotateZ(Math.PI / 2);
      geometries.push(discGeo);
      const disc = new THREE.Mesh(discGeo, crimsonAnodizedMat);
      disc.position.x = sign * 0.48;
      targetGroup.add(disc);
    };

    buildHexWeightEnd(headPivotLeft, -1);
    buildHexWeightEnd(headPivotRight, 1);

    // 2. KETTLEBELL GROUP
    const kettlebellGroup = new THREE.Group();
    rootGroup.add(kettlebellGroup);

    const kbSphereGeo = new THREE.SphereGeometry(0.95, 48, 36);
    geometries.push(kbSphereGeo);
    const kbSphere = new THREE.Mesh(kbSphereGeo, castIronMat);
    kbSphere.position.y = -0.35;
    kbSphere.scale.set(1, 0.94, 1);
    kettlebellGroup.add(kbSphere);

    // Flat base cut visual pad
    const kbBaseGeo = new THREE.CylinderGeometry(0.62, 0.62, 0.12, 32);
    geometries.push(kbBaseGeo);
    const kbBase = new THREE.Mesh(kbBaseGeo, rubberHeadMat);
    kbBase.position.y = -1.19;
    kettlebellGroup.add(kbBase);

    // Kettlebell Horn Handle
    const kbHandleGeo = new THREE.TorusGeometry(0.72, 0.145, 24, 64, Math.PI * 1.15);
    geometries.push(kbHandleGeo);
    const kbHandle = new THREE.Mesh(kbHandleGeo, castIronMat);
    kbHandle.position.y = 0.56;
    kbHandle.rotation.z = -Math.PI * 0.075;
    kettlebellGroup.add(kbHandle);

    // Crimson metallic collar bands on handle horns
    for (const side of [-1, 1]) {
      const hornRingGeo = new THREE.TorusGeometry(0.165, 0.032, 16, 32);
      geometries.push(hornRingGeo);
      const hornRing = new THREE.Mesh(hornRingGeo, crimsonAnodizedMat);
      hornRing.position.set(side * 0.68, 0.44, 0);
      hornRing.rotation.x = Math.PI / 2;
      hornRing.rotation.y = side * 0.25;
      kettlebellGroup.add(hornRing);
    }

    // Front emblem badge on kettlebell
    const kbBadgeGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.05, 32);
    kbBadgeGeo.rotateX(Math.PI / 2);
    geometries.push(kbBadgeGeo);
    const kbBadge = new THREE.Mesh(kbBadgeGeo, crimsonAnodizedMat);
    kbBadge.position.set(0, -0.34, 0.92);
    kettlebellGroup.add(kbBadge);

    // 3. CALIBRATED OLYMPIC PLATE STACK GROUP
    const plateGroup = new THREE.Group();
    rootGroup.add(plateGroup);

    const buildCalibratedDisc = (
      zOffset: number,
      radius: number,
      thickness: number,
      useCrimson: boolean
    ) => {
      const sub = new THREE.Group();
      sub.position.z = zOffset;

      const bodyGeo = new THREE.CylinderGeometry(radius, radius, thickness, 56);
      bodyGeo.rotateX(Math.PI / 2);
      geometries.push(bodyGeo);
      sub.add(
        new THREE.Mesh(bodyGeo, useCrimson ? crimsonAnodizedMat : castIronMat)
      );

      const lipGeo = new THREE.TorusGeometry(radius - 0.02, 0.045, 16, 56);
      geometries.push(lipGeo);
      sub.add(new THREE.Mesh(lipGeo, rubberHeadMat));

      const centerRingGeo = new THREE.TorusGeometry(0.32, 0.03, 12, 36);
      geometries.push(centerRingGeo);
      const cRing = new THREE.Mesh(centerRingGeo, chromeMat);
      cRing.position.z = thickness / 2 + 0.01;
      sub.add(cRing);

      plateGroup.add(sub);
    };

    buildCalibratedDisc(-0.22, 1.48, 0.24, true);
    buildCalibratedDisc(0.08, 1.25, 0.2, false);
    buildCalibratedDisc(0.34, 0.98, 0.16, true);

    const steelSleeveGeo = new THREE.CylinderGeometry(0.24, 0.24, 1.05, 32);
    steelSleeveGeo.rotateX(Math.PI / 2);
    geometries.push(steelSleeveGeo);
    plateGroup.add(new THREE.Mesh(steelSleeveGeo, chromeMat));

    // Interactive Pointer Drag Rotation
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.52;
    let targetRotX = 0.22;
    let currentRotY = -0.52;
    let currentRotX = 0.22;

    const canvas = renderer.domElement;
    canvas.style.touchAction = "pan-y";
    canvas.style.cursor = "grab";

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      canvas.style.cursor = "grabbing";
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY += dx * 0.009;
      targetRotX = Math.max(-0.85, Math.min(0.85, targetRotX + dy * 0.007));
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      canvas.style.cursor = "grab";
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextW = entry.contentRect.width;
      const nextH = entry.contentRect.height;
      if (nextW > 0 && nextH > 0) {
        camera.aspect = nextW / nextH;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();
    let currentScale = 1;

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      if (!isDragging) {
        targetRotY += dt * 0.35;
      }

      currentRotX += (targetRotX - currentRotX) * 0.08;
      currentRotY += (targetRotY - currentRotY) * 0.08;

      const activeEquip = equipmentRef.current;
      dumbbellGroup.visible = activeEquip === "dumbbell";
      kettlebellGroup.visible = activeEquip === "kettlebell";
      plateGroup.visible = activeEquip === "plate";

      const cfg = PRESET_CONFIG[presetRef.current];
      currentScale += (cfg.scale - currentScale) * 0.08;
      crimsonRimLight.intensity +=
        (cfg.glowIntensity - crimsonRimLight.intensity) * 0.08;

      headPivotLeft.scale.set(
        cfg.width / 0.72,
        cfg.radius / 0.88,
        cfg.radius / 0.88
      );
      headPivotRight.scale.set(
        cfg.width / 0.72,
        cfg.radius / 0.88,
        cfg.radius / 0.88
      );

      rootGroup.scale.setScalar(currentScale);
      rootGroup.rotation.x = currentRotX;
      rootGroup.rotation.y = currentRotY;
      rootGroup.position.y = Math.sin(elapsed * 1.4) * 0.08;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D Gym Equipment Lab"
      className={`relative w-full h-full select-none ${className}`}
    />
  );
}
