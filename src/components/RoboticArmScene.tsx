import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const PI = Math.PI;

export const RoboticArmScene: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hudRef = useRef<HTMLDivElement | null>(null);
  const speedRef = useRef<number>(1);
  const pausedRef = useRef<boolean>(false);

  const [speed, setSpeed] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const cv = canvasRef.current;
    const hud = hudRef.current;
    if (!cv || !hud) return;

    const isMobile =
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth < 768;

    const R = new THREE.WebGLRenderer({ canvas: cv, antialias: !isMobile, powerPreference: 'high-performance' });
    R.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.15 : 1.5));
    R.shadowMap.enabled = true;
    R.shadowMap.type = THREE.PCFSoftShadowMap;
    R.toneMapping = THREE.ACESFilmicToneMapping;
    R.toneMappingExposure = 1.15;

    const sc = new THREE.Scene();
    sc.background = new THREE.Color(0x07040f);
    sc.fog = new THREE.Fog(0x07040f, 24, 52);

    const cam = new THREE.PerspectiveCamera(38, 1.6, 0.1, 100);

    const handleResize = () => {
      const w = cv.clientWidth;
      const h = cv.clientHeight;
      if (w === 0 || h === 0) return;
      R.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    };
    window.addEventListener('resize', handleResize);
    const ro = new ResizeObserver(handleResize);
    ro.observe(cv);

    let az = 0.7;
    let ev = 0.38;
    let dist = 19;
    let drag: [number, number] | null = null;
    const TG = new THREE.Vector3(-1.8, 2.4, -0.6);

    const place = () => {
      cam.position.set(
        TG.x + dist * Math.sin(az) * Math.cos(ev),
        TG.y + dist * Math.sin(ev),
        TG.z + dist * Math.cos(az) * Math.cos(ev)
      );
      cam.lookAt(TG);
    };

    const onPointerDown = (e: PointerEvent) => {
      drag = [e.clientX, e.clientY];
      cv.setPointerCapture(e.pointerId);
    };
    const onPointerUp = () => {
      drag = null;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!drag) return;
      az -= (e.clientX - drag[0]) * 0.006;
      ev = Math.max(0.08, Math.min(1.2, ev + (e.clientY - drag[1]) * 0.005));
      drag = [e.clientX, e.clientY];
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      dist = Math.max(9, Math.min(30, dist + e.deltaY * 0.01));
    };

    cv.addEventListener('pointerdown', onPointerDown);
    cv.addEventListener('pointerup', onPointerUp);
    cv.addEventListener('pointermove', onPointerMove);
    cv.addEventListener('wheel', onWheel, { passive: false });

    // Environment reflections (studio softboxes)
    const es = new THREE.Scene();
    es.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(50, 16, 8),
        new THREE.MeshBasicMaterial({ color: 0x1a1030, side: THREE.BackSide })
      )
    );
    [
      [0xffffff, 0, 30, 10, 30, 8],
      [0x52bfe0, -30, 10, 0, 8, 30],
      [0x38d6ff, 30, 10, -5, 8, 30],
      [0xc6ff1a, 0, 6, -30, 25, 6],
      [0xffffff, 0, 12, 30, 20, 6],
    ].forEach((a) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(a[4], a[5]),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(a[0]).multiplyScalar(5),
          side: THREE.DoubleSide,
        })
      );
      m.position.set(a[1], a[2], a[3]);
      m.lookAt(0, 0, 0);
      es.add(m);
    });
    const pmrem = new THREE.PMREMGenerator(R);
    const envRT = pmrem.fromScene(es);
    sc.environment = envRT.texture;

    const key = new THREE.DirectionalLight(0xfff0e0, 2.2);
    key.position.set(8, 14, 9);
    key.castShadow = true;
    key.shadow.mapSize.set(isMobile ? 512 : 1024, isMobile ? 512 : 1024);
    Object.assign(key.shadow.camera, {
      left: -16,
      right: 16,
      top: 12,
      bottom: -8,
      near: 0.5,
      far: 40,
    });
    key.shadow.bias = -0.0006;
    sc.add(key);

    const pl = new THREE.PointLight(0x52bfe0, 1.6, 30);
    pl.position.set(3, 5, 4);
    sc.add(pl);
    sc.add(new THREE.HemisphereLight(0x6a5aa0, 0x120a20, 0.5));

    // Materials + helpers
    const steel = new THREE.MeshStandardMaterial({ color: 0xc9c5d8, metalness: 1, roughness: 0.26 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x1a1428, metalness: 0.8, roughness: 0.38 });
    const paint = new THREE.MeshStandardMaterial({ color: 0xf0eef8, metalness: 0.15, roughness: 0.32 });
    const neon = (c: number) =>
      new THREE.MeshStandardMaterial({ color: 0x111111, emissive: c, emissiveIntensity: 2.4 });
    const lime = neon(0xc6ff1a);
    const cyan = neon(0x38d6ff);
    const vio = neon(0x52bfe0);

    const add = (
      p: THREE.Object3D,
      g: THREE.BufferGeometry,
      m: THREE.Material,
      x = 0,
      y = 0,
      z = 0,
      sh = true
    ) => {
      const o = new THREE.Mesh(g, m);
      o.position.set(x, y, z);
      o.castShadow = o.receiveShadow = sh;
      p.add(o);
      return o;
    };

    const B = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
    const CZ = (r: number, h: number) => new THREE.CylinderGeometry(r, r, h, 32).rotateX(PI / 2);
    const CY = (r: number, h: number) => new THREE.CylinderGeometry(r, r, h, 32);

    // Spur gear generator
    function gearG(n: number, m: number, d: number, col: number) {
      const r = (n * m) / 2;
      const rr = r - 1.2 * m;
      const ro = r + m;
      const p = (PI * 2) / n;
      const s = new THREE.Shape();
      for (let i = 0; i < n; i++) {
        [
          [rr, -0.3],
          [ro, -0.12],
          [ro, 0.12],
          [rr, 0.3],
        ].forEach((q, k) => {
          const a = i * p + q[1] * p;
          const x = Math.cos(a) * q[0];
          const y = Math.sin(a) * q[0];
          if (i || k) s.lineTo(x, y);
          else s.moveTo(x, y);
        });
      }
      s.closePath();
      const bore = new THREE.Path();
      bore.absarc(0, 0, rr * 0.18, 0, PI * 2, true);
      s.holes.push(bore);
      if (n >= 16) {
        for (let k = 0; k < 5; k++) {
          const a = k * PI * 0.4;
          const h = new THREE.Path();
          h.absarc(Math.cos(a) * rr * 0.58, Math.sin(a) * rr * 0.58, rr * 0.2, 0, PI * 2, true);
          s.holes.push(h);
        }
      }
      const G = new THREE.Group();
      add(
        G,
        new THREE.ExtrudeGeometry(s, {
          depth: d,
          bevelEnabled: true,
          bevelThickness: 0.03,
          bevelSize: 0.03,
          bevelSegments: 2,
          curveSegments: 8,
        }),
        steel
      );
      add(G, CZ(rr * 0.3, d + 0.14), dark, 0, 0, d / 2);
      add(G, new THREE.TorusGeometry(rr * 0.9, 0.03, 8, 48), neon(col), 0, 0, d + 0.04, false);
      return G;
    }

    const mesh = (nA: number, tA: number, nB: number, phi: number) =>
      phi + PI + PI / nB - ((tA - phi) * nA) / nB;

    // Stage
    const plat = add(
      sc,
      B(18, 0.4, 14),
      new THREE.MeshStandardMaterial({ color: 0x151022, metalness: 0.7, roughness: 0.4 }),
      -2.5,
      0,
      -0.5
    );
    plat.castShadow = false;
    add(sc, B(18.1, 0.06, 0.06), vio, -2.5, 0.03, 6.52, false);
    add(sc, B(18.1, 0.06, 0.06), lime, -2.5, 0.3, 6.52, false);
    const fl = add(
      sc,
      new THREE.PlaneGeometry(120, 120).rotateX(-PI / 2),
      new THREE.MeshStandardMaterial({ color: 0x0b0716, metalness: 0.5, roughness: 0.5 }),
      0,
      -0.2,
      0,
      false
    );
    fl.castShadow = false;
    add(
      sc,
      B(18, 8.5, 0.3),
      new THREE.MeshStandardMaterial({ color: 0x1b1430, metalness: 0.6, roughness: 0.5 }),
      -2.5,
      4.45,
      -7
    );
    add(sc, B(18, 0.06, 0.06), lime, -2.5, 8.7, -6.8, false);

    // Gear wall
    const N = [12, 20, 32, 20];
    const M = 0.16;
    const GX = [-8.5];
    const GY = 3;
    const GZ = -6.35;
    const gears: THREE.Group[] = [];
    const cols = [0xc6ff1a, 0x38d6ff, 0x52bfe0, 0x38d6ff];
    for (let i = 1; i < 4; i++) GX[i] = GX[i - 1] + ((N[i - 1] + N[i]) * M) / 2;
    N.forEach((n, i) => {
      const g = gearG(n, M, 0.5, cols[i]);
      g.position.set(GX[i], GY, GZ);
      sc.add(g);
      gears.push(g);
      add(sc, CZ(0.4, 0.7), dark, GX[i], GY, -6.55);
      add(sc, CZ(0.12, 0.95), steel, GX[i], GY, -6.025);
    });
    const mot = add(sc, CZ(0.55, 0.9), dark, GX[0], GY, -5.4);
    add(mot, new THREE.TorusGeometry(0.5, 0.04, 8, 32), lime, 0, 0, 0.46, false);

    // Conveyor
    const tc = document.createElement('canvas');
    tc.width = tc.height = 64;
    const g2 = tc.getContext('2d');
    if (g2) {
      g2.fillStyle = '#17111f';
      g2.fillRect(0, 0, 64, 64);
      g2.fillStyle = '#2e2447';
      g2.fillRect(0, 0, 6, 64);
      g2.fillStyle = '#0a0612';
      g2.fillRect(6, 0, 3, 64);
    }
    const tex = new THREE.CanvasTexture(tc);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6.2, 1);
    add(
      sc,
      new THREE.PlaneGeometry(6.2, 1.5).rotateX(-PI / 2),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, metalness: 0.1 }),
      -6.7,
      1.1,
      0,
      false
    ).receiveShadow = true;
    add(sc, B(6.4, 0.25, 1.9), dark, -6.7, 0.95, 0);
    [-0.95, 0.95].forEach((z) => {
      add(sc, B(6.4, 0.3, 0.12), steel, -6.7, 1.12, z);
      add(sc, B(6.2, 0.04, 0.02), lime, -6.7, 1.12, z * 1.07, false);
      [-9.6, -3.8].forEach((x) => add(sc, B(0.2, 0.63, 0.2), dark, x, 0.515, z * 0.9));
    });
    const rolls = [-9.8, -3.6].map((x) => add(sc, CZ(0.2, 1.6), steel, x, 1, 0));
    add(sc, B(0.15, 0.5, 1.6), lime, -3.85, 1.35, 0, false);

    // Bin
    const BX = 4.4;
    add(sc, B(2.6, 0.15, 2.6), dark, BX, 0.275, 0);
    [-1.24, 1.24].forEach((s) => {
      add(sc, B(2.6, 1.3, 0.12), dark, BX, 0.85, s);
      add(sc, B(0.12, 1.3, 2.6), dark, BX + s, 0.85, 0);
      add(sc, B(2.7, 0.05, 0.05), cyan, BX, 1.52, s, false);
    });

    // Arm
    const arm = new THREE.Group();
    arm.position.y = 0.2;
    sc.add(arm);
    const flatBig = new THREE.Group();
    flatBig.rotation.x = -PI / 2;
    flatBig.position.y = 0.02;
    arm.add(flatBig);
    const big = gearG(30, 0.1, 0.16, 0x52bfe0);
    flatBig.add(big);

    const flatPin = new THREE.Group();
    flatPin.rotation.x = -PI / 2;
    flatPin.position.set(0, 0.22, 2.1);
    sc.add(flatPin);
    const pin = gearG(12, 0.1, 0.16, 0xc6ff1a);
    flatPin.add(pin);
    add(sc, CY(0.1, 1), steel, 0, 0.7, 2.1);
    add(sc, CY(0.35, 0.8), dark, 0, 1.3, 2.1);
    add(sc, new THREE.TorusGeometry(0.33, 0.03, 8, 32).rotateX(PI / 2), lime, 0, 1.5, 2.1, false);
    add(arm, CY(1.05, 1), paint, 0, 0.75, 0);
    add(arm, B(1, 0.7, 0.8), paint, 0, 1.4, 0);

    const L1 = 3.4;
    const L2 = 3;
    const SY = 1.7;
    const sh = new THREE.Group();
    sh.position.y = SY;
    arm.add(sh);
    add(sh, B(L1, 0.7, 0.75), paint, L1 / 2, 0, 0);
    add(sh, B(L1 * 0.5, 0.1, 0.02), lime, L1 / 2, 0, 0.385, false);
    add(sh, CZ(0.55, 0.9), dark);
    const gs = gearG(20, 0.12, 0.18, 0x38d6ff);
    gs.position.z = 0.5;
    sh.add(gs);
    const FS = 2.4;
    const ps = gearG(10, 0.12, 0.18, 0xc6ff1a);
    ps.position.set(Math.cos(FS) * 1.8, SY + Math.sin(FS) * 1.8, 0.5);
    arm.add(ps);
    add(arm, B(0.3, 1.6, 0.3), dark, ps.position.x, ps.position.y - 0.5, 0.1);
    add(arm, B(0.9, 0.3, 0.3), dark, -0.9, 1.1, 0.1);

    const el = new THREE.Group();
    el.position.x = L1;
    sh.add(el);
    add(el, CZ(0.45, 0.8), dark);
    add(el, B(L2, 0.55, 0.6), paint, L2 / 2, 0, 0);
    add(el, B(L2 * 0.5, 0.1, 0.02), lime, L2 / 2, 0, 0.31, false);
    add(el, CZ(0.35, 0.7), dark, L2, 0, 0);
    const ge = gearG(16, 0.11, 0.16, 0xc6ff1a);
    ge.position.z = 0.42;
    el.add(ge);
    const FE = PI + 0.8;
    const pe = gearG(8, 0.11, 0.16, 0x38d6ff);
    pe.position.set(L1 + Math.cos(FE) * 1.32, Math.sin(FE) * 1.32, 0.42);
    sh.add(pe);
    add(sh, B(0.3, 0.6, 0.4), dark, pe.position.x, -0.6, 0.3);

    const grip = new THREE.Group();
    arm.add(grip);
    add(grip, B(0.5, 0.25, 0.9), dark, 0, -0.2, 0);
    const fing = [-1, 1].map(() => {
      const f = new THREE.Group();
      add(f, B(0.12, 1, 0.16), paint, 0, -0.7, 0);
      add(f, B(0.16, 0.1, 0.2), lime, 0, -1.15, 0, false);
      grip.add(f);
      return f;
    });

    // Cubes + animation state
    interface CubeItem {
      m: THREE.Mesh;
      s: 'belt' | 'held' | 'fall' | 'bin';
      tx?: number;
      tz?: number;
      ty?: number;
    }

    const cg = B(0.8, 0.8, 0.8);
    const cm = new THREE.MeshStandardMaterial({
      color: 0x52bfe0,
      metalness: 0.4,
      roughness: 0.28,
      emissive: 0x081e26,
    });
    const em = new THREE.LineBasicMaterial({ color: 0x7ec8dd });

    function mkCube(x: number): CubeItem {
      const m = new THREE.Mesh(cg, cm);
      m.castShadow = m.receiveShadow = true;
      m.add(new THREE.LineSegments(new THREE.EdgesGeometry(cg), em));
      m.position.set(x, 1.5, 0);
      sc.add(m);
      return { m, s: 'belt' };
    }

    let cubes: CubeItem[] = [mkCube(-4.4)];
    const binC: CubeItem[] = [];
    let count = 0;
    let t = 0;
    let last = 0;
    let fS = 0;
    let fG = 0;
    let fR = 0;

    const KF = [
      [0, PI, 4.4, 4.2, 1],
      [0.8, PI, 4.4, 2.2, 1],
      [1.4, PI, 4.4, 2.2, 0],
      [2.2, PI, 4.4, 4.5, 0],
      [3.9, 0, 4, 4.5, 0],
      [4.7, 0, 4.4, 2.9, 0],
      [5.3, 0, 4.4, 2.9, 1],
      [5.9, 0, 4.4, 4.5, 1],
      [7.6, PI, 4, 4.5, 1],
      [8, PI, 4.4, 4.2, 1],
    ];
    const ease = (u: number) => u * u * (3 - 2 * u);

    function pose(ph: number) {
      for (let i = 0; i < 9; i++) {
        const a = KF[i];
        const b = KF[i + 1];
        if (ph <= b[0]) {
          const u = ease((ph - a[0]) / (b[0] - a[0]));
          return a.slice(1).map((v, k) => v + (b[k + 1] - v) * u);
        }
      }
      return KF[9].slice(1);
    }

    function ik(r: number, y: number): [number, number] {
      const dy = y - SY;
      const d = Math.max(1.2, Math.min(Math.hypot(r, dy), L1 + L2 - 0.02));
      const a = Math.acos((d * d + L1 * L1 - L2 * L2) / (2 * d * L1));
      const s = Math.atan2(dy, r) + a;
      const ey = SY + L1 * Math.sin(s);
      return [s, Math.atan2(y - ey, r - L1 * Math.cos(s))];
    }

    const wv = new THREE.Vector3();
    let isVisible = false;
    let rafId = 0;

    const frame = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const curSpeed = speedRef.current;
      const curPaused = pausedRef.current;
      const d = curPaused ? 0 : dt * curSpeed;
      t += d;
      const ph = t % 8;

      const w0 = t * 1.5;
      const th = [w0];
      for (let i = 1; i < 4; i++) th[i] = mesh(N[i - 1], th[i - 1], N[i], 0);
      gears.forEach((g, i) => {
        g.rotation.z = th[i];
      });
      mot.rotation.z = th[0];

      tex.offset.x -= 1.3 * d;
      rolls.forEach((r) => {
        r.rotation.z += (1.3 * d) / 0.2;
      });

      const [tt, r, y, gr] = pose(ph);
      const [s, f] = ik(r, y);
      arm.rotation.y = tt;
      sh.rotation.z = s;
      el.rotation.z = f - s;
      big.rotation.z = tt;
      pin.rotation.z = mesh(30, tt, 12, -PI / 2);
      gs.rotation.z = 0;
      ps.rotation.z = mesh(20, s, 10, FS);
      pe.rotation.z = mesh(16, f - s, 8, FE);
      grip.position.set(L1 * Math.cos(s) + L2 * Math.cos(f), SY + L1 * Math.sin(s) + L2 * Math.sin(f), 0);
      fing[0].position.z = -(0.5 + 0.18 * gr);
      fing[1].position.z = 0.5 + 0.18 * gr;

      if (ph < 0.1) fS = fG = fR = 0;
      if (ph > 3 && !fS) {
        fS = 1;
        cubes.push(mkCube(-9.3));
      }
      if (ph > 1.4 && ph < 2 && !fG) {
        const c = cubes.find((item) => item.s === 'belt' && Math.abs(item.m.position.x + 4.4) < 0.1);
        if (c) {
          c.s = 'held';
          fG = 1;
        }
      }
      if (ph > 5 && !fR) {
        fR = 1;
        const c = cubes.find((item) => item.s === 'held');
        if (c) {
          c.s = 'fall';
          const k = count % 8;
          const sl = k % 4;
          c.tx = BX + (sl & 1 ? 0.45 : -0.45);
          c.tz = sl & 2 ? 0.45 : -0.45;
          c.ty = 0.75 + (k >> 2) * 0.82;
          c.m.position.x = c.tx;
          c.m.position.z = c.tz;
        }
      }

      arm.updateMatrixWorld(true);
      grip.getWorldPosition(wv);
      cubes.sort((a, b) => b.m.position.x - a.m.position.x);
      let lim = -4.4;
      for (const c of cubes) {
        const p = c.m.position;
        if (c.s === 'belt') {
          p.x = Math.min(p.x + 1.3 * d, lim);
          lim = p.x - 1;
        } else if (c.s === 'held') {
          p.set(wv.x, wv.y - 0.85, wv.z);
        } else if (c.s === 'fall' && c.ty !== undefined) {
          p.y -= 7 * d;
          if (p.y <= c.ty) {
            p.y = c.ty;
            c.s = 'bin';
            count++;
            binC.push(c);
            if (binC.length > 8) {
              const old = binC.shift();
              if (old) sc.remove(old.m);
            }
          }
        }
      }
      cubes = cubes.filter((c) => c.s !== 'bin');

      hud.innerHTML =
        'Parts moved ' +
        String(count).padStart(3, '0') +
        '<br>Motor ' +
        Math.round(14.3 * curSpeed * (curPaused ? 0 : 1)) +
        ' rpm<br>Ratio 12T : 20T : 32T : 20T';

      place();
      R.render(sc, cam);
    };

    handleResize();
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          last = performance.now();
          rafId = requestAnimationFrame(frame);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(cv);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('resize', handleResize);
      cv.removeEventListener('pointerdown', onPointerDown);
      cv.removeEventListener('pointerup', onPointerUp);
      cv.removeEventListener('pointermove', onPointerMove);
      cv.removeEventListener('wheel', onWheel);
      envRT.dispose();
      pmrem.dispose();
      R.dispose();
    };
  }, []);

  return (
    <div className="w-full flex flex-col items-center">
      <div className="relative w-full rounded-2xl overflow-hidden border border-[#52bfe0]/30 shadow-[0_0_40px_rgba(82, 191, 224,0.18)] bg-[#07040f]">
        <canvas
          ref={canvasRef}
          aria-label="3D robotic arm moving cubes from a conveyor to a bin, with a meshing steel gear train"
          className="block w-full aspect-[16/10] touch-pan-y cursor-grab active:cursor-grabbing"
        />
        <div
          ref={hudRef}
          className="pointer-events-none absolute left-3.5 top-3 font-mono-code text-[11px] sm:text-xs leading-relaxed text-[#c6ff1a] drop-shadow-[0_0_8px_#000]"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-4 w-full px-1">
        <span className="font-mono-code text-[11px] text-[#edebd6]/50">
          Drag to orbit · Scroll to zoom
        </span>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 font-mono-code text-xs text-[#edebd6]/70">
            <span>Speed</span>
            <input
              type="range"
              min="0.2"
              max="2"
              step="0.1"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-20 accent-[#52bfe0] cursor-pointer"
            />
          </label>
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            className="px-3.5 py-1 rounded-full bg-white/5 hover:bg-[#52bfe0] hover:text-[#0a0a0c] border border-[#52bfe0]/40 text-xs font-mono-code uppercase tracking-wider text-[#edebd6] transition-colors duration-200 cursor-pointer"
          >
            {paused ? 'Play' : 'Pause'}
          </button>
        </div>
      </div>
    </div>
  );
};
