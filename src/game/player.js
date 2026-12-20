import * as THREE from 'three';
import { createCharacter } from './character.js';
import { clamp, damp, angleLerp } from '../core/utils.js';

const _v = new THREE.Vector3();
const _d = new THREE.Vector3();
const FLIGHT_CEILING = 110;
const FLIGHT_CLEARANCE = 1.3;
const OBSTACLE_CLEARANCE = 26;

export class Player {
  constructor(game, kind = 'boy') {
    this.game = game;
    this.pos = new THREE.Vector3(0, 0, 30);
    this.vel = new THREE.Vector3();
    this.yaw = Math.PI;
    this.onGround = true;
    this.flying = false;
    this.camYaw = 0; this.camPitch = 0.14; this.camDist = 7.5; this._distK = 1;
    this.camTarget = new THREE.Vector3();
    this.frozen = false; this.speed = 0; this.speedMul = 1; this.stepT = 0; this.visY = 0;
    this.extraColliders = null;
    this.turnRate = 0; this._camH = 1.45;
    this.setKind(kind);
  }

  setKind(kind) {
    if (this.char) this.game.scene.remove(this.char.group);
    this.kind = kind;
    this.char = createCharacter({ kind, embroidered: true });
    this.game.scene.add(this.char.group);
  }

  teleport(x, z, yaw) {
    this.flying = false;
    if (this.char) this.char.resetForm();
    this.char.group.rotation.x = 0;
    const y = this.game.world.groundAt(x, z);
    this.pos.set(x, y, z); this.vel.set(0, 0, 0); this.visY = y; this.onGround = true;
    if (yaw !== undefined) { this.yaw = yaw; this.camYaw = yaw + Math.PI; }
    this.updateCamera(0, this.game.camera, true);
    this.syncVisual(0);
  }

  setFlying(on) {
    if (on === this.flying) return;
    this.flying = on;
    this.onGround = false;
    this.vel.y = on ? 6 : 0;
    if (on) this.game.audio.sfx.jump();
  }

  update(dt, input, allowMove) {
    const world = this.game.world, audio = this.game.audio, pos = this.pos, vel = this.vel;
    let mx = 0, my = 0, jump = false, sprint = false, climb = 0;
    if (allowMove && !this.frozen) {
      mx = input.moveX; my = input.moveY; jump = input.take('jump'); sprint = input.sprint;
      if (this.flying) climb = Number(!!input.isHeld('jump')) - Number(!!input.isHeld('descend'));
      this.camYaw -= input.lookX;
      this.camPitch = clamp(this.camPitch + input.lookY, -0.2, 1.25);
      this.camDist = clamp(this.camDist + input.zoom * 0.9, 3.5, 17);
      if (input.time - input.lastLook > 1.0 && Math.abs(mx) > 0.1) this.camYaw -= mx * 1.15 * dt;
    }
    const fX = -Math.sin(this.camYaw), fZ = -Math.cos(this.camYaw), rX = Math.cos(this.camYaw), rZ = -Math.sin(this.camYaw);
    const dx = fX * my + rX * mx, dz = fZ * my + rZ * mx;
    const len = Math.hypot(dx, dz);
    const maxSp = (this.flying ? (sprint ? 30 : 18) : (sprint ? 11.5 : 7.2)) * this.speedMul;
    const acc = this.onGround ? 12 : this.flying ? 9 : 4;
    vel.x = damp(vel.x, dx * maxSp, acc, dt); vel.z = damp(vel.z, dz * maxSp, acc, dt);
    const prevYaw = this.yaw;
    if (len > 0.05) this.yaw = angleLerp(this.yaw, Math.atan2(dx, dz), 1 - Math.exp(-12 * dt));
    let dyaw = this.yaw - prevYaw;
    if (dyaw > Math.PI) dyaw -= Math.PI * 2; else if (dyaw < -Math.PI) dyaw += Math.PI * 2;
    this.turnRate = damp(this.turnRate, dt > 0 ? dyaw / dt : 0, 6, dt);
    if (jump && this.onGround) { vel.y = 8.8; this.onGround = false; audio.sfx.jump(); }

    let nx = pos.x + vel.x * dt, nz = pos.z + vel.z * dt;
    if (!this.flying || pos.y < world.groundAt(nx, nz) + OBSTACLE_CLEARANCE) {
      [nx, nz] = world.resolve(nx, nz, 0.38, this.extraColliders);
    }
    const LIM = -0.85;
    if (world.heightAt(nx, nz) < LIM) {
      if (world.heightAt(nx, pos.z) >= LIM) nz = pos.z;
      else if (world.heightAt(pos.x, nz) >= LIM) nx = pos.x;
      else { nx = pos.x; nz = pos.z; }
    }
    pos.x = nx; pos.z = nz;

    const g = world.groundAt(pos.x, pos.z);
    if (this.flying) {
      const floor = g + FLIGHT_CLEARANCE, ceiling = Math.max(floor, FLIGHT_CEILING);
      vel.y = damp(vel.y, climb * 10, 10, dt);
      const nextY = pos.y + vel.y * dt;
      pos.y = clamp(nextY, floor, ceiling);
      if (pos.y !== nextY) vel.y = 0;
    } else if (this.onGround) {
      if (pos.y - g > 0.75) this.onGround = false;
      else { pos.y = g; vel.y = 0; }
    }
    if (!this.onGround && !this.flying) {
      vel.y -= 25 * dt; pos.y += vel.y * dt;
      if (pos.y <= g) { pos.y = g; vel.y = 0; this.onGround = true; audio.sfx.land(); }
    }
    this.speed = Math.hypot(vel.x, vel.z);
    if (this.onGround && this.speed > 1) {
      this.stepT += this.speed * dt;
      if (this.stepT > 2.3) { this.stepT = 0; audio.sfx.step(world.heightAt(pos.x, pos.z) < 0.05); }
    }
    this.syncVisual(dt);
  }

  syncVisual(dt) {
    this.visY = this.onGround && dt > 0 ? damp(this.visY, this.pos.y, 22, dt) : this.pos.y;
    const gch = this.char.group;
    gch.position.set(this.pos.x, this.visY, this.pos.z);
    gch.rotation.y = this.yaw;
    gch.rotation.x = damp(gch.rotation.x, 0, 10, dt);
    this.char.update(dt, this.speed, this.onGround, {
      flying: this.flying, climb: this.vel.y, turn: this.turnRate,
    });
  }

  updateCamera(dt, camera, instant = false) {
    const world = this.game.world;
    this._camH = damp(this._camH, this.flying ? 1.05 : 1.45, 4, Math.max(dt, 0.016));
    _v.set(this.pos.x, this.visY + this._camH * this.char.scale, this.pos.z);
    if (instant) this.camTarget.copy(_v); else this.camTarget.lerp(_v, 1 - Math.exp(-14 * dt));
    const cp = Math.cos(this.camPitch);
    _d.set(Math.sin(this.camYaw) * cp, Math.sin(this.camPitch), Math.cos(this.camYaw) * cp);
    const distance = this.camDist + (this.flying ? 3 : 0);
    // keep the view clear of hills
    let k = 1;
    for (const s of [0.3, 0.55, 0.8, 1]) {
      const px = this.camTarget.x + _d.x * distance * s, pz = this.camTarget.z + _d.z * distance * s;
      const py = this.camTarget.y + _d.y * distance * s;
      if (py < Math.max(world.groundAt(px, pz), 0) + 0.45) { k = Math.max(0.22, s - 0.25); break; }
    }
    this._distK = instant ? k : damp(this._distK, k, k < this._distK ? 14 : 3, dt);
    _v.copy(this.camTarget).addScaledVector(_d, distance * this._distK);
    const gy = Math.max(world.groundAt(_v.x, _v.z), 0) + 0.6;
    if (_v.y < gy) _v.y = gy;
    if (instant) camera.position.copy(_v); else camera.position.lerp(_v, 1 - Math.exp(-12 * dt));
    camera.lookAt(this.camTarget);
  }
}
