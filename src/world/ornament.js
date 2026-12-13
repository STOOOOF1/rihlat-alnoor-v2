import * as THREE from 'three';
import { Builder, canvasTexture, glowMat, glowTexture } from '../core/builder.js';

const TAU = 2 * Math.PI;
const jade = '#107771', ink = '#12445a', gold = '#eab453', ivory = '#fff3cf';

function star(g, x, y, radius, fill, points = 8, inset = 0.64) {
  g.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const a = i * Math.PI / points, r = radius * (i % 2 ? inset : 1);
    g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  g.closePath();
  g.fillStyle = fill;
  g.fill();
}

// Concentric stone courses, a woven border and a star at the crystal's base.
export function plazaMosaic() {
  return canvasTexture(1536, 1536, (g, w) => {
    g.translate(w / 2, w / 2);
    g.scale(w / 1000, w / 1000);
    const ring = (r, width, color) => {
      g.beginPath(); g.arc(0, 0, r, 0, TAU);
      g.lineWidth = width; g.strokeStyle = color; g.stroke();
    };
    g.fillStyle = '#f5ebd6'; g.fillRect(-500, -500, 1000, 1000);
    for (let j = 3; j <= 10; j++) {
      ring(j * 44, 1.2, '#c7bda6');
      const count = j * 6;
      for (let i = 0; i < count; i++) {
        g.rotate(TAU / count);
        g.fillStyle = '#c7bda6'; g.fillRect(0, j * 44 - 44, 1.2, 44);
        if ((i + j) % 3 === 0) {
          star(g, 0, j * 44, 10, gold);
          star(g, 0, j * 44, 7, jade);
        }
      }
    }
    for (const r of [189, 467]) {
      ring(r, 51, gold); ring(r, 43, ink); ring(r, 34, jade);
      const count = r === 189 ? 24 : 60;
      for (let i = 0; i < count; i++) {
        g.rotate(TAU / count);
        star(g, 0, r, 22, ivory); star(g, 0, r, 17, ink); star(g, 0, r, 10, gold);
        star(g, 24, r, 7, gold, 4);
      }
    }
    for (const [r, color] of [[174, gold], [163, ink], [146, jade], [126, ivory], [102, gold], [92, ink]]) {
      star(g, 0, 0, r, color, 16, 0.76);
    }
    ring(65, 6, gold);
    // Soft contact shade, baked once under each column and the crystal.
    for (let i = 0; i <= 5; i++) {
      const r = i === 5 ? 0 : 12 * 500 / 17.9;
      const shade = g.createRadialGradient(0, -r, 28, 0, -r, 82);
      shade.addColorStop(0, 'rgba(56,33,20,.55)');
      shade.addColorStop(1, 'rgba(56,33,20,0)');
      g.fillStyle = shade; g.fillRect(-82, -r - 82, 164, 164);
      g.rotate(TAU / 5);
    }
  });
}

export function frieze(parent, radius, y, z, repeats, height = 1) {
  const map = canvasTexture(256, 128, (g) => {
    g.fillStyle = ink; g.fillRect(0, 0, 256, 128);
    g.fillStyle = jade; g.fillRect(0, 15, 256, 98);
    for (const x of [0, 128, 256]) {
      star(g, x, 64, 68, gold); star(g, x, 64, 58, ink);
      star(g, x, 64, 39, ivory); star(g, x, 64, 29, jade); star(g, x, 64, 15, gold);
    }
    for (const x of [64, 192]) star(g, x, 64, 32, gold, 4, 0.38);
  }, { repeat: [repeats, 1] });
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, repeats * 4, 1, true),
    new THREE.MeshStandardMaterial({ map, side: THREE.DoubleSide, roughness: 0.52 }));
  mesh.position.set(0, y, z); mesh.receiveShadow = true;
  parent.add(mesh);
}

// A set of meridian arcs following an ellipsoidal dome.
export function ribs(builder, radius, rise, y, z, count, tube, color) {
  const arc = new THREE.TorusGeometry(radius, tube, 5, 28, Math.PI);
  arc.scale(1, rise / radius, 1);
  for (let i = 0; i < count / 2; i++) {
    builder.add(arc, color, 0, y, z, 0, i * TAU / count);
  }
}

export function pendantLights(world, parent, stone, floorY) {
  const glass = new Builder();
  const pool = new THREE.MeshBasicMaterial({
    map: glowTexture(), color: 0xffae48, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
  });
  const glow = new THREE.SpriteMaterial({
    map: pool.map, color: 0xffba54, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
  });
  const poolGeo = new THREE.PlaneGeometry(12, 12).rotateX(-Math.PI / 2);
  for (let i = 0; i < 5; i++) {
    const a = TAU * (i + 0.5) / 5;
    const x = Math.sin(a) * 12, z = -Math.cos(a) * 12, y = floorY + 10.6;
    stone.cyl(0.045, 0.045, 2, 0x795429, x, y + 1.5, z, 6);
    stone.cone(0.61, 0.64, 0xe4ab47, x, y + 0.87, z, 8);
    stone.cyl(0.55, 0.15, 0.43, 0xc48732, x, y - 0.76, z, 8);
    stone.sphere(0.13, 0xffcc61, x, y - 1.07, z, 1, 1.6, 1, 6, 4);
    glass.cyl(0.46, 0.46, 1.12, 0xffce73, x, y, z, 8);
    for (let k = 0; k < 8; k++) {
      stone.cyl(0.04, 0.04, 1.16, 0x845521, x + 0.46 * Math.sin(k * TAU / 8), y, z + 0.46 * Math.cos(k * TAU / 8), 5);
    }
    const light = new THREE.Mesh(poolGeo, pool);
    light.position.set(x, floorY + 0.032, z);
    const halo = new THREE.Sprite(glow);
    halo.scale.setScalar(5);
    halo.position.set(x, y, z);
    parent.add(light, halo);
  }
  const bulbs = glass.mesh(glowMat(), false);
  world.night(bulbs.material, 0.94, 3.8);
  world.updaters.push(() => {
    pool.opacity = 0.32 * world.sky.night;
    glow.opacity = 0.42 * world.sky.night;
    pool.visible = glow.visible = world.sky.night > 0.01;
  });
  parent.add(bulbs);
}
