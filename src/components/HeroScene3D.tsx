import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createGlowTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.28, 'rgba(253, 224, 71, 0.8)');
  gradient.addColorStop(0.62, 'rgba(249, 115, 22, 0.25)');
  gradient.addColorStop(1, 'rgba(249, 115, 22, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/** Converts normalized [0..100] SVG-style coordinates (y-down) into centered Three.js 2D points. */
function makeShape(points: Array<[number, number]>): THREE.Shape {
  const shape = new THREE.Shape();
  const toWorld = ([x, y]: [number, number]): [number, number] => [
    (x - 50) * 0.036,
    (50 - y) * 0.036,
  ];
  const [sx, sy] = toWorld(points[0]);
  shape.moveTo(sx, sy);
  for (let i = 1; i < points.length; i++) {
    const [px, py] = toWorld(points[i]);
    shape.lineTo(px, py);
  }
  shape.closePath();
  return shape;
}

export function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const scene = new THREE.Scene();

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 560;
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.05, 6.8);
    renderer.setSize(width, height, false);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const glowTexture = createGlowTexture();
    if (glowTexture) textures.push(glowTexture);

    // Studio lighting tailored to warm amber/orange specular facets
    scene.add(new THREE.AmbientLight(0x2a1a12, 1.5));

    const keyLight = new THREE.PointLight(0xffedd5, 28, 18, 1.5);
    keyLight.position.set(2.8, 3.0, 4.2);
    scene.add(keyLight);

    const warmLight = new THREE.PointLight(0xf97316, 24, 16, 1.5);
    warmLight.position.set(-2.6, -2.4, 3.4);
    scene.add(warmLight);

    const rimLight = new THREE.DirectionalLight(0xfbbf24, 1.25);
    rimLight.position.set(-3, 2.5, -2);
    scene.add(rimLight);

    const sculpture = new THREE.Group();
    sculpture.rotation.set(0.08, -0.26, 0);
    scene.add(sculpture);

    // Custom 3D extruded EditoLabs isometric "E" emblem pieces
    const extrudeDepth = 0.34;
    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: extrudeDepth,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.035,
      bevelSegments: 3,
    };

    const pieces: Array<{
      pts: Array<[number, number]>;
      color: number;
      emissive: number;
      emissiveIntensity: number;
      metalness: number;
      roughness: number;
      zOffset: number;
      edgeColor: number;
    }> = [
      // Top-left golden arm
      {
        pts: [
          [11, 33],
          [14, 28],
          [51, 7.5],
          [56, 8.5],
          [55, 25],
          [11, 50.5],
        ],
        color: 0xfde68a,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.22,
        metalness: 0.55,
        roughness: 0.22,
        zOffset: 0.02,
        edgeColor: 0xfef3c7,
      },
      // Top-right bright white-gold folded wing
      {
        pts: [
          [34, 17],
          [51, 7.5],
          [56, 8.5],
          [87, 25.5],
          [72, 34],
          [44.5, 18.5],
          [34, 24.5],
        ],
        color: 0xfffbeb,
        emissive: 0xfde68a,
        emissiveIntensity: 0.26,
        metalness: 0.4,
        roughness: 0.16,
        zOffset: 0.07,
        edgeColor: 0xffffff,
      },
      // Middle bar
      {
        pts: [
          [36, 48.8],
          [60.8, 34.5],
          [76.5, 43.4],
          [36, 66.2],
        ],
        color: 0xfcd34d,
        emissive: 0xf97316,
        emissiveIntensity: 0.24,
        metalness: 0.55,
        roughness: 0.2,
        zOffset: 0.04,
        edgeColor: 0xfef3c7,
      },
      // Bottom-left fiery orange L-hook
      {
        pts: [
          [32.5, 47.6],
          [32.5, 65.5],
          [64.8, 84.2],
          [54, 90.4],
          [47, 90.4],
          [14, 71.5],
          [10.8, 66],
          [10.8, 60.2],
        ],
        color: 0xf97316,
        emissive: 0xea580c,
        emissiveIntensity: 0.32,
        metalness: 0.62,
        roughness: 0.24,
        zOffset: 0,
        edgeColor: 0xfdba74,
      },
      // Bottom-right amber-gold wing
      {
        pts: [
          [53, 75],
          [76.8, 61.3],
          [92.5, 70.3],
          [68.5, 84],
        ],
        color: 0xfbbf24,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.22,
        metalness: 0.5,
        roughness: 0.2,
        zOffset: 0.05,
        edgeColor: 0xfef08a,
      },
    ];

    const emblemGroup = new THREE.Group();
    sculpture.add(emblemGroup);

    const pieceMeshes: Array<{ mesh: THREE.Mesh; baseZ: number; phase: number }> =
      [];

    pieces.forEach((p, idx) => {
      const shape = makeShape(p.pts);
      const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geo.translate(0, 0, -extrudeDepth / 2);

      const mat = new THREE.MeshStandardMaterial({
        color: p.color,
        emissive: p.emissive,
        emissiveIntensity: p.emissiveIntensity,
        metalness: p.metalness,
        roughness: p.roughness,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.z = p.zOffset;

      const edgeGeo = new THREE.EdgesGeometry(geo, 22);
      const edgeMat = new THREE.LineBasicMaterial({
        color: p.edgeColor,
        transparent: true,
        opacity: 0.45,
      });
      mesh.add(new THREE.LineSegments(edgeGeo, edgeMat));

      emblemGroup.add(mesh);
      pieceMeshes.push({ mesh, baseZ: p.zOffset, phase: idx * 0.9 });
      geometries.push(geo, edgeGeo);
      materials.push(mat, edgeMat);
    });

    // Subtle dark architectural frame behind the emblem (clean geometric hex outline)
    const hexFrameGeo = new THREE.RingGeometry(2.38, 2.4, 6);
    const hexFrameMat = new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
    });
    const hexFrame = new THREE.Mesh(hexFrameGeo, hexFrameMat);
    hexFrame.position.z = -0.75;
    hexFrame.rotation.z = Math.PI / 6;
    sculpture.add(hexFrame);
    geometries.push(hexFrameGeo);
    materials.push(hexFrameMat);

    // Subtle floating ember motes in depth
    const particleCount = 72;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0xfbbf24),
      new THREE.Color(0xf97316),
      new THREE.Color(0xfef3c7),
    ];

    for (let i = 0; i < particleCount; i++) {
      const r = 1.9 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.82;
      positions[i * 3 + 2] = r * Math.cos(phi) - 0.5;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    );
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.095,
      map: glowTexture ?? undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);
    geometries.push(particlesGeo);
    materials.push(particlesMat);

    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      const nextW = container.clientWidth || 600;
      const nextH = container.clientHeight || 560;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH, false);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const motionScale = prefersReducedMotion ? 0 : 1;

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;

      // Subtle living depth breathing across the 5 facets of the EditoLabs "E"
      for (const item of pieceMeshes) {
        item.mesh.position.z =
          item.baseZ + Math.sin(elapsed * 1.4 + item.phase) * 0.045 * motionScale;
      }

      // Gentle 3D sway + pointer parallax (keeps the "E" always readable)
      sculpture.rotation.y =
        -0.24 +
        Math.sin(elapsed * 0.55) * 0.16 * motionScale +
        currentPointer.x * 0.28;
      sculpture.rotation.x =
        0.06 +
        Math.cos(elapsed * 0.45) * 0.07 * motionScale -
        currentPointer.y * 0.2;
      sculpture.position.y = Math.sin(elapsed * 1.05) * 0.1 * motionScale;

      hexFrame.rotation.z = Math.PI / 6 + elapsed * 0.04 * motionScale;
      particles.rotation.y = elapsed * 0.035 * motionScale;

      keyLight.position.x = 2.6 + Math.cos(elapsed * 0.7) * 0.9 * motionScale;
      keyLight.position.y = 2.8 + Math.sin(elapsed * 0.6) * 0.6 * motionScale;

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [isDesktop]);

  if (webglFailed || !isDesktop) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:left-auto lg:z-0 lg:w-[54%]"
      style={{
        maskImage:
          'radial-gradient(ellipse 78% 80% at 54% 50%, black 52%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 78% 80% at 54% 50%, black 52%, transparent 100%)',
      }}
    />
  );
}
