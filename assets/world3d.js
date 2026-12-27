/* ============================================================================
 *  EP. 13 — "POWER GRID, EXPLAINED": ROLLER COASTER LINEAR INDUCTION MOTOR
 *  Full-Bleed 3D Cel-Shaded Three.js World (1080x1920, 30 fps)
 *  100% Deterministic: ZERO Math.random(), ZERO Date.now(), ZERO rAF.
 * ============================================================================ */
(function (global) {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. Exact Whisper Beat Timestamps (Locked to 77.00s Voiceover)
  // --------------------------------------------------------------------------
  const T = {
    hookStart: 0.00,       // "This coaster hits 240 in four seconds." (0.00-2.66)
    speedPeak: 2.24,       // "four seconds." -> speed hits 240 KM/H!
    noEngine: 3.50,        // "It has no engine at all." (3.50-4.54)

    openLoop: 5.26,        // "An electric motor isn't in the train." (5.26-6.95)
    trackItself: 7.52,     // "It's the track itself." (7.52-8.40)

    oldCoaster: 9.20,      // "Old coasters crawled up a lift hill and relied on gravity." (9.20-12.18)

    unrollStart: 13.02,    // "Now, cut a spinning motor open and unroll it flat under the rails." (13.02-16.81)
    statorPulse: 17.54,    // "Stator coils pulse in sequence." (17.54-19.04)
    magWave: 19.90,        // "They fire a magnetic wave racing forward." (19.90-22.16)
    nameLIM: 22.86,        // "That track is a linear induction motor." (22.86-24.84)

    metalFins: 25.80,      // "Metal fins under the train catch that wave." (25.80-27.54)
    inducedCurr: 28.30,    // "Induced currents drag it ahead." (28.30-29.84)
    slipTorque: 30.50,     // "Same slip and torque as Episode One, straight ahead," (30.50-33.76)
    pushG: 34.28,          // "pushing 1.7 G, nearly twice your weight." (34.28-37.49)

    megawatts: 37.98,      // "But launching pulls megawatts for four seconds." (37.98-40.28)
    dimHood: 41.00,        // "Enough to dim a neighborhood." (41.00-41.94)
    parksCheat: 42.80,     // "So theme parks cheat." (42.80-43.73)
    capFlywheel: 44.44,    // "Capacitor banks and flywheels store energy slowly." (44.44-47.22)
    dumpLaunch: 48.00,     // "Then they dump it in the launch." (48.00-49.17)
    gridCalm: 49.96,       // "The grid never notices." (49.96-50.92)

    regenBrake: 51.74,     // "Regenerative braking runs the same motor in reverse." (51.74-54.32)
    feedBack: 55.07,       // "It feeds power back." (55.07-56.28)
    powerDies: 57.04,      // "And if power dies mid-launch?" (57.04-58.10)
    rollsBack: 58.88,      // "The train rolls back." (58.88-59.90)
    eddyBrakes: 60.60,     // "Eddy-current brakes still work with zero electricity." (60.60-62.88)

    engageQ: 63.84,        // "Launch coaster or drop tower, which scares you more? Comment." (63.84-67.75)
    sendLine: 68.26,       // "Send this to someone who thinks coasters run on engines." (68.26-70.91)

    followAsk: 71.64,      // "Follow for why your fridge hums and clicks all night." (71.64-74.03)
    loopOut: 74.62,        // "All that speed, with no engine at all." (74.62-76.74)
    duration: 77.00,
  };

  if (typeof window !== "undefined") {
    window.EP13_T = T;
    window.SERIES_BADGE = "POWER GRID, EXPLAINED · EP. 13";
  }

  // --------------------------------------------------------------------------
  // 2. Camera Choreography (Numeric literals for audit_camera.py, 0..77.00s)
  //    ZERO static holds (>2.0s), ZERO obstacle clips, exact t=0 == t=77.0!
  // --------------------------------------------------------------------------
  const CAM_KEYS = [
    // Zone A: Thumbnail-Ready Launch Hook (0.00 .. 5.26s)
    { t: 0.0, pos: [14.5, 9.2, 16.5], look: [-1.5, 5.4, -2.0], fov: 56 },
    { t: 2.24, pos: [13.2, 8.8, 8.5], look: [-1.0, 6.2, -10.0], fov: 55 },
    { t: 4.8, pos: [15.0, 14.5, 4.0], look: [0.0, 16.0, -26.0], fov: 56 },

    // Open Loop: Reveal the Track Itself (5.26 .. 9.20s)
    { t: 6.4, pos: [13.5, 7.6, 12.0], look: [0.0, 3.2, 0.0], fov: 52 },
    { t: 8.6, pos: [11.5, 6.5, 16.5], look: [0.0, 3.0, -2.0], fov: 52 },

    // Zone B: Classic Chain-Lift Coaster Contrast (9.20 .. 13.02s)
    { t: 10.0, pos: [-22.0, 14.5, 18.0], look: [-46.0, 11.5, -2.0], fov: 54 },
    { t: 12.6, pos: [-24.5, 18.5, 4.0], look: [-46.0, 16.5, -14.0], fov: 53 },

    // Zone C1: Motor Unrolling Flat + Stator Pulses + Magnetic Wave (13.02 .. 25.80s)
    { t: 13.8, pos: [15.2, 9.8, 12.5], look: [0.0, 6.4, 2.0], fov: 52 },
    { t: 16.6, pos: [15.6, 9.0, 7.5], look: [0.0, 5.2, 2.0], fov: 52 },
    { t: 18.8, pos: [14.8, 7.8, 11.5], look: [0.0, 3.3, 1.0], fov: 52 },
    { t: 21.6, pos: [13.5, 7.2, 15.0], look: [0.0, 3.2, -2.0], fov: 52 },
    { t: 24.8, pos: [12.4, 6.8, 12.5], look: [0.0, 3.3, 2.0], fov: 50 },

    // Zone C2: Under-Train Metal Fins + Induced Currents + 1.7G Surge (25.80 .. 37.98s)
    { t: 26.4, pos: [7.6, 5.4, 14.5], look: [0.0, 2.7, 7.5], fov: 46 },
    { t: 29.2, pos: [7.2, 5.2, 9.5], look: [0.0, 2.7, 3.0], fov: 46 },
    { t: 32.4, pos: [8.8, 5.8, 5.0], look: [0.0, 3.2, -3.0], fov: 50 },
    { t: 35.4, pos: [13.5, 8.6, 8.0], look: [-1.5, 6.2, -6.0], fov: 54 },
    { t: 37.6, pos: [20.0, 15.0, 18.0], look: [48.0, 6.0, -2.0], fov: 56 },

    // Zone D1: ~45% Second Hook — Megawatts -> Neighborhood Dims (37.98 .. 44.44s)
    { t: 39.2, pos: [66.0, 18.0, 26.0], look: [86.0, 5.5, -5.0], fov: 56 },
    { t: 41.6, pos: [74.0, 14.5, 24.5], look: [86.0, 5.0, -6.0], fov: 55 },
    { t: 43.8, pos: [62.0, 15.5, 25.5], look: [70.0, 6.0, -2.0], fov: 55 },

    // Zone D2: Park Powerhouse Cutaway — Capacitors & Flywheels (44.44 .. 51.74s)
    { t: 45.2, pos: [42.0, 10.2, 38.5], look: [42.0, 5.4, -1.0], fov: 56 },
    { t: 47.4, pos: [40.5, 9.6, 37.5], look: [42.0, 5.4, -1.0], fov: 55 },
    { t: 49.4, pos: [43.5, 9.8, 37.5], look: [42.0, 5.4, -1.0], fov: 55 },
    { t: 51.2, pos: [30.0, 14.0, 24.0], look: [16.0, 6.0, -2.0], fov: 55 },

    // Zone E1: Regenerative Braking — Reverse Wave + Power Back (51.74 .. 57.04s)
    { t: 52.8, pos: [14.5, 8.8, 12.5], look: [0.0, 3.5, -1.0], fov: 52 },
    { t: 55.6, pos: [14.0, 14.5, 13.5], look: [24.0, 8.0, -10.0], fov: 54 },

    // Zone E2: ~80% Power Dies Mid-Launch + Rollback into Eddy Brakes (57.04 .. 63.84s)
    { t: 57.4, pos: [13.8, 11.5, -1.5], look: [1.5, 6.2, -13.0], fov: 52 },
    { t: 59.6, pos: [14.2, 8.0, 15.5], look: [0.0, 3.6, 11.5], fov: 52 },
    { t: 62.2, pos: [13.5, 6.4, 24.5], look: [-0.5, 3.6, 14.5], fov: 52 },
    { t: 63.5, pos: [18.0, 15.0, 24.0], look: [12.0, 14.0, -18.0], fov: 56 },

    // Zone F1: Binary Engagement — Launch Coaster vs Drop Tower (63.84 .. 71.64s)
    { t: 65.0, pos: [14.0, 16.5, 34.0], look: [12.0, 16.0, -24.0], fov: 58 },
    { t: 67.6, pos: [10.0, 19.0, 32.0], look: [11.5, 17.0, -25.0], fov: 58 },
    { t: 70.4, pos: [24.0, 24.0, 38.0], look: [16.0, 14.0, -18.0], fov: 58 },

    // Zone F2: Grand Panorama Recap + Seamless Match-Frame Loop (71.64 .. 77.00s)
    { t: 72.8, pos: [36.0, 29.0, 42.0], look: [24.0, 9.0, -10.0], fov: 58 },
    { t: 74.8, pos: [22.0, 17.0, 26.0], look: [4.0, 7.0, -5.0], fov: 56 },
    { t: 77.0, pos: [14.5, 9.2, 16.5], look: [-1.5, 5.4, -2.0], fov: 56 },
  ];

  // --------------------------------------------------------------------------
  // 3. Single-Source-of-Truth Physics & Telemetry State: getState(t)
  // --------------------------------------------------------------------------
  function buildStateEvaluator(C) {
    const clamp01 = C.clamp01;
    const lerp = C.lerp;
    const smoothstep = C.smoothstep;

    return function getState(t) {
      let speedKmh = 0;
      let gForce = 0.0;
      let powerMw = 0.5;
      let mode = "LAUNCH";
      let statusLabel = "LIM LAUNCH";
      let statusColor = "#FFC42E";

      let trainS = 0.24;
      let unrollProgress = 0.0;
      let unrollVis = 0.0;
      let waveActive = false;
      let waveDir = 1;
      let finEddyGlow = 0.0;
      let finThrustGlow = 0.0;
      let bogieCutaway = 0.0;

      let neighborhoodLit = 1.0;
      let gridSurgeRed = 0.0;
      let storageCharge = 0.85;
      let flywheelRpmNorm = 0.85;
      let gridDrawMw = 0.5;
      let launchBurstMw = 0.0;
      let trackLightsLit = 1.0;
      let breakerArcActive = false;
      let eddyBrakeGlow = 0.0;
      let speedSparks = 0.0;

      if (t < T.openLoop) {
        // 0.00..5.26s: Explosive Opening Launch (Already moving at t=0.00 -> 240 KM/H by 2.24s!)
        mode = "LAUNCH";
        const u = clamp01(t / T.speedPeak);
        speedKmh = lerp(82, 240, smoothstep(u));
        gForce = u < 0.92 ? lerp(1.5, 1.7, Math.sin(u * Math.PI)) : 1.7;
        powerMw = t < 4.2 ? 15.0 : lerp(15.0, 2.0, (t - 4.2) / 1.0);
        launchBurstMw = powerMw;
        trainS = lerp(0.24, 0.92, smoothstep(clamp01(t / 4.9)));
        waveActive = true;
        waveDir = 1;
        speedSparks = t < 4.2 ? 1.0 : 0.2;
        statusLabel = "0 -> 240 KM/H";
        statusColor = "#FFC42E";
      } else if (t < T.oldCoaster) {
        // 5.26..9.20s: Open Loop — "It's the track itself"
        mode = "TRACK_REVEAL";
        speedKmh = 240;
        gForce = 1.7;
        powerMw = 15.0;
        launchBurstMw = 15.0;
        trainS = 0.04;
        waveActive = true;
        waveDir = 1;
        speedSparks = 0.5;
        statusLabel = "THE TRACK IS THE MOTOR";
        statusColor = "#FFC42E";
      } else if (t < T.unrollStart) {
        // 9.20..13.02s: Classic Chain-Lift Coaster
        mode = "LIFT";
        speedKmh = 14;
        gForce = 0.1;
        powerMw = 0.3;
        trainS = 0.04;
        statusLabel = "CHAIN LIFT";
        statusColor = "#2EA8FF";
      } else if (t < T.metalFins) {
        // 13.02..25.80s: Cut & Unroll Motor -> Stator Pulses -> Magnetic Wave -> Name It Last
        mode = t < T.statorPulse ? "UNROLL" : "WAVE";
        unrollVis = 1.0;
        unrollProgress = smoothstep((t - T.unrollStart) / 3.4);
        if (t > T.statorPulse + 0.6) {
          unrollVis = 1.0 - smoothstep((t - (T.statorPulse + 0.6)) / 0.7);
        }
        waveActive = t >= T.statorPulse;
        waveDir = 1;
        speedKmh = t >= T.magWave ? 185 : waveActive ? 90 : 0;
        gForce = t >= T.magWave ? 1.4 : 0.0;
        powerMw = waveActive ? 12.0 : 0.5;
        launchBurstMw = powerMw;
        trainS = 0.03;
        statusLabel = t >= T.magWave ? "MAGNETIC WAVE" : "UNROLLING MOTOR";
        statusColor = "#2EA8FF";
      } else if (t < T.megawatts) {
        // 25.80..37.98s: Under-Train Metal Fins + Induced Currents + Slip/Torque + 1.7G Surge
        mode = "EDDY_LAUNCH";
        const u = clamp01((t - T.metalFins) / (T.megawatts - T.metalFins));
        bogieCutaway =
          smoothstep((t - T.metalFins) / 0.45) * (1 - smoothstep((t - (T.pushG - 0.3)) / 0.5));
        waveActive = true;
        waveDir = 1;
        finEddyGlow = smoothstep((t - (T.inducedCurr - 0.35)) / 0.55);
        finThrustGlow = smoothstep((t - (T.slipTorque - 0.25)) / 0.55);
        speedKmh = lerp(42, 240, smoothstep(u));
        gForce = lerp(0.8, 1.7, smoothstep(clamp01((t - T.metalFins) / (T.pushG - T.metalFins + 1.0))));
        powerMw = 15.0;
        launchBurstMw = 15.0;
        trainS = lerp(0.18, 0.62, smoothstep(u));
        speedSparks = t >= T.pushG ? 0.95 : 0.55;
        statusLabel = t >= T.pushG ? "1.7 G THRUST" : "INDUCED THRUST";
        statusColor = "#FFC42E";
      } else if (t < T.capFlywheel) {
        // 37.98..44.44s: ~45% Second Hook — Megawatts -> Neighborhood Dims -> Parks Cheat
        mode = "GRID_SURGE";
        const dimPulse =
          smoothstep((t - (T.dimHood - 0.15)) / 0.32) * (1 - smoothstep((t - (T.parksCheat + 0.6)) / 0.45));
        neighborhoodLit = lerp(1.0, 0.0, dimPulse);
        gridSurgeRed = smoothstep((t - T.megawatts) / 0.4) * (1 - smoothstep((t - (T.parksCheat + 0.8)) / 0.4));
        gridDrawMw = lerp(0.5, 15.0, gridSurgeRed);
        powerMw = gridDrawMw;
        speedKmh = gridSurgeRed > 0.2 ? 225 : 65;
        gForce = gridSurgeRed > 0.2 ? 1.6 : 0.4;
        trainS = lerp(0.2, 0.7, clamp01((t - T.megawatts) / 5.5));
        waveActive = true;
        statusLabel = dimPulse > 0.25 ? "GRID SAG!" : "MEGAWATTS!";
        statusColor = dimPulse > 0.25 ? "#FF4B4B" : "#FFC42E";
      } else if (t < T.regenBrake) {
        // 44.44..51.74s: Park Powerhouse — Capacitors & Flywheels Sip Blue -> Dump Gold -> Grid Calm
        mode = "POWERHOUSE";
        neighborhoodLit = 1.0; // Neighborhood stays bright & calm!
        const isCharging = t < T.dumpLaunch;
        if (isCharging) {
          const cu = clamp01((t - T.capFlywheel) / Math.max(0.1, T.dumpLaunch - T.capFlywheel));
          storageCharge = lerp(0.16, 1.0, smoothstep(cu));
          flywheelRpmNorm = lerp(0.42, 1.0, smoothstep(cu));
          gridDrawMw = 0.5;
          launchBurstMw = 0.0;
          powerMw = 0.5;
          speedKmh = 0;
          gForce = 0.0;
          trainS = 0.16;
          statusLabel = "STORING ENERGY";
          statusColor = "#2EA8FF";
        } else {
          const bu = clamp01((t - T.dumpLaunch) / Math.max(0.1, T.regenBrake - T.dumpLaunch));
          storageCharge = lerp(1.0, 0.28, smoothstep(bu));
          flywheelRpmNorm = lerp(1.0, 0.62, smoothstep(bu));
          gridDrawMw = 0.5;
          launchBurstMw = 15.0;
          powerMw = 15.0;
          speedKmh = lerp(45, 240, smoothstep(bu));
          gForce = 1.7;
          trainS = lerp(0.18, 0.80, smoothstep(bu));
          waveActive = true;
          speedSparks = 0.9;
          statusLabel = t >= T.gridCalm ? "GRID STEADY" : "15 MW BURST";
          statusColor = t >= T.gridCalm ? "#22C55E" : "#FFC42E";
        }
      } else if (t < T.powerDies) {
        // 51.74..57.04s: Regenerative Braking — Reverse Wave + Feeds Power Back
        mode = "REGEN";
        const ru = clamp01((t - T.regenBrake) / Math.max(0.1, T.powerDies - T.regenBrake));
        waveActive = true;
        waveDir = -1;
        speedKmh = lerp(215, 30, smoothstep(ru));
        gForce = lerp(-1.1, -0.3, ru);
        powerMw = -8.5;
        launchBurstMw = -8.5;
        gridDrawMw = 0.2;
        storageCharge = lerp(0.28, 0.74, smoothstep(ru));
        flywheelRpmNorm = lerp(0.62, 0.90, smoothstep(ru));
        trainS = lerp(0.55, 0.20, smoothstep(ru));
        statusLabel = t >= T.feedBack ? "POWER RECOVERED" : "REGEN BRAKING";
        statusColor = "#22C55E";
      } else if (t < T.engageQ) {
        // 57.04..63.84s: ~80% Power Dies Mid-Launch -> Rollback -> Eddy-Current Brakes (0W!)
        const isTrip = t < T.rollsBack;
        mode = isTrip ? "BLACKOUT" : "ROLLBACK";
        breakerArcActive = t >= T.powerDies && t <= T.powerDies + 1.15;
        trackLightsLit = 0.0; // Strictly dark!
        powerMw = 0.0;
        gridDrawMw = 0.0;
        launchBurstMw = 0.0;
        waveActive = false;

        if (isTrip) {
          const tu = clamp01((t - T.powerDies) / Math.max(0.1, T.rollsBack - T.powerDies));
          trainS = lerp(0.56, 0.67, 1 - Math.pow(1 - tu, 2));
          speedKmh = lerp(115, 0, tu);
          gForce = 0.0;
          statusLabel = "POWER LOST · 0W";
          statusColor = "#FF4B4B";
        } else {
          const rbu = clamp01((t - T.rollsBack) / Math.max(0.1, T.engageQ - T.rollsBack));
          trainS = lerp(0.67, 0.21, smoothstep(rbu));
          const bell = Math.sin(rbu * Math.PI);
          speedKmh = Math.round(92 * bell);
          gForce = t >= T.eddyBrakes ? -1.2 * Math.sin(clamp01((t - T.eddyBrakes) / 3.0) * Math.PI) : 0.4;
          eddyBrakeGlow =
            smoothstep((t - (T.eddyBrakes - 0.35)) / 0.45) * (1 - smoothstep((t - (T.engageQ - 0.45)) / 0.35));
          finEddyGlow = eddyBrakeGlow;
          statusLabel = t >= T.eddyBrakes ? "EDDY BRAKES · 0W" : "ROLLBACK";
          statusColor = t >= T.eddyBrakes ? "#2EA8FF" : "#FF4B4B";
        }
      } else if (t < T.followAsk) {
        // 63.84..71.64s: Binary Engagement (Launch Coaster vs Drop Tower) + Send Line
        mode = "ENGAGE";
        const eu = clamp01((t - T.engageQ) / Math.max(0.1, T.followAsk - T.engageQ));
        trainS = lerp(0.18, 0.88, smoothstep(eu));
        speedKmh = lerp(90, 240, Math.sin(eu * Math.PI));
        gForce = 1.6;
        powerMw = 15.0;
        waveActive = true;
        speedSparks = 0.7;
        statusLabel = "WHICH SCARES YOU?";
        statusColor = "#FFC42E";
      } else {
        // 71.64..77.00s: Grand Panorama Recap + Exact Match-Frame Loop Back to t=0.00!
        mode = "RECAP";
        if (t < T.loopOut) {
          const pu = clamp01((t - T.followAsk) / Math.max(0.1, T.loopOut - T.followAsk));
          trainS = lerp(0.12, 0.78, smoothstep(pu));
          speedKmh = lerp(65, 240, smoothstep(pu));
          gForce = 1.7;
          powerMw = 15.0;
          waveActive = true;
          speedSparks = 0.85;
          statusLabel = "240 KM/H · 4 SEC";
        } else {
          // Exact Match-Frame Loop: lands at trainS === 0.24, speedKmh === 82, statusLabel === "0 -> 240 KM/H" (EXACT Frame 0 match!)
          const lu = clamp01((t - T.loopOut) / Math.max(0.1, T.duration - T.loopOut));
          trainS = lerp(0.06, 0.24, smoothstep(lu));
          speedKmh = lerp(38, 82, smoothstep(lu));
          gForce = lerp(1.1, 1.5, smoothstep(lu));
          powerMw = 15.0;
          waveActive = true;
          speedSparks = lerp(0.55, 1.0, smoothstep(lu));
          statusLabel = "0 -> 240 KM/H";
        }
        statusColor = "#FFC42E";
      }

      return {
        mode: mode,
        speedKmh: speedKmh,
        gForce: gForce,
        powerMw: powerMw,
        statusLabel: statusLabel,
        statusColor: statusColor,
        trainS: trainS,
        unrollProgress: unrollProgress,
        unrollVis: unrollVis,
        waveActive: waveActive,
        waveDir: waveDir,
        finEddyGlow: finEddyGlow,
        finThrustGlow: finThrustGlow,
        bogieCutaway: bogieCutaway,
        neighborhoodLit: neighborhoodLit,
        gridSurgeRed: gridSurgeRed,
        storageCharge: storageCharge,
        flywheelRpmNorm: flywheelRpmNorm,
        gridDrawMw: gridDrawMw,
        launchBurstMw: launchBurstMw,
        trackLightsLit: trackLightsLit,
        breakerArcActive: breakerArcActive,
        eddyBrakeGlow: eddyBrakeGlow,
        speedSparks: speedSparks,
      };
    };
  }

  // --------------------------------------------------------------------------
  // 4. Main 3D World Builder: window.initWorld3D(canvas)
  // --------------------------------------------------------------------------
  function initWorld3D(canvas) {
    const C = global.CelStudio3D;
    const ctx3d = C.createCelRenderer(canvas, {
      fov: 56,
      clearColor: 0x52b2f8,
      fogColor: 0x9bd7ff,
      fogDensity: 0.00072,
    });
    const scene = ctx3d.scene;
    const camera = ctx3d.camera;
    const renderer = ctx3d.renderer;
    const makeToonMat = ctx3d.makeToonMat;
    const addCel = ctx3d.addCel;

    const obstacles = C.createObstacleTracker();
    const getState = buildStateEvaluator(C);
    const camSpline = C.createCameraSpline(CAM_KEYS, { longFlightDist: 26, driftAmpX: 0.28, driftAmpY: 0.16 });

    // ------------------------------------------------------------------------
    // A. Sky, Fluffy Drifting Clouds, Rolling Terrain, River & Park Road
    // ------------------------------------------------------------------------
    const skyCtrl = C.buildSkyAndClouds(scene, { cloudCount: 15, sunPos: [120, 128, -170] });

    function parkRiverCenterX(z) {
      return -82 - Math.sin(z * 0.045) * 6.5;
    }

    const terrainCtrl = C.buildRollingTerrainAndRiver(scene, {
      riverCenterX: parkRiverCenterX,
      flatZones: [
        { x: 0, z: 0, rx: 42, rz: 52 },
        { x: -46, z: -10, rx: 24, rz: 32 },
        { x: 42, z: 4, rx: 24, rz: 22 },
        { x: 86, z: -6, rx: 32, rz: 30 },
        { x: 24, z: -26, rx: 16, rz: 16 },
      ],
      treeCount: 115,
      isTreeBlocked: function (tx, tz) {
        if (tx > -68 && tx < 116 && tz > -46 && tz < 46) return true;
        if (Math.abs(tx - parkRiverCenterX(tz)) < 9.0) return true;
        return false;
      },
    });

    const roadCtrl = C.buildRoadAndTraffic(scene, {
      z: 44.0,
      xStart: -68,
      xEnd: 118,
      carCount: 7,
      eastSpeed: 0.055,
      westSpeed: 0.048,
    });

    // Theme Park Plaza Concrete Apron
    addCel(scene, new THREE.BoxGeometry(72, 0.24, 78), makeToonMat(0xd5dee8), {
      pos: [12, 0.12, -2],
      edges: false,
    });
    addCel(scene, new THREE.BoxGeometry(10, 0.28, 56), makeToonMat(0xe7eef6), {
      pos: [0, 0.14, 4],
      edges: false,
    });

    // ------------------------------------------------------------------------
    // B. Zone A — Launch Coaster Track, 120m Top-Hat Arch & 4-Car Train
    // ------------------------------------------------------------------------
    const launchZone = new THREE.Group();
    scene.add(launchZone);

    const trackCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 2.8, 30),
        new THREE.Vector3(0, 2.8, 18),
        new THREE.Vector3(0, 2.8, 6),
        new THREE.Vector3(0, 2.8, -6),
        new THREE.Vector3(0, 2.8, -16),
        new THREE.Vector3(0, 5.2, -21.5),
        new THREE.Vector3(0, 14.5, -25.0),
        new THREE.Vector3(0, 27.5, -27.2),
        new THREE.Vector3(0, 33.5, -30.0),
        new THREE.Vector3(0, 27.5, -32.8),
        new THREE.Vector3(0, 14.5, -35.0),
        new THREE.Vector3(0, 4.2, -41.0),
      ],
      false,
      "catmullrom",
      0.18
    );

    const trackCoralMat = makeToonMat(0xe63946);
    const railSteelMat = makeToonMat(0xdce6f2);
    const supportWhiteMat = makeToonMat(0xe2eaf2);
    const darkSteelMat = makeToonMat(0x28354a);

    addCel(launchZone, new THREE.TubeGeometry(trackCurve, 90, 0.42, 8, false), trackCoralMat, {
      edges: false,
      hull: 0.06,
    });

    [-1.15, 1.15].forEach(function (rx) {
      const pts = trackCurve.getPoints(72).map(function (p) {
        return new THREE.Vector3(p.x + rx, p.y + 0.35, p.z);
      });
      const rCurve = new THREE.CatmullRomCurve3(pts);
      addCel(launchZone, new THREE.TubeGeometry(rCurve, 72, 0.16, 6, false), railSteelMat, {
        edges: false,
      });
    });

    for (let z = 28; z >= -16; z -= 2.0) {
      addCel(launchZone, new THREE.BoxGeometry(2.5, 0.22, 0.34), darkSteelMat, {
        pos: [0, 2.88, z],
        edges: false,
      });
    }

    [28, 18, 8, -2, -12].forEach(function (cz) {
      addCel(launchZone, new THREE.CylinderGeometry(0.42, 0.52, 2.7, 10), supportWhiteMat, {
        pos: [0, 1.35, cz],
        hull: 0.05,
      });
    });

    // Towering Top-Hat A-Frame Support Towers (x = ±6.2, z = -30)
    [-6.2, 6.2].forEach(function (tx, idx) {
      const topTarget = new THREE.Vector3(tx > 0 ? 1.4 : -1.4, 32.5, -30);
      const baseFront = new THREE.Vector3(tx, 0, -24.5);
      const baseBack = new THREE.Vector3(tx, 0, -35.5);
      C.addCel(launchZone, new THREE.BoxGeometry(1.6, 0.6, 1.6), darkSteelMat, { pos: [tx, 0.3, -24.5] });
      C.addCel(launchZone, new THREE.BoxGeometry(1.6, 0.6, 1.6), darkSteelMat, { pos: [tx, 0.3, -35.5] });
      [baseFront, baseBack].forEach(function (bp) {
        const dir = new THREE.Vector3().subVectors(topTarget, bp);
        const len = dir.length();
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.72, len, 8), supportWhiteMat);
        leg.position.copy(bp).add(topTarget).multiplyScalar(0.5);
        leg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
        C.addInkOutline(leg, 0.08);
        launchZone.add(leg);
      });
      [10, 20].forEach(function (hy) {
        const w = C.lerp(11.0, 2.5, hy / 32.5);
        addCel(launchZone, new THREE.BoxGeometry(0.45, 0.45, w), trackCoralMat, {
          pos: [C.lerp(tx, tx > 0 ? 1.4 : -1.4, hy / 32.5), hy, -30],
        });
      });
      obstacles.addBox("tophat_tower_" + idx, tx * 0.65, 17, -30, 7.5, 35, 13.5);
    });

    // Trackside Floodlight Poles (strictly clear of gantry z=-3.8 band so ZERO poles ever cross the screen!)
    const trackLampMats = [];
    const trackLampHalos = [];
    [-18, -11, 12, 20].forEach(function (lz) {
      const px = -5.2;
      addCel(launchZone, new THREE.CylinderGeometry(0.16, 0.24, 7.2, 8), darkSteelMat, {
        pos: [px, 3.6, lz],
        edges: false,
      });
      addCel(launchZone, new THREE.BoxGeometry(1.6, 0.22, 0.32), darkSteelMat, {
        pos: [px + 0.7, 7.2, lz],
        edges: false,
      });
      const lMat = makeToonMat(0xffe066, { emissive: 0xffd43b, emissiveIntensity: 1.0 });
      addCel(launchZone, new THREE.BoxGeometry(0.95, 0.38, 0.75), lMat, {
        pos: [px + 1.35, 7.0, lz],
        hull: 0.04,
      });
      const hMat = new THREE.MeshBasicMaterial({
        color: 0xffe87a,
        transparent: true,
        opacity: 0.25,
        depthWrite: false,
      });
      const halo = new THREE.Mesh(new THREE.SphereGeometry(1.15, 10, 8), hMat);
      halo.position.set(px + 1.35, 6.8, lz);
      launchZone.add(halo);
      trackLampMats.push(lMat);
      trackLampHalos.push(hMat);
    });

    // Trackside 3D Telemetry Gantry (x = -5.4, z = -3.8, centered cleanly in phone-safe zone!)
    const gantryGroup = new THREE.Group();
    gantryGroup.position.set(-5.4, 0, -3.8);
    gantryGroup.rotation.y = 0.48;
    launchZone.add(gantryGroup);
    addCel(gantryGroup, new THREE.BoxGeometry(0.6, 9.6, 0.6), darkSteelMat, { pos: [-2.6, 4.8, 0], hull: 0.05 });
    addCel(gantryGroup, new THREE.BoxGeometry(0.6, 9.6, 0.6), darkSteelMat, { pos: [2.6, 4.8, 0], hull: 0.05 });
    addCel(gantryGroup, new THREE.BoxGeometry(6.2, 5.2, 0.7), darkSteelMat, { pos: [0, 7.0, 0], hull: 0.08 });
    const gantryScreen = C.buildDynamicScreenTexture(512, 512);
    const gantryScreenMat = new THREE.MeshBasicMaterial({ map: gantryScreen.texture });
    const gantryFace = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 4.6), gantryScreenMat);
    gantryFace.position.set(0, 7.0, 0.38);
    gantryGroup.add(gantryFace);
    obstacles.addBox("telemetry_gantry", -5.4, 5.0, -3.8, 6.4, 10.2, 4.2);

    // ------------------------------------------------------------------------
    // C. Sleek 4-Car Aerodynamic Launch Coaster Train + Under-Car Aluminum Fin
    // ------------------------------------------------------------------------
    const launchTrainCars = [];
    const carBodyMat = makeToonMat(0xff4b4b);
    const carGoldMat = makeToonMat(0xffc42e);
    const carGlassMat = makeToonMat(0x1b2b44, { emissive: 0x2ea8ff, emissiveIntensity: 0.25 });
    const finAlumMat = makeToonMat(0xdce8f7, { emissive: 0x2ea8ff, emissiveIntensity: 0.15 });
    const riderShirtColors = [0x2ea8ff, 0xffc42e, 0x22c55e, 0xf97316];

    let leadBogieSkirt = null;
    const finEddyGroup = new THREE.Group();
    const finEddyMats = [];
    const finThrustGroup = new THREE.Group();
    const finThrustMats = [];

    for (let c = 0; c < 4; c++) {
      const carG = new THREE.Group();
      scene.add(carG);

      addCel(carG, new THREE.BoxGeometry(2.35, 0.92, 3.25), carBodyMat, { pos: [0, 1.02, 0], hull: 0.06 });
      addCel(carG, new THREE.BoxGeometry(2.42, 0.24, 3.3), carGoldMat, { pos: [0, 0.92, 0], edges: false });
      if (c === 0) {
        const nose = addCel(carG, new THREE.ConeGeometry(1.15, 1.9, 6), carGoldMat, {
          pos: [0, 0.95, -2.5],
          rot: [-Math.PI / 2, 0, 0],
          hull: 0.05,
        });
        nose.scale.set(1.02, 1.0, 0.55);
        addCel(carG, new THREE.BoxGeometry(1.9, 0.62, 0.9), carGlassMat, {
          pos: [0, 1.56, -0.95],
          rot: [0.32, 0, 0],
          hull: 0.04,
        });
      }

      [-0.55, 0.55].forEach(function (rx, rIdx) {
        const shirtMat = makeToonMat(riderShirtColors[(c + rIdx) % riderShirtColors.length]);
        const skinMat = makeToonMat(0xf5c89e);
        const hairMat = makeToonMat(rIdx === 0 ? 0x2a1f1b : 0x6b3f1e);
        addCel(carG, new THREE.BoxGeometry(0.62, 0.65, 0.45), shirtMat, { pos: [rx, 1.68, 0.2], hull: 0.03 });
        addCel(carG, new THREE.SphereGeometry(0.28, 10, 8), skinMat, { pos: [rx, 2.22, 0.2], edges: false, hull: 0.03 });
        addCel(carG, new THREE.SphereGeometry(0.29, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), hairMat, {
          pos: [rx, 2.26, 0.22],
          edges: false,
        });
        [-0.36, 0.36].forEach(function (ax) {
          addCel(carG, new THREE.CylinderGeometry(0.08, 0.08, 0.68, 6), shirtMat, {
            pos: [rx + ax, 2.18, 0.15],
            rot: [0, 0, ax > 0 ? -0.35 : 0.35],
            edges: false,
          });
        });
      });

      const bogieSide = new THREE.Group();
      carG.add(bogieSide);
      [-1.15, 1.15].forEach(function (wx) {
        const wheelContainer = c === 0 && wx > 0 ? bogieSide : carG;
        [-1.0, 1.0].forEach(function (wz) {
          addCel(wheelContainer, new THREE.CylinderGeometry(0.32, 0.32, 0.24, 10), darkSteelMat, {
            pos: [wx, 0.38, wz],
            rot: [0, 0, Math.PI / 2],
            edges: false,
          });
        });
        addCel(wheelContainer, new THREE.BoxGeometry(0.24, 0.42, 2.5), darkSteelMat, {
          pos: [wx, 0.52, 0],
          edges: false,
        });
      });
      if (c === 0) leadBogieSkirt = bogieSide;

      addCel(carG, new THREE.BoxGeometry(0.18, 0.88, 2.85), finAlumMat, {
        pos: [0, 0.14, 0],
        hull: 0.03,
      });

      if (c === 0) {
        carG.add(finEddyGroup);
        carG.add(finThrustGroup);
        [-0.85, 0.0, 0.85].forEach(function (ez) {
          const eMat = new THREE.MeshBasicMaterial({ color: 0x38e0ff, transparent: true, opacity: 0.0 });
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.055, 8, 18), eMat);
          ring.position.set(0.16, 0.12, ez);
          ring.rotation.y = Math.PI / 2;
          finEddyGroup.add(ring);
          finEddyMats.push({ mat: eMat, ring: ring });
        });
        [-0.7, 0.4].forEach(function (tz) {
          const tMat = new THREE.MeshBasicMaterial({ color: 0xffd43b, transparent: true, opacity: 0.0 });
          const arrowG = new THREE.Group();
          arrowG.position.set(0.52, 0.25, tz);
          const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.9, 6), tMat);
          shaft.rotation.x = Math.PI / 2;
          const head = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.45, 8), tMat);
          head.rotation.x = -Math.PI / 2;
          head.position.z = -0.65;
          arrowG.add(shaft, head);
          finThrustGroup.add(arrowG);
          finThrustMats.push({ mat: tMat, group: arrowG, baseZ: tz });
        });
      }

      launchTrainCars.push(carG);
    }

    const speedSparkMeshes = [];
    const sparkGoldMat = new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.9 });
    const sparkCyanMat = new THREE.MeshBasicMaterial({ color: 0x45d6ff, transparent: true, opacity: 0.85 });
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.14, 1.8 + C.hash01(i * 11) * 1.6),
        i % 2 === 0 ? sparkGoldMat : sparkCyanMat
      );
      launchZone.add(m);
      speedSparkMeshes.push({
        mesh: m,
        ox: (C.hash01(i * 13) - 0.5) * 4.4,
        oy: 3.1 + C.hash01(i * 17) * 2.2,
        phase: i / 16,
      });
    }

    // ------------------------------------------------------------------------
    // D. Zone B — Classic Chain-Lift Coaster (x = -46, z = -12)
    // ------------------------------------------------------------------------
    const liftZone = new THREE.Group();
    liftZone.position.set(-46, 0, 0);
    scene.add(liftZone);

    const woodMat = makeToonMat(0xc78d4e);
    const woodDarkMat = makeToonMat(0x8c5a2b);
    const oldTrainMat = makeToonMat(0x2ea8ff);

    const liftCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 2.5, 16),
        new THREE.Vector3(0, 9.0, 5),
        new THREE.Vector3(0, 17.5, -8),
        new THREE.Vector3(0, 23.0, -18),
        new THREE.Vector3(0, 19.0, -25),
        new THREE.Vector3(0, 6.5, -33),
      ],
      false,
      "catmullrom",
      0.22
    );

    addCel(liftZone, new THREE.TubeGeometry(liftCurve, 56, 0.36, 8, false), woodDarkMat, { edges: false });
    [-0.95, 0.95].forEach(function (rx) {
      const pts = liftCurve.getPoints(48).map(function (p) {
        return new THREE.Vector3(p.x + rx, p.y + 0.3, p.z);
      });
      addCel(liftZone, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.13, 6, false), railSteelMat, {
        edges: false,
      });
    });

    for (let u = 0.05; u <= 0.92; u += 0.11) {
      const pt = liftCurve.getPoint(u);
      const h = Math.max(2.0, pt.y);
      [-1.4, 1.4].forEach(function (lx) {
        addCel(liftZone, new THREE.BoxGeometry(0.38, h, 0.38), woodMat, {
          pos: [lx, h * 0.5, pt.z],
          edges: false,
        });
      });
      for (let hy = 2.5; hy < h - 1.0; hy += 3.5) {
        addCel(liftZone, new THREE.BoxGeometry(3.2, 0.28, 0.28), woodDarkMat, {
          pos: [0, hy, pt.z],
          edges: false,
        });
      }
    }
    obstacles.addBox("classic_lift_hill", -46, 12.0, -8, 6.0, 24.5, 50.0);

    const chainSprocket = addCel(liftZone, new THREE.TorusGeometry(1.1, 0.22, 8, 16), darkSteelMat, {
      pos: [0, 22.0, -17.5],
      rot: [0, Math.PI / 2, 0],
    });
    const chainLinks = [];
    for (let i = 0; i < 18; i++) {
      const lm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.65), darkSteelMat);
      liftZone.add(lm);
      chainLinks.push({ mesh: lm, offset: i / 18 });
    }

    const oldTrainCars = [];
    for (let c = 0; c < 3; c++) {
      const cg = new THREE.Group();
      addCel(cg, new THREE.BoxGeometry(2.1, 1.05, 2.7), oldTrainMat, { pos: [0, 0.9, 0], hull: 0.05 });
      addCel(cg, new THREE.BoxGeometry(2.15, 0.24, 2.75), carGoldMat, { pos: [0, 0.88, 0], edges: false });
      liftZone.add(cg);
      oldTrainCars.push(cg);
    }

    const liftPlaqueMat = new THREE.MeshBasicMaterial({
      map: C.createFittedPlaqueTex("CHAIN LIFT · GRAVITY", "#141B2D", "#FFC42E"),
    });
    const liftPlaque = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 1.7), liftPlaqueMat);
    liftPlaque.position.set(2.4, 10.6, -5.5);
    liftPlaque.rotation.y = Math.PI / 2 - 0.42;
    liftZone.add(liftPlaque);

    // ------------------------------------------------------------------------
    // E. Zone C — Articulated Unrolling Motor + 3-Phase Copper Stator Coils
    // ------------------------------------------------------------------------
    const unrollMotorGroup = new THREE.Group();
    unrollMotorGroup.position.set(0, 7.6, 2.0);
    scene.add(unrollMotorGroup);

    const copperTex = C.createCopperWindTex("#F5B324", "#D4701C");
    const statorIronMat = makeToonMat(0x3a4a63);
    const copperCoilMat = makeToonMat(0xffffff, { map: copperTex, emissive: 0xffa629, emissiveIntensity: 0.18 });

    const SEG_COUNT_HALF = 6;
    const SEG_LEN = 1.38;
    const leftChainPivots = [];
    const rightChainPivots = [];

    function buildMotorSegmentMesh(parent, dirSign) {
      const segG = new THREE.Group();
      segG.position.set(0, 0, dirSign * SEG_LEN * 0.5);
      addCel(segG, new THREE.BoxGeometry(2.4, 0.44, SEG_LEN * 0.94), statorIronMat, {
        pos: [0, 0.34, 0],
        hull: 0.04,
      });
      addCel(segG, new THREE.BoxGeometry(1.85, 0.56, SEG_LEN * 0.72), copperCoilMat, {
        pos: [0, -0.1, 0],
        hull: 0.03,
      });
      parent.add(segG);
    }

    let prevL = unrollMotorGroup;
    let prevR = unrollMotorGroup;
    for (let i = 0; i < SEG_COUNT_HALF; i++) {
      const pL = new THREE.Group();
      pL.position.set(0, 0, i === 0 ? 0 : SEG_LEN);
      prevL.add(pL);
      buildMotorSegmentMesh(pL, 1);
      leftChainPivots.push(pL);
      prevL = pL;

      const pR = new THREE.Group();
      pR.position.set(0, 0, i === 0 ? 0 : -SEG_LEN);
      prevR.add(pR);
      buildMotorSegmentMesh(pR, -1);
      rightChainPivots.push(pR);
      prevR = pR;
    }

    const innerRotorGroup = new THREE.Group();
    innerRotorGroup.position.set(0, -2.55, 0);
    unrollMotorGroup.add(innerRotorGroup);
    const rotorMat = makeToonMat(0x2ea8ff, {
      map: C.createShaftStripeTex(),
      transparent: true,
      opacity: 1.0,
    });
    addCel(innerRotorGroup, new THREE.CylinderGeometry(1.15, 1.15, 2.7, 14), rotorMat, {
      rot: [0, 0, Math.PI / 2],
      edges: false,
    });

    const statorCoils = [];
    const phaseLetters = ["A", "B", "C"];
    const phaseHex = ["#FFC42E", "#2EA8FF", "#FF5C5C"];
    const phaseEmissiveHex = [0xffc42e, 0x2ea8ff, 0xff4b4b];
    const letterTexCache = phaseLetters.map(function (ch, idx) {
      return C.createPoleLetterTex(ch, phaseHex[idx], 0.5, 0);
    });

    for (let i = 0; i < 16; i++) {
      const zPos = 15.0 - i * 2.0;
      const pIdx = i % 3;
      const cMat = makeToonMat(0xf5b324, {
        map: copperTex,
        emissive: phaseEmissiveHex[pIdx],
        emissiveIntensity: 0.12,
      });
      [-0.58, 0.58].forEach(function (sx) {
        addCel(launchZone, new THREE.BoxGeometry(0.46, 0.58, 1.35), cMat, {
          pos: [sx, 2.86, zPos],
          edges: false,
        });
      });
      if (i >= 2 && i <= 10) {
        const plMat = new THREE.MeshBasicMaterial({ map: letterTexCache[pIdx] });
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.82), plMat);
        pl.position.set(1.42, 2.86, zPos);
        pl.rotation.y = Math.PI / 2;
        launchZone.add(pl);
      }
      statorCoils.push({ mat: cMat, z: zPos, phaseIdx: pIdx });
    }

    const waveArcs = [];
    const waveArcCyanMat = new THREE.MeshBasicMaterial({ color: 0x38e0ff, transparent: true, opacity: 0.0 });
    const waveArcGoldMat = new THREE.MeshBasicMaterial({ color: 0xffd43b, transparent: true, opacity: 0.0 });
    for (let i = 0; i < 8; i++) {
      const wg = new THREE.Group();
      const mat = i % 2 === 0 ? waveArcCyanMat : waveArcGoldMat;
      const arch = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.11, 8, 18, Math.PI), mat);
      wg.add(arch);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.65, 8), mat);
      cone.position.set(0, 1.18, -0.35);
      cone.rotation.x = -Math.PI / 2;
      wg.add(cone);
      launchZone.add(wg);
      waveArcs.push({ group: wg, cone: cone, offset: i / 8 });
    }

    // ------------------------------------------------------------------------
    // F. Zone D — Park Powerhouse Cutaway (Capacitors + Flywheels) & Neighborhood
    // ------------------------------------------------------------------------
    const powerhouseGroup = new THREE.Group();
    powerhouseGroup.position.set(42, 0, 4);
    scene.add(powerhouseGroup);

    addCel(powerhouseGroup, new THREE.BoxGeometry(24, 0.45, 18), makeToonMat(0xffffff, { map: C.createHazardFloorTex() }), {
      pos: [0, 0.22, 0],
    });
    const wallTex = C.createIndustrialWallTex();
    const indWallMat = makeToonMat(0xffffff, { map: wallTex });
    addCel(powerhouseGroup, new THREE.BoxGeometry(24, 13.5, 0.8), indWallMat, { pos: [0, 7.0, -8.6] });
    [-11.6, 11.6].forEach(function (cx) {
      addCel(powerhouseGroup, new THREE.BoxGeometry(0.9, 13.5, 0.9), darkSteelMat, { pos: [cx, 7.0, -8.4] });
    });
    obstacles.addBox("powerhouse_rear_wall", 42, 7.0, -4.6, 24.5, 14.0, 2.2);

    const hallCoverGroup = new THREE.Group();
    powerhouseGroup.add(hallCoverGroup);
    const coverWallMat = makeToonMat(0x52657f, { transparent: true, opacity: 1.0 });
    const coverRoofMat = makeToonMat(0x36455c, { transparent: true, opacity: 1.0 });
    const coverMats = [coverWallMat, coverRoofMat];

    addCel(hallCoverGroup, new THREE.BoxGeometry(24, 13.5, 0.6), coverWallMat, { pos: [0, 7.0, 8.7], edges: false });
    addCel(hallCoverGroup, new THREE.BoxGeometry(0.6, 13.5, 18), coverWallMat, { pos: [-11.7, 7.0, 0], edges: false });
    addCel(hallCoverGroup, new THREE.BoxGeometry(0.6, 13.5, 18), coverWallMat, { pos: [11.7, 7.0, 0], edges: false });
    addCel(hallCoverGroup, new THREE.BoxGeometry(25.2, 0.8, 19.2), coverRoofMat, { pos: [0, 14.0, 0], edges: false });
    const phSignMat = new THREE.MeshBasicMaterial({
      map: C.createFittedPlaqueTex("PARK POWERHOUSE", "#141B2D", "#FFC42E"),
      transparent: true,
      opacity: 1.0,
    });
    coverMats.push(phSignMat);
    const phSign = new THREE.Mesh(new THREE.PlaneGeometry(11.0, 2.6), phSignMat);
    phSign.position.set(0, 10.6, 9.1);
    hallCoverGroup.add(phSign);

    const capFillMeshes = [];
    for (let i = 0; i < 4; i++) {
      const cx = -8.6 + i * 2.15;
      addCel(powerhouseGroup, new THREE.BoxGeometry(1.7, 6.2, 2.4), makeToonMat(0x2f3e56), {
        pos: [cx, 3.55, -2.0],
        hull: 0.05,
      });
      addCel(powerhouseGroup, new THREE.BoxGeometry(0.85, 4.6, 0.15), makeToonMat(0x0f172a), {
        pos: [cx, 3.6, -0.75],
        edges: false,
      });
      const barMat = new THREE.MeshBasicMaterial({ color: 0x2ea8ff });
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.66, 4.3, 0.2), barMat);
      bar.position.set(cx, 1.45, -0.68);
      powerhouseGroup.add(bar);
      capFillMeshes.push({ mesh: bar, mat: barMat, baseY: 1.45, maxH: 4.3 });
    }
    const capPlaque = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 1.3),
      new THREE.MeshBasicMaterial({ map: C.createFittedPlaqueTex("CAPACITORS", "#141B2D", "#2EA8FF") })
    );
    capPlaque.position.set(-4.8, 7.5, -0.7);
    powerhouseGroup.add(capPlaque);

    const flywheels = [];
    const fwStripeTex = C.createShaftStripeTex();
    [3.8, 8.2].forEach(function (fx) {
      addCel(powerhouseGroup, new THREE.BoxGeometry(3.2, 1.4, 3.2), darkSteelMat, {
        pos: [fx, 1.15, -1.8],
        hull: 0.05,
      });
      const drumG = new THREE.Group();
      drumG.position.set(fx, 4.2, -1.8);
      powerhouseGroup.add(drumG);
      addCel(drumG, new THREE.CylinderGeometry(1.55, 1.55, 4.4, 18), makeToonMat(0xffffff, { map: fwStripeTex }), {
        hull: 0.06,
        edges: false,
      });
      addCel(drumG, new THREE.CylinderGeometry(0.42, 0.42, 5.2, 10), carGoldMat, { edges: false });
      const haloMat = new THREE.MeshBasicMaterial({ color: 0xffc42e, transparent: true, opacity: 0.8 });
      const halo = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.12, 8, 22), haloMat);
      halo.rotation.x = Math.PI / 2;
      drumG.add(halo);
      flywheels.push({ drum: drumG, haloMat: haloMat });
    });
    const fwPlaque = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 1.3),
      new THREE.MeshBasicMaterial({ map: C.createFittedPlaqueTex("FLYWHEELS", "#141B2D", "#FFC42E") })
    );
    fwPlaque.position.set(5.4, 7.5, -0.7);
    powerhouseGroup.add(fwPlaque);

    const phScreen = C.buildDynamicScreenTexture(512, 384);
    addCel(powerhouseGroup, new THREE.BoxGeometry(6.4, 4.8, 0.55), darkSteelMat, { pos: [0.3, 9.6, -7.8], hull: 0.05 });
    const phScreenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(5.8, 4.2),
      new THREE.MeshBasicMaterial({ map: phScreen.texture })
    );
    phScreenMesh.position.set(0.3, 9.6, -7.5);
    powerhouseGroup.add(phScreenMesh);

    const phLamp = new THREE.PointLight(0xfff1d6, 0.55, 32);
    phLamp.position.set(42, 11.5, 4);
    scene.add(phLamp);

    // ------------------------------------------------------------------------
    // G. Cel-Shaded Neighborhood (x = 86, z = -6) — Literal Dark-Slate Dimming!
    // ------------------------------------------------------------------------
    const nbGroup = new THREE.Group();
    nbGroup.position.set(86, 0, -6);
    scene.add(nbGroup);

    addCel(nbGroup, new THREE.BoxGeometry(36, 0.25, 34), makeToonMat(0x47a84b), { pos: [0, 0.12, 0], edges: false });
    addCel(nbGroup, new THREE.BoxGeometry(36, 0.3, 4.6), makeToonMat(0x3a4659), { pos: [0, 0.18, 2.5], edges: false });

    const nbWindowMats = [];
    const nbLampMats = [];
    const nbLampHalos = [];
    const houseColors = [0xf4c542, 0xe87a5d, 0x70b5e8, 0x9bd18b, 0xf2a65a, 0xd98080, 0x8cc7d6, 0xebd388];
    const roofColors = [0x3b4d6b, 0x7a3e3e, 0x2f594d, 0x4b5563];
    const houseCoords = [
      [-11, -7], [-3.5, -7], [4.0, -7], [11.5, -7],
      [-11, 10.5], [-3.5, 10.5], [4.0, 10.5], [11.5, 10.5],
    ];

    houseCoords.forEach(function (hc, idx) {
      const hg = new THREE.Group();
      hg.position.set(hc[0], 0.25, hc[1]);
      if (hc[1] > 0) hg.rotation.y = Math.PI;
      nbGroup.add(hg);

      const hMat = makeToonMat(houseColors[idx % houseColors.length]);
      const rMat = makeToonMat(roofColors[idx % roofColors.length]);
      addCel(hg, new THREE.BoxGeometry(5.6, 4.2, 5.2), hMat, { pos: [0, 2.1, 0], hull: 0.06 });
      const rShape = new THREE.Shape();
      rShape.moveTo(-3.2, 0);
      rShape.lineTo(0, 2.3);
      rShape.lineTo(3.2, 0);
      rShape.closePath();
      const rGeo = new THREE.ExtrudeGeometry(rShape, { depth: 5.8, bevelEnabled: false });
      rGeo.translate(0, 0, -2.9);
      addCel(hg, rGeo, rMat, { pos: [0, 4.2, 0], hull: 0.05 });

      const wMat = makeToonMat(0xffe066, { emissive: 0xffcc29, emissiveIntensity: 1.0 });
      nbWindowMats.push(wMat);
      [-1.4, 1.4].forEach(function (wx) {
        addCel(hg, new THREE.BoxGeometry(1.35, 1.35, 0.18), wMat, { pos: [wx, 2.45, 2.62] });
        addCel(hg, new THREE.BoxGeometry(1.35, 1.35, 0.18), wMat, { pos: [wx, 2.45, -2.62] });
      });
      addCel(hg, new THREE.BoxGeometry(1.0, 1.9, 0.18), makeToonMat(0x6b4423), { pos: [0, 0.95, 2.62] });

      obstacles.addBox("nb_house_" + idx, 86 + hc[0], 3.5, -6 + hc[1], 6.4, 7.0, 6.2);
    });

    [-12, -2, 8].forEach(function (sx) {
      [-0.2, 5.2].forEach(function (sz) {
        addCel(nbGroup, new THREE.CylinderGeometry(0.12, 0.16, 4.8, 6), darkSteelMat, {
          pos: [sx, 2.4, sz],
          edges: false,
        });
        const lm = makeToonMat(0xffe066, { emissive: 0xffd43b, emissiveIntensity: 1.0 });
        addCel(nbGroup, new THREE.SphereGeometry(0.36, 8, 8), lm, { pos: [sx, 4.95, sz], edges: false });
        const hm = new THREE.MeshBasicMaterial({
          color: 0xffe87a,
          transparent: true,
          opacity: 0.3,
          depthWrite: false,
        });
        const halo = new THREE.Mesh(new THREE.SphereGeometry(0.95, 8, 8), hm);
        halo.position.set(sx, 4.95, sz);
        nbGroup.add(halo);
        nbLampMats.push(lm);
        nbLampHalos.push(hm);
      });
    });

    // ------------------------------------------------------------------------
    // H. Transmission Pylons & Power Lines (Routed at z = -14 so launch view is 100% clear!)
    // ------------------------------------------------------------------------
    C.buildLatticePylon(scene, 18, -14, { name: "pylon_track_tie", obstacles: obstacles });
    C.buildLatticePylon(scene, 62, 0, { name: "pylon_mid_grid", obstacles: obstacles });
    C.buildLatticePylon(scene, 74, -4, { name: "pylon_nb_feed", obstacles: obstacles });

    const gridOrbMat = new THREE.MeshBasicMaterial({ color: 0x2ea8ff });
    const burstOrbMat = new THREE.MeshBasicMaterial({ color: 0xffd43b });
    const orbGeo = new THREE.SphereGeometry(0.36, 8, 8);

    const gridOrbs = [];
    [-1.8, 0, 1.8].forEach(function (oz) {
      const c1 = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(74, 12.2, -4 + oz),
        new THREE.Vector3(68, 10.6, -2 + oz),
        new THREE.Vector3(62, 12.2, 0 + oz)
      );
      const c2 = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(62, 12.2, 0 + oz),
        new THREE.Vector3(53, 10.5, 2 + oz),
        new THREE.Vector3(46, 12.2, 4 + oz)
      );
      [c1, c2].forEach(function (cv) {
        scene.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 16, 0.08, 5, false), new THREE.MeshBasicMaterial({ color: 0x1b2436 })));
        for (let k = 0; k < 4; k++) {
          const m = new THREE.Mesh(orbGeo, gridOrbMat);
          scene.add(m);
          gridOrbs.push({ mesh: m, curve: cv, offset: k / 4 });
        }
      });
    });

    const burstOrbs = [];
    [-1.6, 0, 1.6].forEach(function (oz) {
      const c3 = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(36, 12.2, -2 + oz),
        new THREE.Vector3(27, 10.5, -8 + oz),
        new THREE.Vector3(18, 12.2, -14 + oz)
      );
      const c4 = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(18, 12.2, -14 + oz),
        new THREE.Vector3(10, 7.6, -14 + oz),
        new THREE.Vector3(2.2, 3.2, -14 + oz)
      );
      [c3, c4].forEach(function (cv) {
        scene.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 16, 0.09, 5, false), new THREE.MeshBasicMaterial({ color: 0x1b2436 })));
        for (let k = 0; k < 4; k++) {
          const m = new THREE.Mesh(orbGeo, burstOrbMat);
          scene.add(m);
          burstOrbs.push({ mesh: m, curve: cv, offset: k / 4 });
        }
      });
    });

    // ------------------------------------------------------------------------
    // I. Zone E — Breaker Cabinet (Plasma Arc) & Permanent-Magnet Eddy Brakes
    // ------------------------------------------------------------------------
    const breakerGroup = new THREE.Group();
    breakerGroup.position.set(5.2, 0, -10.5);
    scene.add(breakerGroup);
    addCel(breakerGroup, new THREE.BoxGeometry(2.8, 4.2, 2.2), darkSteelMat, { pos: [0, 2.1, 0], hull: 0.06 });
    const brkPlaque = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 0.65),
      new THREE.MeshBasicMaterial({ map: C.createFittedPlaqueTex("MAIN BREAKER", "#FF4B4B", "#FFFFFF") })
    );
    brkPlaque.position.set(0, 3.5, 1.15);
    breakerGroup.add(brkPlaque);
    obstacles.addBox("main_breaker_cab", 5.2, 2.2, -10.5, 3.4, 4.8, 2.8);

    const breakerArc = C.buildPlasmaArc({ coreR: 0.48, boltCount: 8, boltLen: 2.1, sparkCount: 14 });
    breakerArc.group.position.set(5.2, 4.6, -10.5);
    scene.add(breakerArc.group);

    const magNTex = C.createPoleLetterTex("N", "#FF4B4B", 0.5, 0);
    const magSTex = C.createPoleLetterTex("S", "#2EA8FF", 0.5, 0);
    const magNMat = makeToonMat(0xffffff, { map: magNTex });
    const magSMat = makeToonMat(0xffffff, { map: magSTex });

    for (let i = 0; i < 6; i++) {
      const mz = 11.0 + i * 1.9;
      const isN = i % 2 === 0;
      [-0.62, 0.62].forEach(function (mx) {
        addCel(launchZone, new THREE.BoxGeometry(0.42, 0.72, 1.35), isN ? magNMat : magSMat, {
          pos: [mx, 2.95, mz],
          hull: 0.03,
        });
      });
    }
    const eddyPlaque = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 1.4),
      new THREE.MeshBasicMaterial({ map: C.createFittedPlaqueTex("PERMANENT MAGNETS · 0W", "#141B2D", "#2EA8FF") })
    );
    eddyPlaque.position.set(-1.6, 5.4, 14.5);
    eddyPlaque.rotation.y = 0.65;
    launchZone.add(eddyPlaque);

    // ------------------------------------------------------------------------
    // J. Zone F — Towering Cel-Shaded Drop Tower (x = 24, z = -26)
    // ------------------------------------------------------------------------
    const dropTowerGroup = new THREE.Group();
    dropTowerGroup.position.set(24, 0, -26);
    scene.add(dropTowerGroup);

    const towerH = 42.0;
    addCel(dropTowerGroup, new THREE.BoxGeometry(5.2, 1.2, 5.2), darkSteelMat, { pos: [0, 0.6, 0], hull: 0.06 });
    addCel(dropTowerGroup, new THREE.CylinderGeometry(1.15, 1.45, towerH, 12), makeToonMat(0xe2eaf2), {
      pos: [0, towerH * 0.5, 0],
      hull: 0.08,
      edges: false,
    });
    for (let hy = 4; hy < towerH; hy += 4.5) {
      addCel(dropTowerGroup, new THREE.TorusGeometry(1.65, 0.16, 6, 12), hy % 9 === 4 ? carGoldMat : trackCoralMat, {
        pos: [0, hy, 0],
        rot: [Math.PI / 2, 0, 0],
        edges: false,
      });
    }
    addCel(dropTowerGroup, new THREE.CylinderGeometry(2.5, 1.3, 2.2, 12), trackCoralMat, {
      pos: [0, towerH + 1.0, 0],
      hull: 0.06,
    });
    addCel(dropTowerGroup, new THREE.SphereGeometry(0.9, 10, 10), makeToonMat(0xffd43b, { emissive: 0xffc42e, emissiveIntensity: 1.0 }), {
      pos: [0, towerH + 2.8, 0],
      edges: false,
    });

    const dropGondola = new THREE.Group();
    dropGondola.position.set(0, 8.0, 0);
    dropTowerGroup.add(dropGondola);
    addCel(dropGondola, new THREE.TorusGeometry(2.5, 0.52, 10, 20), carGoldMat, {
      rot: [Math.PI / 2, 0, 0],
      hull: 0.06,
      edges: false,
    });
    for (let s = 0; s < 8; s++) {
      const ang = (s / 8) * Math.PI * 2;
      addCel(dropGondola, new THREE.BoxGeometry(0.85, 1.15, 0.72), trackCoralMat, {
        pos: [Math.cos(ang) * 2.6, 0.35, Math.sin(ang) * 2.6],
        rot: [0, -ang, 0],
        hull: 0.03,
      });
    }
    obstacles.addBox("drop_tower", 24, 22.0, -26, 7.5, 45.0, 7.5);

    // ------------------------------------------------------------------------
    // K. Dynamic 3D Screen Draw Helpers
    // ------------------------------------------------------------------------
    function updateGantryScreen(st) {
      const spdInt = Math.round(st.speedKmh);
      const gStr = (st.gForce >= 0 ? "+" : "") + st.gForce.toFixed(1) + " G";
      const pwStr = Math.abs(st.powerMw) < 0.05 ? "0.0 MW" : st.powerMw.toFixed(1) + " MW";
      const key = [spdInt, gStr, pwStr, st.statusLabel, st.statusColor, st.trackLightsLit > 0.5 ? 1 : 0].join("|");
      gantryScreen.draw(key, function (ctx, w, h) {
        if (st.trackLightsLit < 0.2) {
          ctx.fillStyle = "#0F172A";
          ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = "#FF4B4B";
          ctx.lineWidth = 10;
          ctx.strokeRect(8, 8, w - 16, h - 16);
          ctx.fillStyle = "#FF4B4B";
          ctx.font = "900 54px 'Segoe UI', Arial, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("POWER LOST", w / 2, 175);
          ctx.fillStyle = "#FFFFFF";
          ctx.font = "900 44px 'Segoe UI', Arial, sans-serif";
          ctx.fillText("0.0 MW · ROLLBACK", w / 2, 265);
          ctx.fillStyle = "#2EA8FF";
          ctx.font = "900 34px 'Segoe UI', Arial, sans-serif";
          ctx.fillText("MAGNETIC BRAKES ARMED", w / 2, 360);
          return;
        }
        ctx.fillStyle = "#162033";
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "#141B2D";
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);

        C.drawCelDial(ctx, w / 2, 228, 175, st.speedKmh, {
          min: 0,
          max: 240,
          ticks: [0, 80, 160, 240],
          bands: [
            [0, 100, "#2EA8FF"],
            [100, 180, "#22C55E"],
            [180, 240, "#FFC42E"],
          ],
          valueText: spdInt + " KM/H",
          statusText: st.statusLabel,
          statusColor: st.statusColor,
        });

        ctx.fillStyle = "#0E1626";
        ctx.fillRect(28, 412, 215, 72);
        ctx.fillRect(269, 412, 215, 72);
        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 4;
        ctx.strokeRect(28, 412, 215, 72);
        ctx.strokeRect(269, 412, 215, 72);

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#94A3B8";
        ctx.font = "800 20px 'Segoe UI', Arial, sans-serif";
        ctx.fillText("G-FORCE", 135, 432);
        ctx.fillText("POWER", 376, 432);
        ctx.fillStyle = "#FFC42E";
        ctx.font = "900 32px 'Segoe UI', Arial, sans-serif";
        ctx.fillText(gStr, 135, 464);
        ctx.fillStyle = st.powerMw < 0 ? "#22C55E" : "#2EA8FF";
        ctx.fillText(pwStr, 376, 464);
      });
    }

    function updatePowerhouseScreen(st) {
      const chPct = Math.round(st.storageCharge * 100);
      const gd = st.gridDrawMw.toFixed(1) + " MW";
      const lb = Math.abs(st.launchBurstMw).toFixed(1) + " MW";
      const key = [chPct, gd, lb, st.mode].join("|");
      phScreen.draw(key, function (ctx, w, h) {
        ctx.fillStyle = "#162033";
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "#141B2D";
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);

        ctx.fillStyle = "#FFC42E";
        ctx.fillRect(22, 20, w - 44, 58);
        ctx.fillStyle = "#141B2D";
        ctx.font = "900 34px 'Segoe UI', Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("POWERHOUSE BUFFER", w / 2, 50);

        ctx.fillStyle = "#0E1626";
        ctx.fillRect(24, 98, 220, 128);
        ctx.fillRect(268, 98, 220, 128);
        ctx.strokeStyle = "#2EA8FF";
        ctx.lineWidth = 4;
        ctx.strokeRect(24, 98, 220, 128);
        ctx.strokeStyle = "#FFC42E";
        ctx.strokeRect(268, 98, 220, 128);

        ctx.fillStyle = "#94A3B8";
        ctx.font = "800 22px 'Segoe UI', Arial, sans-serif";
        ctx.fillText("GRID SIP", 134, 128);
        ctx.fillText("TRACK BURST", 378, 128);
        ctx.fillStyle = "#2EA8FF";
        ctx.font = "900 44px 'Segoe UI', Arial, sans-serif";
        ctx.fillText(gd, 134, 182);
        ctx.fillStyle = "#FFC42E";
        ctx.fillText(lb, 378, 182);

        ctx.fillStyle = "#0E1626";
        ctx.fillRect(24, 254, w - 48, 94);
        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 4;
        ctx.strokeRect(24, 254, w - 48, 94);
        const fillW = Math.max(8, (w - 64) * st.storageCharge);
        ctx.fillStyle = st.launchBurstMw > 5 ? "#FFC42E" : "#2EA8FF";
        ctx.fillRect(32, 262, fillW, 78);
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "900 34px 'Segoe UI', Arial, sans-serif";
        ctx.fillText("STORAGE: " + chPct + "%", w / 2, 302);
      });
    }

    // ------------------------------------------------------------------------
    // L. Deterministic Frame Update: update(t)
    // ------------------------------------------------------------------------
    const tmpPos = new THREE.Vector3();
    const tmpTan = new THREE.Vector3();
    const tmpLook = new THREE.Vector3();

    function update(t) {
      const st = getState(t);

      skyCtrl.update(t);
      terrainCtrl.update(t);
      roadCtrl.update(t);

      let shake = 0;
      if (st.breakerArcActive) {
        const dt = t - T.powerDies;
        shake = Math.exp(-dt * 4.5) * 0.45;
      } else if (st.mode === "LAUNCH" && t < 2.2) {
        shake = 0.08;
      }
      camSpline.evalCamera(camera, t, shake);

      const carSpacing = 0.036;
      for (let c = 0; c < launchTrainCars.length; c++) {
        const sc = C.clamp01(st.trainS - c * carSpacing);
        trackCurve.getPointAt(sc, tmpPos);
        trackCurve.getTangentAt(sc, tmpTan);
        launchTrainCars[c].position.copy(tmpPos);
        tmpLook.copy(tmpPos).add(tmpTan);
        launchTrainCars[c].lookAt(tmpLook);
      }

      if (leadBogieSkirt) {
        leadBogieSkirt.visible = st.bogieCutaway < 0.35;
      }
      finEddyGroup.visible = st.finEddyGlow > 0.02;
      for (let i = 0; i < finEddyMats.length; i++) {
        finEddyMats[i].mat.opacity = st.finEddyGlow * (0.72 + 0.28 * Math.sin(t * 16 + i * 1.4));
        finEddyMats[i].ring.scale.setScalar(0.88 + 0.16 * Math.sin(t * 14 + i));
      }
      finThrustGroup.visible = st.finThrustGlow > 0.02;
      for (let i = 0; i < finThrustMats.length; i++) {
        const u = (t * 2.2 + i * 0.5) % 1;
        finThrustMats[i].mat.opacity = st.finThrustGlow * Math.sin(u * Math.PI);
        finThrustMats[i].group.position.z = finThrustMats[i].baseZ - u * 1.1;
      }

      for (let i = 0; i < speedSparkMeshes.length; i++) {
        const sp = speedSparkMeshes[i];
        sp.mesh.visible = st.speedSparks > 0.05;
        if (sp.mesh.visible) {
          const u = (t * 1.65 + sp.phase) % 1;
          sp.mesh.position.set(sp.ox, sp.oy, 24 - u * 44);
          sp.mesh.scale.setScalar(st.speedSparks);
        }
      }

      chainSprocket.rotation.x = t * 1.2;
      for (let i = 0; i < chainLinks.length; i++) {
        const u = (t * 0.045 + chainLinks[i].offset) % 0.65;
        liftCurve.getPointAt(u, chainLinks[i].mesh.position);
      }
      const oldBaseS = 0.12 + ((t * 0.028) % 0.52);
      for (let c = 0; c < oldTrainCars.length; c++) {
        const sc = C.clamp01(oldBaseS - c * 0.055);
        liftCurve.getPointAt(sc, tmpPos);
        liftCurve.getTangentAt(sc, tmpTan);
        oldTrainCars[c].position.copy(tmpPos);
        tmpLook.copy(tmpPos).add(tmpTan);
        oldTrainCars[c].lookAt(tmpLook);
      }

      unrollMotorGroup.visible = st.unrollVis > 0.02;
      if (unrollMotorGroup.visible) {
        const u = st.unrollProgress;
        const segAngle = (1 - u) * ((Math.PI * 2) / 12);
        for (let i = 0; i < SEG_COUNT_HALF; i++) {
          leftChainPivots[i].rotation.x = i === 0 ? segAngle * 0.5 : segAngle;
          rightChainPivots[i].rotation.x = i === 0 ? -segAngle * 0.5 : -segAngle;
        }
        unrollMotorGroup.position.y = C.lerp(7.8, 3.35, C.smoothstep((u - 0.55) / 0.45));
        const rotorOp = 1 - C.smoothstep((u - 0.05) / 0.35);
        innerRotorGroup.visible = rotorOp > 0.02;
        rotorMat.opacity = rotorOp;
        innerRotorGroup.rotation.x = t * 6.0;
      }

      const wavePhase = t * 9.5 * st.waveDir;
      for (let i = 0; i < statorCoils.length; i++) {
        const sc = statorCoils[i];
        if (!st.waveActive || st.trackLightsLit < 0.2) {
          sc.mat.emissiveIntensity = 0.0;
        } else {
          const wv = Math.pow(0.5 + 0.5 * Math.sin(sc.z * 0.55 + wavePhase), 2);
          sc.mat.emissiveIntensity = 0.12 + wv * 1.15;
        }
      }
      waveArcCyanMat.opacity = st.waveActive && st.trackLightsLit > 0.5 ? 0.85 : 0.0;
      waveArcGoldMat.opacity = st.waveActive && st.trackLightsLit > 0.5 ? 0.85 : 0.0;
      for (let i = 0; i < waveArcs.length; i++) {
        const wa = waveArcs[i];
        wa.group.visible = st.waveActive && st.trackLightsLit > 0.5;
        if (wa.group.visible) {
          let u = (t * 0.42 + wa.offset) % 1;
          if (st.waveDir < 0) u = 1 - u;
          wa.group.position.set(0, 2.95, 16.0 - u * 32.0);
          wa.cone.rotation.x = st.waveDir > 0 ? -Math.PI / 2 : Math.PI / 2;
        }
      }

      const camDistHall = Math.hypot(camera.position.x - 42, camera.position.z - 4);
      // Keep powerhouse cutaway cleanly open during Powerhouse showcase AND Grand Panorama recap (zero ghostly half-fade!)
      const forceOpen = (t >= T.capFlywheel - 2.0 && t <= T.regenBrake + 1.2) || t >= T.followAsk - 0.5;
      const coverOp = forceOpen ? 0.0 : C.smoothstep((camDistHall - 44) / 10);
      hallCoverGroup.visible = coverOp > 0.02;
      for (let i = 0; i < coverMats.length; i++) {
        coverMats[i].opacity = coverOp;
      }
      for (let i = 0; i < capFillMeshes.length; i++) {
        const cf = capFillMeshes[i];
        const frac = Math.max(0.06, st.storageCharge);
        cf.mesh.scale.y = frac;
        cf.mesh.position.y = cf.baseY + (cf.maxH * frac) * 0.5;
        cf.mat.color.setHex(st.launchBurstMw > 5 ? 0xffc42e : 0x2ea8ff);
      }
      for (let i = 0; i < flywheels.length; i++) {
        flywheels[i].drum.rotation.y = t * (7.5 + st.flywheelRpmNorm * 10.5) * (i === 0 ? 1 : -1);
        flywheels[i].haloMat.color.setHex(st.launchBurstMw > 5 ? 0xffc42e : 0x2ea8ff);
      }

      const nbLit = st.neighborhoodLit;
      for (let i = 0; i < nbWindowMats.length; i++) {
        nbWindowMats[i].emissiveIntensity = nbLit * 1.0;
        nbWindowMats[i].color.setHex(nbLit < 0.25 ? 0x1a263a : 0xffe066);
      }
      for (let i = 0; i < nbLampMats.length; i++) {
        nbLampMats[i].emissiveIntensity = nbLit * 1.0;
        nbLampMats[i].color.setHex(nbLit < 0.25 ? 0x1a263a : 0xffe066);
        nbLampHalos[i].opacity = nbLit * 0.32;
      }

      for (let i = 0; i < trackLampMats.length; i++) {
        trackLampMats[i].emissiveIntensity = st.trackLightsLit * 1.0;
        trackLampMats[i].color.setHex(st.trackLightsLit < 0.25 ? 0x1a263a : 0xffe066);
        trackLampHalos[i].opacity = st.trackLightsLit * 0.26;
      }

      gridOrbMat.color.setHex(st.gridSurgeRed > 0.3 ? 0xff4444 : 0x2ea8ff);
      const gridSpd = st.gridSurgeRed > 0.3 ? 1.45 : st.trackLightsLit < 0.2 ? 0.0 : 0.42;
      for (let i = 0; i < gridOrbs.length; i++) {
        const go = gridOrbs[i];
        go.mesh.visible = st.trackLightsLit > 0.2;
        const u = (t * gridSpd + go.offset) % 1;
        go.curve.getPoint(u, go.mesh.position);
        go.mesh.scale.setScalar(st.gridSurgeRed > 0.3 ? 1.35 : 0.85);
      }

      const burstActive = Math.abs(st.launchBurstMw) > 1.0 && st.trackLightsLit > 0.2;
      const burstDir = st.launchBurstMw < 0 ? -1 : 1;
      burstOrbMat.color.setHex(st.launchBurstMw < 0 ? 0x22c55e : 0xffd43b);
      for (let i = 0; i < burstOrbs.length; i++) {
        const bo = burstOrbs[i];
        bo.mesh.visible = burstActive;
        if (burstActive) {
          let u = (t * 1.25 + bo.offset) % 1;
          if (burstDir < 0) u = 1 - u;
          bo.curve.getPoint(u, bo.mesh.position);
          bo.mesh.scale.setScalar(1.22);
        }
      }

      breakerArc.update(t, st.breakerArcActive, T.powerDies);

      const dropCycle = (t * 0.16) % 1;
      let dropY = 6.0;
      if (dropCycle < 0.65) {
        dropY = C.lerp(6.0, 38.5, dropCycle / 0.65);
      } else if (dropCycle < 0.78) {
        dropY = 38.5;
      } else {
        const du = (dropCycle - 0.78) / 0.22;
        dropY = C.lerp(38.5, 6.0, du * du);
      }
      dropGondola.position.y = dropY;

      // Hide background gantry during tight under-train fin macro close-up (25.6..33.5s) so captions/HUD stay 100% uncluttered!
      gantryGroup.visible = !(t >= 25.6 && t <= 33.5);
      updateGantryScreen(st);
      updatePowerhouseScreen(st);

      renderer.render(scene, camera);
    }

    // ------------------------------------------------------------------------
    // M. 2D HUD Sync Hook (Driven by Exact Same getState(t)!)
    // ------------------------------------------------------------------------
    function updateHUD(t, helpers) {
      const st = getState(t);
      const el = helpers.el;
      const setDisplay = helpers.setDisplay;
      const topClear = helpers.topClear;

      const inHook = t < 3.25;
      const inEngage = t >= T.engageQ && t <= T.sendLine - 0.2;
      const inFinal = t >= T.followAsk;

      const showHud = topClear && !inHook && !inEngage && !inFinal;
      setDisplay("hud-main", showHud, "flex");

      if (showHud) {
        const p1 = el("hud-pill-primary");
        const p2 = el("hud-pill-secondary");
        p2.style.display = "inline-flex";

        if (st.mode === "LAUNCH" || st.mode === "EDDY_LAUNCH") {
          p1.className = "hud-pill gold";
          p1.textContent = Math.round(st.speedKmh) + " KM/H";
          p2.className = "hud-pill cyan";
          p2.textContent = st.gForce.toFixed(1) + " G THRUST";
        } else if (st.mode === "TRACK_REVEAL") {
          p1.className = "hud-pill gold";
          p1.textContent = "NO ONBOARD ENGINE";
          p2.className = "hud-pill cyan";
          p2.textContent = "MOTOR IN TRACK";
        } else if (st.mode === "LIFT") {
          p1.className = "hud-pill cyan";
          p1.textContent = "CHAIN LIFT";
          p2.className = "hud-pill";
          p2.textContent = "GRAVITY ONLY";
        } else if (st.mode === "UNROLL" || st.mode === "WAVE") {
          p1.className = "hud-pill cyan";
          p1.textContent = st.mode === "UNROLL" ? "UNROLLED STATOR" : "MAGNETIC WAVE";
          p2.className = "hud-pill gold";
          p2.textContent = "A · B · C COILS";
        } else if (st.mode === "GRID_SURGE") {
          p1.className = st.gridSurgeRed > 0.25 ? "hud-pill red" : "hud-pill gold";
          p1.textContent = st.gridSurgeRed > 0.25 ? "GRID SAG · 15 MW" : "MEGAWATT SURGE";
          p2.className = st.gridSurgeRed > 0.25 ? "hud-pill red" : "hud-pill cyan";
          p2.textContent = st.gridSurgeRed > 0.25 ? "NEIGHBORHOOD DIMS" : "4 SEC LAUNCH";
        } else if (st.mode === "POWERHOUSE") {
          p1.className = st.launchBurstMw > 5 ? "hud-pill gold" : "hud-pill cyan";
          p1.textContent = st.launchBurstMw > 5 ? "15 MW BURST" : "GRID SIP · 0.5 MW";
          p2.className = "hud-pill green";
          p2.textContent = "STORAGE " + Math.round(st.storageCharge * 100) + "%";
        } else if (st.mode === "REGEN") {
          p1.className = "hud-pill green";
          p1.textContent = "REGEN BRAKING";
          p2.className = "hud-pill gold";
          p2.textContent = "ENERGY RECOVERED";
        } else if (st.mode === "BLACKOUT" || st.mode === "ROLLBACK") {
          p1.className = st.mode === "BLACKOUT" ? "hud-pill red" : "hud-pill cyan";
          p1.textContent = st.mode === "BLACKOUT" ? "POWER LOST · 0W" : "EDDY BRAKES · 0W";
          p2.className = "hud-pill";
          p2.textContent = st.mode === "BLACKOUT" ? "SAFE ROLLBACK" : "PERMANENT MAGNETS";
        } else if (st.mode === "ENGAGE") {
          p1.className = "hud-pill gold";
          p1.textContent = "240 KM/H · 4 SEC";
          p2.className = "hud-pill cyan";
          p2.textContent = "ZERO ENGINE";
        }
      }

      setDisplay("engage-card", inEngage, "block");
      if (inEngage) {
        el("engage-q-text").innerHTML =
          'LAUNCH COASTER <span style="color:#FFC42E">vs</span> DROP TOWER<br/>WHICH SCARES YOU MORE?';
      }
    }

    if (typeof window !== "undefined") {
      window.__OBSTACLES = obstacles.items;
    }

    return {
      scene: scene,
      camera: camera,
      renderer: renderer,
      obstacles: obstacles,
      getState: getState,
      update: update,
      updateHUD: updateHUD,
      project: ctx3d.projectToScreen,
      projectToScreen: ctx3d.projectToScreen,
      getLeadFinWorldPos: function () {
        launchTrainCars[0].updateWorldMatrix(true, false);
        const v = new THREE.Vector3(0.18, 0.45, 0);
        launchTrainCars[0].localToWorld(v);
        return v;
      },
    };
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { T: T, CAM_KEYS: CAM_KEYS, initWorld3D: initWorld3D };
  } else {
    global.initWorld3D = initWorld3D;
  }
})(typeof window !== "undefined" ? window : globalThis);
