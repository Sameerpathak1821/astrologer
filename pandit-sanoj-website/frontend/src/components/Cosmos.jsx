import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Fixed full-screen 3D background: sun, six planets on orbit paths, starfield.
export default function Cosmos() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      canvas.style.display = 'none';
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
    camera.position.set(0, 4.2, 16);

    scene.add(new THREE.AmbientLight(0x333344, 0.9));
    scene.add(new THREE.PointLight(0xffe0a3, 2.2, 90));

    const solar = new THREE.Group();
    solar.add(
      new THREE.Mesh(new THREE.SphereGeometry(1.7, 40, 40), new THREE.MeshBasicMaterial({ color: 0xf0cd7e })),
      new THREE.Mesh(new THREE.SphereGeometry(2.1, 40, 40), new THREE.MeshBasicMaterial({ color: 0xd9ab4a, transparent: true, opacity: 0.18 })),
      new THREE.Mesh(new THREE.SphereGeometry(2.7, 40, 40), new THREE.MeshBasicMaterial({ color: 0xe2572b, transparent: true, opacity: 0.07 }))
    );
    scene.add(solar);

    // [radius, orbit, speed, color, hasRing]
    const specs = [
      [0.28, 3.6, 0.62, 0x9aa4c8, false],
      [0.42, 5.0, 0.46, 0xe8c39a, false],
      [0.46, 6.6, 0.34, 0x6f8fd9, false],
      [0.34, 8.1, 0.28, 0xd96a4a, false],
      [0.85, 10.4, 0.18, 0xd9b07c, false],
      [0.72, 12.8, 0.13, 0xe0cba0, true]
    ];
    const planets = [];
    const disposables = [];

    specs.forEach(([radius, orbit, speed, color, hasRing]) => {
      const group = new THREE.Group();
      const geo = new THREE.SphereGeometry(radius, 28, 28);
      const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.65, metalness: 0.1 });
      group.add(new THREE.Mesh(geo, mat));
      disposables.push(geo, mat);

      if (hasRing) {
        const ringGeo = new THREE.RingGeometry(radius * 1.5, radius * 2.3, 48);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0xd9ab4a, side: THREE.DoubleSide, transparent: true, opacity: 0.45 });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2.4;
        group.add(ring);
        disposables.push(ringGeo, ringMat);
      }

      group.userData = { orbit, speed, phase: Math.random() * Math.PI * 2 };
      scene.add(group);
      planets.push(group);

      const pts = [];
      for (let i = 0; i <= 90; i++) {
        const a = (i / 90) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * orbit, 0, Math.sin(a) * orbit));
      }
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({ color: 0xd9ab4a, transparent: true, opacity: 0.14 });
      scene.add(new THREE.Line(lineGeo, lineMat));
      disposables.push(lineGeo, lineMat);
    });

    const starGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(900 * 3);
    for (let i = 0; i < pos.length; i++) pos[i] = (Math.random() - 0.5) * 120;
    starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xf3ecdc, size: 0.12, transparent: true, opacity: 0.75 });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);
    disposables.push(starGeo, starMat);

    let mx = 0, my = 0;
    const onMove = e => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener('pointermove', onMove);

    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', resize);
    resize();

    let t = 0;
    let rafId;
    const frame = () => {
      rafId = requestAnimationFrame(frame);
      if (!reduced) t += 0.004;
      planets.forEach(p => {
        const a = t * p.userData.speed + p.userData.phase;
        p.position.set(Math.cos(a) * p.userData.orbit, 0, Math.sin(a) * p.userData.orbit);
        p.rotation.y += 0.01;
      });
      solar.rotation.y += 0.0015;
      stars.rotation.y += 0.0002;
      camera.position.x += (mx * 3 - camera.position.x) * 0.03;
      camera.position.y += (4.2 - my * 2 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    frame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      disposables.forEach(d => d.dispose());
      renderer.dispose();
    };
  }, []);

  return <canvas id="cosmos" ref={canvasRef} aria-hidden="true" />;
}
