import * as THREE from 'three';
import { Builder, MAT, glowMat, glowTexture } from '../core/builder.js';
import { clamp, damp } from '../core/utils.js';
import { PACK } from '../pack/config.js';

const std = (color, rough = 0.85) => new THREE.MeshStandardMaterial({ color, roughness: rough });
const part = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; return m; };

/**
 * Stylised faceless character built from primitives, with procedural animation.
 * kind: 'boy' | 'girl' | 'man' | 'woman'
 */
export function createCharacter(o = {}) {
  const kind = o.kind || 'boy';
  const female = kind === 'girl' || kind === 'woman';
  const scale = o.scale || (kind === 'man' || kind === 'woman' ? 1.28 : 1);
  const skin = std(o.skin ?? 0xe3b083, 0.7);
  const cloth = std(o.cloth ?? (female ? PACK.character.girlCloth : PACK.character.boyCloth), 0.9);
  const head2 = std(o.cloth2 ?? (female ? PACK.character.girlHead : PACK.character.boyHead), 0.9);
  const dark = std(0x3a2a20, 0.8);
  const white = std(0xfbfbf8, 0.95);
  const shoeM = std(o.shoe ?? PACK.character.shoe, 0.8);

  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const robe = part(new THREE.CylinderGeometry(0.17, 0.285, 0.8, 14), cloth); robe.position.y = 0.6;
  const shoulders = part(new THREE.SphereGeometry(0.2, 14, 8), cloth); shoulders.scale.set(1.14, 0.55, 0.86); shoulders.position.y = 0.99;
  const neck = part(new THREE.CylinderGeometry(0.07, 0.075, 0.1, 8), skin); neck.position.y = 1.06;
  body.add(robe, shoulders, neck);

  const headG = new THREE.Group(); headG.position.y = 1.25; body.add(headG);
  const head = part(new THREE.SphereGeometry(0.2, 18, 14), skin);
  headG.add(head);
  let kufi = null, hair = null;
  if (female) {
    const hijab = part(new THREE.SphereGeometry(0.236, 18, 14), head2);
    hijab.position.set(0, 0.012, -0.04); hijab.scale.set(1, 1.05, 1.02);
    head.position.z = 0.04; head.scale.setScalar(0.92);
    const drape = part(new THREE.CylinderGeometry(0.15, 0.3, 0.42, 14), head2);
    drape.position.y = 1.0; body.add(drape);
    headG.add(hijab);
  } else {
    hair = part(new THREE.SphereGeometry(0.207, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), dark);
    hair.position.set(0, 0.008, -0.014);
    kufi = new THREE.Group();
    const k1 = part(new THREE.CylinderGeometry(0.16, 0.192, 0.11, 16), head2); k1.position.y = 0.15;
    const k2 = part(new THREE.CylinderGeometry(0.195, 0.195, 0.028, 16), std(o.trim ?? PACK.character.trim, 0.5)); k2.position.y = 0.105;
    kufi.add(k1, k2);
    headG.add(hair, kufi);
    if (kind === 'man') { // short beard hint + shemagh-like cloth
      const beard = part(new THREE.SphereGeometry(0.13, 10, 8, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), dark);
      beard.position.set(0, -0.06, 0.06); beard.scale.set(1.1, 0.9, 0.9);
      headG.add(beard);
    }
  }

  const arms = [], legs = [];
  for (const side of [-1, 1]) {
    const ap = new THREE.Group(); ap.position.set(side * 0.238, 0.97, 0); ap.rotation.z = side * 0.12;
    const arm = part(new THREE.CapsuleGeometry(0.056, 0.3, 4, 8), cloth); arm.position.y = -0.2;
    const hand = part(new THREE.SphereGeometry(0.062, 8, 6), skin); hand.position.y = -0.43;
    ap.add(arm, hand); body.add(ap); arms.push(ap);
    ap.userData = { side, arm };
    const lp = new THREE.Group(); lp.position.set(side * 0.095, 0.33, 0);
    const leg = part(new THREE.CapsuleGeometry(0.062, 0.15, 4, 8), female ? cloth : white); leg.position.y = -0.13;
    const shoe = part(new THREE.BoxGeometry(0.115, 0.075, 0.22), shoeM); shoe.position.set(0, -0.29, 0.045);
    lp.add(leg, shoe); body.add(lp); legs.push(lp);
  }
  // Narrow woven bands follow the animated robe and sleeves.
  const trim = [];
  if (o.embroidered) {
    const thread = female ? 0x65367c : 0x12696c, gold = 0xe6b149;
    const hem = new Builder();
    hem.cyl(0.275, 0.283, 0.055, thread, 0, -0.338, 0, 24, true);
    hem.cyl(0.273, 0.275, 0.014, gold, 0, -0.301, 0, 24, true);
    const band = hem.mesh(MAT.smooth, false);
    robe.add(band);
    trim.push(band);
    for (const ap of arms) {
      const cuff = new Builder();
      cuff.cyl(0.06, 0.06, 0.049, thread, 0, -0.341, 0, 12, true);
      cuff.cyl(0.061, 0.061, 0.014, gold, 0, -0.31, 0, 12, true);
      const edge = cuff.mesh(MAT.smooth, false);
      ap.add(edge);
      trim.push(edge);
    }
  }
  const carryAnchor = new THREE.Group(); carryAnchor.position.set(0, 0.8, 0.38); body.add(carryAnchor);
  const dove = createDove();
  dove.group.visible = false;
  root.add(dove.group);
  root.scale.setScalar(scale);

  const st = { phase: 0, amp: 0, t: Math.random() * 10, carry: null, outfit: 'normal', air: 0, dove: 0, flap: 0 };
  const api = {
    group: root, kind, scale, headG,
    update(dt, speed = 0, onGround = true, flight = null) {
      st.t += dt;
      const moving = speed > 0.4;
      st.amp = damp(st.amp, moving ? clamp(speed / 7, 0.45, 1.3) : 0, 10, dt);
      if (moving) st.phase += dt * (4.2 + speed * 1.2);
      st.air = damp(st.air, onGround ? 0 : 1, 12, dt);
      const sw = Math.sin(st.phase) * 0.8 * st.amp;
      legs[0].rotation.x = sw * (1 - st.air) + 0.5 * st.air;
      legs[1].rotation.x = -sw * (1 - st.air) - 0.35 * st.air;
      for (const ap of arms) {
        const s = ap.userData.side;
        const tx = st.carry ? -1.2 : (s < 0 ? -sw : sw) * 0.8 * (1 - st.air);
        ap.rotation.x = damp(ap.rotation.x, tx, 16, dt);
        const tz = s * (0.12 + st.air * 1.0 + (st.carry ? -0.22 : 0));
        ap.rotation.z = damp(ap.rotation.z, tz, 12, dt);
      }
      body.position.y = Math.abs(Math.sin(st.phase)) * 0.05 * st.amp + Math.sin(st.t * 2.1) * 0.006;
      body.rotation.x = 0.07 * st.amp + (speed > 8.5 ? 0.09 : 0);
      headG.rotation.y = moving ? 0 : Math.sin(st.t * 0.6) * 0.12;
      robe.scale.x = robe.scale.z = 1 + Math.sin(st.t * 2.1) * 0.01;

      // Smooth transformation into a dove while flying, and back on landing.
      const wantDove = flight && flight.flying ? 1 : 0;
      st.dove = damp(st.dove, wantDove, 4.2, dt);
      if (Math.abs(st.dove - wantDove) < 0.002) st.dove = wantDove;
      const form = st.dove * st.dove * (3 - 2 * st.dove); // smoothstep
      body.visible = form < 0.97;
      body.scale.setScalar(Math.max(0.001, 1 - form * 0.94));
      body.position.y += form * 0.5;
      dove.group.visible = form > 0.03;
      if (dove.group.visible) {
        const climb = flight ? flight.climb || 0 : 0;
        const glide = speed > 21 && climb < 0.5;
        st.flap += dt * (glide ? 4.5 : 10.5 + clamp(speed, 0, 30) * 0.28 + Math.max(climb, 0) * 0.55);
        dove.group.scale.setScalar(Math.max(0.001, form));
        dove.group.position.y = 0.92 - (1 - form) * 0.4 + Math.sin(st.flap) * (glide ? 0.012 : 0.045);
        dove.update(dt, {
          phase: st.flap, speed, climb, glide, form,
          turn: flight ? flight.turn || 0 : 0,
        });
      }
    },
    resetForm() {
      st.dove = 0;
      body.visible = true;
      body.scale.setScalar(1);
      dove.group.visible = false;
    },
    setOutfit(name) {
      st.outfit = name;
      const ihram = name === 'ihram';
      for (const edge of trim) edge.visible = !ihram;
      if (!female) {
        robe.material = ihram ? white : cloth;
        shoulders.material = ihram ? white : cloth;
        arms.forEach((a) => (a.userData.arm.material = ihram ? white : cloth));
        if (kufi) kufi.visible = !ihram;
      }
    },
    setCarry(obj) {
      if (st.carry) carryAnchor.remove(st.carry);
      st.carry = obj || null;
      if (obj) { obj.position.set(0, 0, 0); obj.rotation.set(0, 0, 0); carryAnchor.add(obj); }
    },
    get carrying() { return st.carry; },
  };
  return api;
}

/**
 * A beautiful white dove the player transforms into while flying.
 * Built from soft ellipsoids: layered feather wings, a fanned tail,
 * an iridescent neck and a golden ring, with a gentle halo mid-change.
 * Faces +Z, like the human character.
 */
function createDove() {
  const feather = std(0xffffff, 0.62);
  const shade = std(0xe6edf6, 0.7);
  const tip = std(0xb7c8de, 0.72);
  const neckMat = new THREE.MeshStandardMaterial({
    color: PACK.character.doveNeck, roughness: 0.32, metalness: 0.35,
    emissive: 0x0d3f3a, emissiveIntensity: 0.55,
  });
  const gold = std(PACK.character.doveRing, 0.38);
  const beakMat = std(0xe79aa4, 0.55);
  const eyeMat = std(0x241a16, 0.35);
  const footMat = std(0xd97757, 0.7);
  const ell = (mat, sx, sy, sz, x = 0, y = 0, z = 0) => {
    const m = part(new THREE.SphereGeometry(0.5, 20, 14), mat);
    m.scale.set(sx, sy, sz); m.position.set(x, y, z);
    return m;
  };

  const group = new THREE.Group();
  const torso = new THREE.Group();
  group.add(torso);
  torso.add(ell(feather, 0.56, 0.52, 1.02));                       // body
  torso.add(ell(feather, 0.5, 0.52, 0.62, 0, -0.05, 0.3));         // chest
  torso.add(ell(neckMat, 0.34, 0.42, 0.42, 0, 0.14, 0.47));        // iridescent neck
  const ring = part(new THREE.TorusGeometry(0.17, 0.02, 10, 28), gold);
  ring.position.set(0, 0.16, 0.5); ring.rotation.x = 1.15;
  torso.add(ring);

  const headG = new THREE.Group(); headG.position.set(0, 0.3, 0.62); torso.add(headG);
  headG.add(ell(feather, 0.36, 0.37, 0.4));
  const crest = ell(shade, 0.2, 0.1, 0.34, 0, 0.13, -0.1); crest.rotation.x = -0.5; headG.add(crest);
  const beak = part(new THREE.ConeGeometry(0.055, 0.24, 12), beakMat);
  beak.rotation.x = Math.PI / 2; beak.position.set(0, -0.02, 0.27); headG.add(beak);
  for (const side of [-1, 1]) headG.add(ell(eyeMat, 0.055, 0.055, 0.055, side * 0.135, 0.045, 0.13));

  const wings = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.2, 0.17, 0.1);
    pivot.add(ell(feather, 0.78, 0.1, 0.44, side * 0.34, 0, 0));    // inner wing
    for (let i = 0; i < 5; i++) {                                    // layered flight feathers
      const f = ell(i < 2 ? shade : tip, 0.92 - i * 0.07, 0.055, 0.3 - i * 0.018,
        side * (0.62 + i * 0.17), -0.012 * i, -0.05 - i * 0.085);
      f.rotation.y = side * (0.1 + i * 0.11);
      pivot.add(f);
    }
    torso.add(pivot);
    wings.push({ pivot, side });
  }

  const tail = new THREE.Group(); tail.position.set(0, 0.03, -0.44); torso.add(tail);
  for (let i = 0; i < 7; i++) {
    const k = i - 3;
    const f = ell(i % 2 ? shade : feather, 0.13, 0.04, 0.62, k * 0.085, 0, -0.3);
    f.rotation.y = k * 0.17;
    tail.add(f);
  }
  for (const side of [-1, 1]) {                                      // tucked feet
    const foot = part(new THREE.CapsuleGeometry(0.032, 0.12, 4, 8), footMat);
    foot.position.set(side * 0.1, -0.28, 0.02); foot.rotation.x = 1.25;
    torso.add(foot);
  }

  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture(), color: 0xffe2a0, transparent: true, opacity: 0,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
  }));
  halo.scale.setScalar(2.1);
  group.add(halo);

  let roll = 0, pitch = 0;
  return {
    group,
    update(dt, { phase, speed, climb, glide, form, turn }) {
      const amp = glide ? 0.1 : 0.62;
      const flap = 0.18 + Math.sin(phase) * amp;
      for (const { pivot, side } of wings) {
        pivot.rotation.z = side * flap;
        pivot.rotation.y = side * Math.cos(phase) * (glide ? 0.02 : 0.09);
      }
      pitch = damp(pitch, clamp(-climb * 0.038, -0.42, 0.34) + (glide ? 0.08 : 0), 5, dt);
      roll = damp(roll, clamp(-turn * 0.32, -0.65, 0.65), 4.5, dt);
      torso.rotation.x = pitch + Math.sin(phase) * (glide ? 0.008 : 0.03);
      torso.rotation.z = roll;
      headG.position.z = 0.62 + Math.sin(phase * 0.5) * 0.015;
      headG.rotation.x = -pitch * 0.55;
      tail.rotation.x = 0.12 + Math.sin(phase - 0.7) * (glide ? 0.02 : 0.09);
      tail.rotation.y = roll * 0.35;
      halo.material.opacity = Math.sin(clamp(form, 0, 1) * Math.PI) * 0.6;
      halo.scale.setScalar(1.7 + form * 0.7);
      void speed;
    },
  };
}

/** «سراج» — the floating lantern guide. */
export function createLantern() {
  const g = new THREE.Group();
  const b = new Builder();
  b.cyl(0.05, 0.19, 0.16, 0xd9a93a, 0, 0.26, 0, 6);
  b.cyl(0.2, 0.2, 0.03, 0xb8862a, 0, 0.17, 0, 6);
  b.cyl(0.2, 0.14, 0.05, 0xb8862a, 0, -0.17, 0, 6);
  b.cone(0.09, 0.12, 0xd9a93a, 0, -0.25, 0, 6);
  b.torus(0.07, 0.014, 0xd9a93a, 0, 0.4, 0, 0, 12);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    b.box(0.02, 0.32, 0.02, 0xb8862a, Math.cos(a) * 0.17, 0, Math.sin(a) * 0.17);
  }
  const frame = b.mesh(MAT.gold, false);
  const gb = new Builder();
  gb.cyl(0.16, 0.16, 0.3, 0xffd58a, 0, 0, 0, 6);
  const glass = gb.mesh(glowMat(2.2), false);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffc766, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  halo.scale.setScalar(1.7);
  const light = new THREE.PointLight(0xffd9a0, 0, 16, 1.6);
  g.add(frame, glass, halo, light);
  g.userData = { glass, halo, light };
  return g;
}
