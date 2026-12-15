class DragPhysics {
  constructor() {
    this.raceMode = '201M'; // '201M' | '800M' | 'SUNMORI'
    this.rivalLevel = 1;    // 0: Pemula | 1: Sunmori KT | 2: Raja Liaran
    this.reset();
  }

  getTargetDistance() {
    if (this.raceMode === '800M') return 800;
    if (this.raceMode === 'SUNMORI') return 1500;
    return 201;
  }

  reset() {
    this.rpm = 1600;
    this.gear = 1;
    this.speedMs = 0;
    this.distance = 0;
    this.lateralX = -1.6;
    this.wheelieAngle = 0;
    this.wheelieVel = 0;
    this.backfireTimer = 0;

    this.rivalDist = 0;
    this.rivalSpeedMs = 0;

    this.phase = 'COUNTDOWN';
    this.countdownStep = 0;
    this.greenTimestamp = 0;
    this.reactionTime = null;
    this.raceTime = 0;
    this.topSpeedKmh = 0;
    this.perfectShifts = 0;

    this.inputs = {
      gas: false,
      brake: false,
      rearBrake: false,
      standing: false,
      reverse: false,
      clutch: false,
      left: false,
      right: false
    };
  }

  getEffectiveStats(bike, cfg) {
    const upgrades = cfg.upgrades || {};
    const ring = cfg.ring_size || 14;
    const hpBonus = (upgrades.boreup || 0) * 2.2 + (upgrades.ecu || 0) * 1.6 + (upgrades.exhaust || 0) * 1.8;
    const rpmBonus = (upgrades.ecu || 0) * 450 + (upgrades.cvt || 0) * 300;
    const weightReduce = (upgrades.exhaust || 0) * 1.5 + (ring === 17 ? 4.0 : 0);

    const topSpeedMult = ring === 17 ? 1.07 : (ring === 12 ? 0.96 : 1.0);
    const launchMult = ring === 12 ? 1.08 : (ring === 14 ? 1.04 : 0.99);

    return {
      hp: bike.stats.base_hp + hpBonus,
      maxRpm: bike.stats.max_rpm + rpmBonus,
      weight: Math.max(74, bike.stats.weight_kg - weightReduce),
      peakTorqueRpm: (bike.stats.peak_torque_rpm || 8800) + (upgrades.cvt || 0) * 250,
      cvtEngage: (bike.stats.cvt_engagement_rpm || 4200) + (upgrades.cvt || 0) * 350,
      sweetSpot: bike.stats.shift_sweet_spot || [11200, 12600],
      topSpeedMult,
      launchMult
    };
  }

  shiftUp(bike, cfg, onBanner, audio) {
    if (bike.transmission !== 'kopling_manual') return;
    const maxGears = bike.gears || 6;
    if (this.gear >= maxGears) return;

    const stats = this.getEffectiveStats(bike, cfg);
    const [minSweet, maxSweet] = stats.sweetSpot;

    if (this.rpm >= minSweet && this.rpm <= maxSweet && this.phase === 'RACING') {
      this.perfectShifts += 1;
      this.speedMs += 2.6;
      this.wheelieVel += 0.38;
      this.backfireTimer = 0.25;
      if (audio) audio.triggerBackfire();
      if (onBanner) onBanner('PERFECT SHIFT! +POWER BOOST');
    }

    this.gear += 1;
    this.rpm = Math.max(4200, this.rpm * 0.72);
  }

  shiftDown(bike) {
    if (bike.transmission !== 'kopling_manual') return;
    if (this.gear <= 1) return;
    this.gear -= 1;
    this.rpm = Math.min(13500, this.rpm * 1.28);
    this.backfireTimer = 0.16;
  }

  step(dt, bike, cfg, callbacks) {
    const stats = this.getEffectiveStats(bike, cfg);
    const isMatic = bike.transmission === 'matic_cvt';
    const targetDist = this.getTargetDistance();

    if (this.backfireTimer > 0) this.backfireTimer = Math.max(0, this.backfireTimer - dt);

    if (this.phase === 'COUNTDOWN') {
      if (this.inputs.gas) {
        const revCeiling = isMatic ? stats.cvtEngage - 200 : (this.inputs.clutch ? stats.maxRpm * 0.88 : 3800);
        this.rpm += (revCeiling - this.rpm) * Math.min(1, dt * 11);
      } else {
        this.rpm += (1600 - this.rpm) * Math.min(1, dt * 8);
      }

      if (this.raceMode !== 'SUNMORI' && isMatic && this.inputs.gas && this.countdownStep >= 2 && this.rpm > stats.cvtEngage - 260) {
        this.phase = 'JUMP_START';
        if (callbacks.onJumpStart) callbacks.onJumpStart();
      }
      return;
    }

    if (this.phase === 'RACING') {
      this.raceTime += dt;

      if (this.reactionTime === null && (this.inputs.gas || this.speedMs > 0.5)) {
        this.reactionTime = Math.max(0.015, (performance.now() - this.greenTimestamp) / 1000);
      }

      // Kecepatan AI Rival sesuai level (0: Pemula, 1: Sunmori KT, 2: Raja Liaran)
      const levelMult = this.rivalLevel === 0 ? 0.88 : (this.rivalLevel === 2 ? 1.13 : 1.0);
      const sunmoriCruising = this.raceMode === 'SUNMORI' ? 0.78 : 1.0;
      const rivalTargetMs = (stats.hp / stats.weight) * 232 * levelMult * sunmoriCruising;
      const rivalAccel = (11.2 + stats.hp * 0.15) * levelMult;

      if (this.rivalSpeedMs < rivalTargetMs) {
        this.rivalSpeedMs += rivalAccel * dt * (1 - this.rivalSpeedMs / (rivalTargetMs * 1.25));
      }
      this.rivalDist += this.rivalSpeedMs * dt;

      const powerToWeight = stats.hp / stats.weight;
      let driveForce = 0;

      if (isMatic) {
        if (this.inputs.gas) {
          const speedRatio = Math.min(1, this.speedMs / (powerToWeight * 245 * stats.topSpeedMult));
          const targetRpm = stats.cvtEngage + (stats.peakTorqueRpm - stats.cvtEngage) * Math.min(1, speedRatio * 2.2) +
                            (stats.maxRpm - stats.peakTorqueRpm) * Math.max(0, (speedRatio - 0.55) * 2.2);
          this.rpm += (targetRpm - this.rpm) * Math.min(1, dt * 9);

          if (this.rpm >= stats.cvtEngage) {
            const torqueCurve = 1.15 - Math.abs(this.rpm - stats.peakTorqueRpm) / stats.maxRpm;
            driveForce = powerToWeight * 78 * stats.launchMult * Math.max(0.45, torqueCurve);
          }
        } else {
          if (this.rpm > 8500) this.backfireTimer = 0.14;
          this.rpm += (1650 + this.speedMs * 95 - this.rpm) * Math.min(1, dt * 6);
        }
      } else {
        const gearRatios = [0, 3.2, 2.35, 1.82, 1.46, 1.22, 1.04];
        const gRatio = gearRatios[this.gear] || 1.04;

        if (this.inputs.clutch) {
          const target = this.inputs.gas ? stats.maxRpm * 0.96 : 1600;
          this.rpm += (target - this.rpm) * Math.min(1, dt * 12);
        } else {
          const wheelRpm = 1600 + (this.speedMs / stats.topSpeedMult) * 145 * gRatio;
          if (this.inputs.gas) {
            this.rpm = Math.min(stats.maxRpm, Math.max(wheelRpm, this.rpm + 4800 * dt));
            const efficiency = 1.22 - Math.abs(this.rpm - stats.peakTorqueRpm) / stats.maxRpm;
            driveForce = powerToWeight * 68 * stats.launchMult * gRatio * 0.52 * Math.max(0.4, efficiency);
          } else {
            this.rpm += (wheelRpm - this.rpm) * Math.min(1, dt * 7);
          }
        }
      }

      if (this.rpm / stats.maxRpm > 0.95 && this.inputs.gas) {
        this.backfireTimer = 0.08;
      }

      const aeroDrag = (0.011 / stats.topSpeedMult) * this.speedMs * this.speedMs;
      let brakeForce = 0;
      if (this.inputs.brake) brakeForce += 26;
      if (this.inputs.rearBrake) brakeForce += 16;

      if (this.inputs.reverse && this.speedMs <= 0.5) {
        this.speedMs = Math.max(-6, this.speedMs - 10 * dt);
      } else {
        this.speedMs = Math.max(0, this.speedMs + (driveForce - aeroDrag - brakeForce) * dt);
      }

      this.distance += this.speedMs * dt;
      const kmh = this.speedMs * 3.6;
      if (kmh > this.topSpeedKmh) this.topSpeedKmh = kmh;

      const steerDir = (this.inputs.right ? 1 : 0) - (this.inputs.left ? 1 : 0);
      const maxRight = this.raceMode === 'SUNMORI' ? 3.8 : -0.35;
      this.lateralX = Math.max(-4.2, Math.min(maxRight, this.lateralX + steerDir * 4.5 * dt));

      const targetWheelie = this.inputs.standing && this.speedMs > 2.5
        ? 0.36
        : (this.inputs.gas && this.speedMs < 14 ? 0.09 : 0);
      const rearBrakeDamp = this.inputs.rearBrake ? 0.02 : targetWheelie;
      this.wheelieVel += (rearBrakeDamp - this.wheelieAngle) * 18 * dt;
      this.wheelieVel *= Math.pow(0.15, dt);
      this.wheelieAngle = Math.max(0, Math.min(0.46, this.wheelieAngle + this.wheelieVel * dt));

      if (this.distance >= targetDist) {
        this.phase = 'FINISHED';
        const rivalTime = this.rivalDist >= targetDist
          ? this.raceTime - (this.rivalDist - targetDist) / Math.max(10, this.rivalSpeedMs)
          : this.raceTime + (targetDist - this.rivalDist) / Math.max(10, this.rivalSpeedMs);
        if (callbacks.onFinish) {
          callbacks.onFinish({
            playerTime: this.raceTime,
            rivalTime,
            reactionTime: this.reactionTime || 0.18,
            topSpeed: this.topSpeedKmh,
            won: this.raceMode === 'SUNMORI' ? true : this.raceTime <= rivalTime,
            targetDist
          });
        }
      }
    }
  }
}

window.DragPhysics = DragPhysics;
