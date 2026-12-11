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
  gradient.addColorStop(0.28, 'rgba(253, 224, 71, 0.85)');
  gradient.addColorStop(0.62, 'rgba(249, 115, 22, 0.25)');
  gradient.addColorStop(1, 'rgba(249, 115, 22, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/** Lightweight procedural warm-amber studio softbox texture for PBR clearcoat reflections. */
function createStudioEnvTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#070608';
  ctx.fillRect(0, 0, 256, 128);

  const keySoftbox = ctx.createRadialGradient(185, 34, 4, 185, 34, 75);
  keySoftbox.addColorStop(0, '#fff7dc');
  keySoftbox.addColorStop(0.45, '#ffb800');
  keySoftbox.addColorStop(1, 'rgba(255, 184, 0, 0)');
  ctx.fillStyle = keySoftbox;
  ctx.fillRect(0, 0, 256, 128);

  const rimSoftbox = ctx.createRadialGradient(54, 94, 4, 54, 94, 68);
  rimSoftbox.addColorStop(0, '#ff8c00');
  rimSoftbox.addColorStop(0.5, '#c82800');
  rimSoftbox.addColorStop(1, 'rgba(200, 40, 0, 0)');
  ctx.fillStyle = rimSoftbox;
  ctx.fillRect(0, 0, 256, 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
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
  const [show3D, setShow3D] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px)').matches
      : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setShow3D(e.matches);
    setShow3D(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!show3D) return;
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
    renderer.toneMappingExposure = 1.15;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const scene = new THREE.Scene();

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 560;
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.05, 6.9);
    renderer.setSize(width, height, false);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    // Procedural PMREM studio environment for metallic clearcoat highlights
    const studioTexture = createStudioEnvTexture();
    let envRT: THREE.WebGLRenderTarget | null = null;
    if (studioTexture) {
      textures.push(studioTexture);
      const pmrem = new THREE.PMREMGenerator(renderer);
      envRT = pmrem.fromEquirectangular(studioTexture);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 0.85;
      pmrem.dispose();
    }

    const glowTexture = createGlowTexture();
    if (glowTexture) textures.push(glowTexture);

    // Three-point physical studio lighting (candela + directional fill)
    scene.add(new THREE.HemisphereLight(0xfff3c4, 0x1a0d08, 0.85));

    const keyLight = new THREE.PointLight(0xffedd5, 42, 18, 2);
    keyLight.position.set(2.8, 3.0, 4.2);
    scene.add(keyLight);

    const warmLight = new THREE.PointLight(0xff5500, 38, 16, 2);
    warmLight.position.set(-2.6, -2.4, 3.4);
    scene.add(warmLight);

    const rimLight = new THREE.DirectionalLight(0xffb800, 1.35);
    rimLight.position.set(-3.2, 2.6, -2.2);
    scene.add(rimLight);

    const sculpture = new THREE.Group();
    sculpture.rotation.set(0.08, -0.24, 0);
    scene.add(sculpture);

    const extrudeDepth = 0.34;
    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: extrudeDepth,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.038,
      bevelSegments: 4,
    };

    const pieces: Array<{
      pts: Array<[number, number]>;
      color: number;
      emissive: number;
      emissiveIntensity: number;
      metalness: number;
      roughness: number;
      clearcoat: number;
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
        emissiveIntensity: 0.18,
        metalness: 0.65,
        roughness: 0.18,
        clearcoat: 0.9,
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
        emissiveIntensity: 0.22,
        metalness: 0.45,
        roughness: 0.12,
        clearcoat: 1.0,
        zOffset: 0.08,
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
        emissiveIntensity: 0.2,
        metalness: 0.62,
        roughness: 0.16,
        clearcoat: 0.9,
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
        color: 0xff5500,
        emissive: 0xc82800,
        emissiveIntensity: 0.28,
        metalness: 0.7,
        roughness: 0.2,
        clearcoat: 0.85,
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
        color: 0xffb800,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.2,
        metalness: 0.58,
        roughness: 0.16,
        clearcoat: 0.9,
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

      const mat = new THREE.MeshPhysicalMaterial({
        color: p.color,
        emissive: p.emissive,
        emissiveIntensity: p.emissiveIntensity,
        metalness: p.metalness,
        roughness: p.roughness,
        clearcoat: p.clearcoat,
        clearcoatRoughness: 0.1,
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
      pieceMeshes.push({ mesh, baseZ: p.zOffset, phase: idx * 0.85 });
      geometries.push(geo, edgeGeo);
      materials.push(mat, edgeMat);
    });

    // Sleek angled luminous orbital rings + orbiting light nodes around the "E"
    const satGeo = new THREE.SphereGeometry(0.052, 16, 16);
    geometries.push(satGeo);

    const orbitConfigs = [
      {
        radius: 2.36,
        tube: 0.011,
        color: 0xffb800,
        opacity: 0.3,
        tilt: new THREE.Euler(Math.PI / 2.6, 0.38, 0.12),
        speed: 0.42,
        satColor: 0xfff3c4,
      },
      {
        radius: 2.64,
        tube: 0.008,
        color: 0xff5500,
        opacity: 0.22,
        tilt: new THREE.Euler(-Math.PI / 3.1, -0.45, 0.24),
        speed: -0.32,
        satColor: 0xffb800,
      },
    ];

    const orbitGroups = orbitConfigs.map((cfg) => {
      const group = new THREE.Group();
      group.rotation.copy(cfg.tilt);

      const torusGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 120);
      const torusMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      group.add(new THREE.Mesh(torusGeo, torusMat));

      const satMat = new THREE.MeshBasicMaterial({ color: cfg.satColor });
      const sat = new THREE.Mesh(satGeo, satMat);
      sat.position.set(cfg.radius, 0, 0);
      group.add(sat);

      geometries.push(torusGeo);
      materials.push(torusMat, satMat);
      sculpture.add(group);
      return { group, speed: cfg.speed };
    });

    // Subtle hexagonal wireframe frame behind the emblem
    const hexFrameGeo = new THREE.RingGeometry(2.26, 2.28, 6);
    const hexFrameMat = new THREE.MeshBasicMaterial({
      color: 0xff5500,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
    });
    const hexFrame = new THREE.Mesh(hexFrameGeo, hexFrameMat);
    hexFrame.position.z = -0.82;
    hexFrame.rotation.z = Math.PI / 6;
    sculpture.add(hexFrame);
    geometries.push(hexFrameGeo);
    materials.push(hexFrameMat);

    // Floating ember motes
    const particleCount = 72;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0xffb800),
      new THREE.Color(0xff5500),
      new THREE.Color(0xfff3c4),
    ];

    for (let i = 0; i < particleCount; i++) {
      const r = 1.95 + Math.random() * 2.4;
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
      opacity: 0.68,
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

    // THREE.Timer prevents delta spikes when switching browser tabs
    const timer = new THREE.Timer();
    timer.connect(document);

    const animate = () => {
      timer.update();
      const delta = Math.min(timer.getDelta(), 0.05);
      const elapsed = timer.getElapsed();
      const motionScale = prefersReducedMotion ? 0 : 1;

      // Damped spring-like pointer smoothing
      const damp = 1 - Math.exp(-5 * delta);
      currentPointer.x += (targetPointer.x - currentPointer.x) * damp;
      currentPointer.y += (targetPointer.y - currentPointer.y) * damp;

      // Smooth initial assembly curve (0 -> 1 over first 0.9s, ease-out cubic)
      const introProgress = prefersReducedMotion
        ? 1
        : Math.min(1, elapsed / 0.9);
      const easeOut = 1 - Math.pow(1 - introProgress, 3);

      // Living facet depth breathing + smooth intro settle
      pieceMeshes.forEach((item, idx) => {
        const introOffset = (1 - easeOut) * (0.45 + idx * 0.14);
        const breathe =
          Math.sin(elapsed * 1.4 + item.phase) * 0.048 * motionScale;
        item.mesh.position.z = item.baseZ + introOffset + breathe;
      });

      // Gyro orbital rings around the emblem
      for (const orb of orbitGroups) {
        orb.group.rotation.z += orb.speed * delta * motionScale;
      }

      // Gentle 3D sway + pointer parallax
      sculpture.rotation.y =
        -0.22 +
        Math.sin(elapsed * 0.55) * 0.16 * motionScale +
        currentPointer.x * 0.3;
      sculpture.rotation.x =
        0.06 +
        Math.cos(elapsed * 0.45) * 0.07 * motionScale -
        currentPointer.y * 0.22;
      sculpture.position.y = Math.sin(elapsed * 1.05) * 0.09 * motionScale;

      hexFrame.rotation.z = Math.PI / 6 + elapsed * 0.045 * motionScale;
      particles.rotation.y = elapsed * 0.035 * motionScale;

      // Moving key light tracks pointer slightly for living metallic reflections
      keyLight.position.x =
        2.6 +
        Math.cos(elapsed * 0.7) * 0.85 * motionScale +
        currentPointer.x * 1.2;
      keyLight.position.y =
        2.8 +
        Math.sin(elapsed * 0.6) * 0.55 * motionScale +
        currentPointer.y * 0.9;

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      animate();
    } else {
      renderer.setAnimationLoop(animate);
    }

    return () => {
      renderer.setAnimationLoop(null);
      timer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envRT?.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [show3D]);

  if (webglFailed || !show3D) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none hidden h-full w-full md:block"
      style={{
        maskImage:
          'radial-gradient(ellipse 84% 84% at 50% 50%, black 58%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 84% 84% at 50% 50%, black 58%, transparent 100%)',
      }}
    />
  );
}
