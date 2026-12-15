const FALLBACK_BIKES = [
  {
    id: 'vario_150_gen2',
    name: 'Honda Vario 150 LED New',
    body_style: 'vario_led_new',
    category: 'MATIC',
    transmission: 'matic_cvt',
    default_plate: 'KT 4829 YK',
    default_ring: 14,
    default_rim_style: 'palang',
    price: 0,
    sound_type: '4t_boreup',
    stats: { max_rpm: 11500, peak_torque_rpm: 8800, base_hp: 18.5, weight_kg: 106, cvt_engagement_rpm: 4200 },
    visual: { body_color: '#111318', strip_1: '#D4AF37', strip_2: '#E5E7EB', rim_color: '#D97724', trellis_color: '#C81E2B' }
  },
  {
    id: 'vario_led_old',
    name: 'Honda Vario 150 LED Old',
    body_style: 'vario_led_old',
    category: 'MATIC',
    transmission: 'matic_cvt',
    default_plate: 'KT 3190 BA',
    default_ring: 14,
    default_rim_style: 'palang',
    price: 0,
    sound_type: '4t_boreup',
    stats: { max_rpm: 11400, peak_torque_rpm: 8600, base_hp: 18.0, weight_kg: 104, cvt_engagement_rpm: 4100 },
    visual: { body_color: '#F8FAFC', strip_1: '#DC2626', strip_2: '#1E293B', rim_color: '#D97724', trellis_color: '#DC2626' }
  },
  {
    id: 'vario_kzr',
    name: 'Honda Vario 125 KZR',
    body_style: 'vario_kzr',
    category: 'MATIC',
    transmission: 'matic_cvt',
    default_plate: 'KT 5512 MZ',
    default_ring: 14,
    default_rim_style: 'palang',
    price: 0,
    sound_type: '4t_boreup',
    stats: { max_rpm: 11200, peak_torque_rpm: 8400, base_hp: 17.2, weight_kg: 105, cvt_engagement_rpm: 4000 },
    visual: { body_color: '#1E3A8A', strip_1: '#FACC15', strip_2: '#F8FAFC', rim_color: '#E5E7EB', trellis_color: '#1D4ED8' }
  },
  {
    id: 'vario_karbu',
    name: 'Honda Vario 110 Karbu',
    body_style: 'vario_karbu',
    category: 'MATIC',
    transmission: 'matic_cvt',
    default_plate: 'KT 2471 YK',
    default_ring: 17,
    default_rim_style: 'jari',
    price: 0,
    sound_type: '4t_karbu',
    stats: { max_rpm: 11000, peak_torque_rpm: 8200, base_hp: 16.0, weight_kg: 96, cvt_engagement_rpm: 4300 },
    visual: { body_color: '#E84A9C', strip_1: '#F8FAFC', strip_2: '#111827', rim_color: '#D97724', trellis_color: '#E84A9C' }
  },
  {
    id: 'beat_karbu',
    name: 'Honda Beat Karbu 110',
    body_style: 'beat_karbu',
    category: 'MATIC',
    transmission: 'matic_cvt',
    default_plate: 'KT 6084 AA',
    default_ring: 17,
    default_rim_style: 'jari',
    price: 0,
    sound_type: '4t_karbu',
    stats: { max_rpm: 11300, peak_torque_rpm: 8500, base_hp: 16.8, weight_kg: 89, cvt_engagement_rpm: 4400 },
    visual: { body_color: '#DC2626', strip_1: '#F8FAFC', strip_2: '#111827', rim_color: '#22D3EE', trellis_color: '#DC2626' }
  },
  {
    id: 'mio_sporty',
    name: 'Yamaha Mio Sporty 5TL',
    body_style: 'mio_sporty',
    category: 'MATIC',
    transmission: 'matic_cvt',
    default_plate: 'KT 3915 BA',
    default_ring: 17,
    default_rim_style: 'jari',
    price: 0,
    sound_type: '4t_karbu',
    stats: { max_rpm: 11600, peak_torque_rpm: 8900, base_hp: 17.5, weight_kg: 87, cvt_engagement_rpm: 4600 },
    visual: { body_color: '#FACC15', strip_1: '#111318', strip_2: '#E5E7EB', rim_color: '#D97724', trellis_color: '#EAB308' }
  },
  {
    id: 'mio_smile',
    name: 'Yamaha Mio Smile',
    body_style: 'mio_smile',
    category: 'MATIC',
    transmission: 'matic_cvt',
    default_plate: 'KT 4418 YK',
    default_ring: 17,
    default_rim_style: 'jari',
    price: 0,
    sound_type: '4t_karbu',
    stats: { max_rpm: 11500, peak_torque_rpm: 8750, base_hp: 17.3, weight_kg: 88, cvt_engagement_rpm: 4500 },
    visual: { body_color: '#22D3EE', strip_1: '#0F172A', strip_2: '#F8FAFC', rim_color: '#E5E7EB', trellis_color: '#0891B2' }
  },
  {
    id: 'mio_m3',
    name: 'Yamaha Mio M3 125',
    body_style: 'mio_m3',
    category: 'MATIC',
    transmission: 'matic_cvt',
    default_plate: 'KT 5192 C',
    default_ring: 14,
    default_rim_style: 'palang',
    price: 0,
    sound_type: '4t_boreup',
    stats: { max_rpm: 11400, peak_torque_rpm: 8650, base_hp: 17.8, weight_kg: 92, cvt_engagement_rpm: 4300 },
    visual: { body_color: '#111318', strip_1: '#22C55E', strip_2: '#F8FAFC', rim_color: '#D97724', trellis_color: '#16A34A' }
  }
];

class DragGameApp {
  constructor() {
    this.mode = 'GARAGE';
    this.quality = 'FHD';
    this.camYaw = 0.68;
    this.isDragging = false;
    this.lastX = 0;
    this.countdownTimers = [];
    this.particles = [];

    this.state = this.loadState();
    this.audio = new window.ExhaustAudio();
    this.physics = new window.DragPhysics();
    this.garage = new window.GarageManager(this.state, () => {
      this.saveState();
      this.syncUI();
      this.rebuildPlayerBike3D();
    });

    this.injectModeSelectors();
    this.initThree();
    this.bindUI();
    this.loadRemoteConfig();
  }

  injectModeSelectors() {
    const garageHeader = document.getElementById('garage-header');
    if (!garageHeader) return;

    const modeBtn = document.createElement('button');
    modeBtn.id = 'btn-select-mode';
    modeBtn.className = 'glass-pill title-pill';
    modeBtn.style.cursor = 'pointer';
    modeBtn.style.borderColor = '#22d3ee';
    modeBtn.textContent = 'MODE: 201M DRAG';
    modeBtn.onclick = () => {
      const order = ['201M', '800M', 'SUNMORI'];
      const next = order[(order.indexOf(this.physics.raceMode) + 1) % order.length];
      this.physics.raceMode = next;
      const labels = { '201M': 'MODE: 201M DRAG', '800M': 'MODE: 800M DRAG', 'SUNMORI': 'MODE: SUNMORI RIDE' };
      modeBtn.textContent = labels[next];
    };

    const rivalBtn = document.createElement('button');
    rivalBtn.id = 'btn-select-rival';
    rivalBtn.className = 'glass-pill title-pill';
    rivalBtn.style.cursor = 'pointer';
    rivalBtn.textContent = 'LAWAN: SUNMORI KT';
    rivalBtn.onclick = () => {
      this.physics.rivalLevel = (this.physics.rivalLevel + 1) % 3;
      const names = ['LAWAN: PEMULA', 'LAWAN: SUNMORI KT', 'LAWAN: RAJA LIARAN'];
      rivalBtn.textContent = names[this.physics.rivalLevel];
    };

    garageHeader.appendChild(modeBtn);
    garageHeader.appendChild(rivalBtn);
  }

  loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem('drag201m_state_v3'));
      if (saved && Array.isArray(saved.bikes) && saved.bikes.length >= 8) return saved;
    } catch (_) {}
    return {
      version: '1.2.0',
      coins: 5145,
      selectedBikeId: 'vario_150_gen2',
      unlocked: FALLBACK_BIKES.map((b) => b.id),
      bikes: FALLBACK_BIKES,
      custom: {}
    };
  }

  saveState() {
    localStorage.setItem('drag201m_state_v3', JSON.stringify(this.state));
  }

  async loadRemoteConfig() {
    try {
      const bust = `?t=${Date.now()}`;
      const vRes = await fetch('./remote-config/version.json' + bust);
      if (vRes.ok) {
        const vData = await vRes.json();
        const bRes = await fetch((vData.bikes_url || './remote-config/bikes.json') + bust);
        if (bRes.ok) {
          const bData = await bRes.json();
          if (Array.isArray(bData.bikes) && bData.bikes.length > 0) {
            this.state.bikes = bData.bikes;
            bData.bikes.forEach((b) => {
              if (b.price === 0 && !this.state.unlocked.includes(b.id)) {
                this.state.unlocked.push(b.id);
              }
            });
            if (!this.state.bikes.some((b) => b.id === this.state.selectedBikeId)) {
              this.state.selectedBikeId = this.state.bikes[0].id;
            }
          }
        }
        if (vData.version && vData.version !== this.state.version) {
          this.state.version = vData.version;
          this.showToast(`OTA Update v${vData.version}: ${vData.release_note || 'Konten baru dimuat!'}`);
        }
        document.getElementById('version-badge').textContent = `v${vData.version || this.state.version}`;
      }
    } catch (_) {}
    this.saveState();
    this.syncUI();
    this.garage.renderPanel();
    this.rebuildPlayerBike3D();
  }

  showToast(msg) {
    const el = document.getElementById('ota-toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    setTimeout(() => el.classList.add('hidden'), 4500);
  }

  initThree() {
    const canvas = document.getElementById('game-canvas');
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.25;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 450);

    this.garageGroup = new THREE.Group();
    this.raceGroup = new THREE.Group();
    this.particleGroup = new THREE.Group();
    this.scene.add(this.garageGroup);
    this.scene.add(this.raceGroup);
    this.scene.add(this.particleGroup);

    this.buildGarageEnvironment();
    this.buildRaceEnvironment();

    this.playerBikeGroup = new THREE.Group();
    this.rivalBikeGroup = new THREE.Group();
    this.scene.add(this.playerBikeGroup);
    this.scene.add(this.rivalBikeGroup);

    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  buildGarageEnvironment() {
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 24),
      new THREE.MeshStandardMaterial({ color: 0x1a2029, roughness: 0.32, metalness: 0.5 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.garageGroup.add(floor);

    const backWall = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 10),
      new THREE.MeshStandardMaterial({ color: 0x12161d, roughness: 0.85 })
    );
    backWall.position.set(0, 5, -5.5);
    this.garageGroup.add(backWall);

    // Lemari perkakas bengkel di latar belakang
    const cabinet = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 1.5, 0.65),
      new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.45, metalness: 0.3 })
    );
    cabinet.position.set(-3.8, 0.75, -3.8);
    this.garageGroup.add(cabinet);

    // Pencahayaan studio 3 titik agar lekukan bodi melengkung terlihat realistis
    const keySpot = new THREE.SpotLight(0xf0f9ff, 3.8, 22, Math.PI / 4, 0.5, 1);
    keySpot.position.set(1.8, 5.5, 2.4);
    keySpot.castShadow = true;
    this.garageGroup.add(keySpot);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.35);
    rimLight.position.set(-2.5, 3.2, -2.5);
    this.garageGroup.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xfef3c7, 0.95);
    fillLight.position.set(2.5, 1.8, 2.0);
    this.garageGroup.add(fillLight);

    this.garageGroup.add(new THREE.AmbientLight(0x94a3b8, 0.75));

    // Paddock stand tubular melengkung
    const standMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.25 });
    const standCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.18, 0.03, -0.95),
      new THREE.Vector3(-0.18, 0.03, -0.68),
      new THREE.Vector3(-0.15, 0.31, -0.72),
      new THREE.Vector3(0.15, 0.31, -0.72),
      new THREE.Vector3(0.18, 0.03, -0.68),
      new THREE.Vector3(0.18, 0.03, -0.95)
    ]);
    const stand = new THREE.Mesh(new THREE.TubeGeometry(standCurve, 28, 0.018, 10, false), standMat);
    this.garageGroup.add(stand);
  }

  createGraffitiTexture() {
    const cv = document.createElement('canvas');
    cv.width = 512;
    cv.height = 256;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, 0, 512, 256);

    ctx.fillStyle = '#f97316';
    ctx.font = 'bold 46px Impact, sans-serif';
    ctx.fillText('DRAG 201M', 38, 110);

    ctx.fillStyle = '#22d3ee';
    ctx.font = 'bold 42px Impact, sans-serif';
    ctx.fillText('SUNMORI KT', 235, 185);

    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 6;
    ctx.strokeRect(24, 58, 245, 70);

    const tex = new THREE.CanvasTexture(cv);
    tex.wrapS = THREE.RepeatWrapping;
    tex.repeat.set(18, 1);
    return tex;
  }

  buildRaceEnvironment() {
    this.raceGroup.visible = false;
    this.scene.fog = new THREE.FogExp2(0x1e293b, 0.0045);

    const sun = new THREE.DirectionalLight(0xfffbeb, 1.7);
    sun.position.set(12, 24, 15);
    this.raceGroup.add(sun);
    this.raceGroup.add(new THREE.AmbientLight(0x93c5fd, 0.9));

    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 1700),
      new THREE.MeshStandardMaterial({ color: 0x262b33, roughness: 0.82 })
    );
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0, 820);
    this.raceGroup.add(road);

    const lineMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    for (let z = 0; z < 1600; z += 7) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 3.4), lineMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, 0.01, z);
      this.raceGroup.add(dash);
    }

    [201, 800, 1500].forEach((dist) => {
      const fLine = new THREE.Mesh(
        new THREE.PlaneGeometry(12, 0.9),
        new THREE.MeshBasicMaterial({ color: dist === 201 ? 0x22d3ee : 0xfacc15 })
      );
      fLine.rotation.x = -Math.PI / 2;
      fLine.position.set(0, 0.02, dist);
      this.raceGroup.add(fLine);
    });

    const wallMat = new THREE.MeshStandardMaterial({ map: this.createGraffitiTexture(), roughness: 0.85 });
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.2, 1650), wallMat);
    leftWall.position.set(-7.2, 1.6, 800);
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.2, 1650), wallMat);
    rightWall.position.set(7.2, 1.6, 800);
    this.raceGroup.add(leftWall, rightWall);

    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 });
    const specShirtColors = [0xef4444, 0x22d3ee, 0xfacc15, 0x22c55e, 0xf8fafc];
    for (let z = 14; z < 1550; z += 34) {
      const pLeft = new THREE.Mesh(new THREE.BoxGeometry(1.1, 8.2, 1.1), pillarMat);
      pLeft.position.set(-6.5, 4.1, z);
      this.raceGroup.add(pLeft);

      const deck = new THREE.Mesh(new THREE.BoxGeometry(15.5, 0.9, 14), pillarMat);
      deck.position.set(0, 8.4, z);
      this.raceGroup.add(deck);

      if (z < 900) {
        const person = new THREE.Group();
        const body = new THREE.Mesh(
          new THREE.CylinderGeometry(0.16, 0.19, 0.85, 10),
          new THREE.MeshStandardMaterial({ color: specShirtColors[(z / 34) % specShirtColors.length] })
        );
        body.position.y = 0.85;
        const head = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 10, 10),
          new THREE.MeshStandardMaterial({ color: 0x1e293b })
        );
        head.position.y = 1.42;
        person.add(body, head);
        person.position.set(z % 68 === 0 ? -5.8 : 5.8, 0, z + 4);
        this.raceGroup.add(person);
      }
    }
  }

  createPlateTexture(plateText) {
    const cv = document.createElement('canvas');
    cv.width = 256;
    cv.height = 112;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, 256, 112);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.strokeRect(6, 6, 244, 100);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(plateText || 'KT 4829 YK', 128, 62);
    ctx.font = 'bold 18px monospace';
    ctx.fillText('08 . 29', 175, 92);

    return new THREE.CanvasTexture(cv);
  }

  // Membuat panel bodi melengkung halus (ExtrudeGeometry beveled) tanpa kotak kaku
  createSculptedPanel(points2D, thickness, bevel, material) {
    const shape = new THREE.Shape();
    shape.moveTo(points2D[0][0], points2D[0][1]);
    for (let i = 1; i < points2D.length; i++) {
      const prev = points2D[i - 1];
      const curr = points2D[i];
      const midX = (prev[0] + curr[0]) * 0.5;
      const midY = (prev[1] + curr[1]) * 0.5;
      shape.quadraticCurveTo(prev[0], prev[1], midX, midY);
    }
    shape.closePath();

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: thickness,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: bevel,
      bevelThickness: bevel
    });
    geom.center();
    // Putar agar sumbu X2D menjadi panjang Z motor (depan-belakang), Y2D menjadi tinggi Y
    geom.rotateY(Math.PI / 2);
    return new THREE.Mesh(geom, material);
  }

  createRiderMesh(helmetColor = 0x22c55e) {
    const rider = new THREE.Group();
    const suitMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.6 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, roughness: 0.35 });

    const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), suitMat);
    pelvis.scale.set(1.1, 0.7, 1.0);
    pelvis.position.set(0, 0.88, -0.3);
    rider.add(pelvis);

    [-0.17, 0.17].forEach((xSide) => {
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.048, 0.42, 10), suitMat);
      thigh.position.set(xSide, 0.75, -0.1);
      thigh.rotation.x = 1.05;
      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.038, 0.38, 10), suitMat);
      shin.position.set(xSide, 0.52, 0.07);
      rider.add(thigh, shin);
    });

    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.94, -0.28);

    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.13, 0.44, 12), suitMat);
    chest.scale.set(1.15, 1, 0.75);
    chest.position.set(0, 0.21, 0.06);
    chest.rotation.x = 0.45;

    const chestAccent = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.152, 0.08, 12), stripeMat);
    chestAccent.scale.set(1.15, 1, 0.76);
    chestAccent.position.set(0, 0.25, 0.08);
    chestAccent.rotation.x = 0.45;
    torsoGroup.add(chest, chestAccent);

    const helmet = new THREE.Mesh(
      new THREE.SphereGeometry(0.145, 18, 16),
      new THREE.MeshPhysicalMaterial({ color: helmetColor, roughness: 0.15, clearcoat: 1.0 })
    );
    helmet.scale.set(0.95, 1.0, 1.12);
    helmet.position.set(0, 0.5, 0.22);

    const visor = new THREE.Mesh(
      new THREE.SphereGeometry(0.138, 16, 12, 0, Math.PI, 0.25, 0.55),
      new THREE.MeshPhysicalMaterial({ color: 0x050810, roughness: 0.05, metalness: 0.9 })
    );
    visor.rotation.y = -Math.PI / 2;
    visor.position.set(0, 0.5, 0.24);
    torsoGroup.add(helmet, visor);

    [-0.2, 0.2].forEach((xArm) => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.46, 10), suitMat);
      arm.position.set(xArm, 0.3, 0.34);
      arm.rotation.x = 1.25;
      torsoGroup.add(arm);
    });

    rider.add(torsoGroup);
    rider.userData.torso = torsoGroup;
    return rider;
  }

  buildMotorcycleMesh(bike, cfg, withRider = false, helmetColor = 0x22c55e) {
    const root = new THREE.Group();
    const isMatic = bike.category === 'MATIC';
    const style = bike.body_style || 'vario_led_new';
    const ring = cfg.ring_size || 14;
    const isJari = cfg.rim_style === 'jari';

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(cfg.body_color),
      roughness: 0.16,
      metalness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06
    });

    const strip1Mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(cfg.strip_1),
      roughness: 0.2,
      metalness: 0.25,
      clearcoat: 1.0
    });

    const strip2Mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(cfg.strip_2),
      roughness: 0.22,
      metalness: 0.2,
      clearcoat: 1.0
    });

    const trellisMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(cfg.trellis_color),
      metalness: 0.65,
      roughness: 0.28
    });

    const rimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(cfg.rim_color),
      metalness: 0.88,
      roughness: 0.2
    });

    const darkPlasticMat = new THREE.MeshStandardMaterial({ color: 0x161920, roughness: 0.75 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xdbeafe, metalness: 0.92, roughness: 0.16 });
    const goldForkMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.88, roughness: 0.22 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111317, roughness: 0.86 });

    // 1. RODA DEPAN & BELAKANG (Silinder profil ban bulat + cakram wave + velg ring 12/14/17)
    const rimRadius = ring === 17 ? 0.245 : (ring === 12 ? 0.175 : 0.205);
    const tireTube = ring === 17 ? 0.036 : (ring === 12 ? 0.075 : 0.062);
    const wheelCenterY = rimRadius + tireTube + 0.03;
    const wheels = [];

    [-0.68, 0.72].forEach((zPos, idx) => {
      const wheel = new THREE.Group();
      const tire = new THREE.Mesh(new THREE.TorusGeometry(rimRadius + tireTube * 0.75, tireTube, 18, 36), tireMat);
      tire.rotation.y = Math.PI / 2;

      const rim = new THREE.Mesh(new THREE.TorusGeometry(rimRadius, isJari ? 0.014 : 0.021, 12, 32), rimMat);
      rim.rotation.y = Math.PI / 2;

      // Tromol tengah & piringan cakram depan
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.11, 16), chromeMat);
      hub.rotation.z = Math.PI / 2;
      wheel.add(tire, rim, hub);

      if (idx === 1) {
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(rimRadius * 0.68, rimRadius * 0.68, 0.008, 24), chromeMat);
        disc.rotation.z = Math.PI / 2;
        disc.position.x = 0.055;
        wheel.add(disc);
      }

      const spokeCount = isJari ? 18 : 5;
      const spokeThick = isJari ? 0.0045 : 0.015;
      for (let i = 0; i < spokeCount; i++) {
        const spoke = new THREE.Mesh(new THREE.CylinderGeometry(spokeThick, spokeThick, rimRadius * 1.9, 6), rimMat);
        spoke.rotation.x = (i * Math.PI) / spokeCount;
        wheel.add(spoke);
      }

      wheel.position.set(0, wheelCenterY, zPos);
      root.add(wheel);
      wheels.push(wheel);
    });

    // 2. SUSPENSI DEPAN (USD Gold + Segitiga + Spakbor Depan Aerodinamis)
    [-0.085, 0.085].forEach((xFork) => {
      const forkTube = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.016, 0.64, 12), goldForkMat);
      forkTube.position.set(xFork, 0.62, 0.57);
      forkTube.rotation.x = -0.34;
      root.add(forkTube);
    });

    const fenderCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, wheelCenterY + rimRadius + 0.05, 0.52),
      new THREE.Vector3(0, wheelCenterY + rimRadius + 0.11, 0.72),
      new THREE.Vector3(0, wheelCenterY + rimRadius + 0.04, 0.92)
    ]);
    const frontFender = new THREE.Mesh(new THREE.TubeGeometry(fenderCurve, 14, 0.065, 10, false), bodyMat);
    frontFender.scale.set(1.2, 0.45, 1);
    root.add(frontFender);

    // 3. RANGKA TRALIS TUBULAR MERAH (Seperti gambar referensi)
    const frameLines = [
      [new THREE.Vector3(-0.11, 0.36, -0.35), new THREE.Vector3(-0.11, 0.36, 0.28), new THREE.Vector3(-0.08, 0.66, 0.45)],
      [new THREE.Vector3(0.11, 0.36, -0.35), new THREE.Vector3(0.11, 0.36, 0.28), new THREE.Vector3(0.08, 0.66, 0.45)],
      [new THREE.Vector3(-0.11, 0.54, -0.55), new THREE.Vector3(-0.11, 0.5, -0.15), new THREE.Vector3(-0.11, 0.36, 0.05)],
      [new THREE.Vector3(0.11, 0.54, -0.55), new THREE.Vector3(0.11, 0.5, -0.15), new THREE.Vector3(0.11, 0.36, 0.05)]
    ];
    frameLines.forEach((pts) => {
      const curve = new THREE.CatmullRomCurve3(pts);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.014, 8, false), trellisMat);
      root.add(tube);
    });

    // 4. MESIN TERBUKA, CVT & SHOCK BELAKANG TABUNG EMAS
    const engineBlock = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.26, 16), chromeMat);
    engineBlock.rotation.z = Math.PI / 2;
    engineBlock.position.set(0, 0.38, isMatic ? -0.34 : 0.02);
    root.add(engineBlock);

    const cylinderHead = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.22, 14), chromeMat);
    cylinderHead.position.set(0, 0.48, isMatic ? -0.16 : 0.12);
    cylinderHead.rotation.x = isMatic ? 1.15 : 0.35;
    root.add(cylinderHead);

    // Shockbreaker belakang tabung emas
    const rearShock = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.34, 12), goldForkMat);
    rearShock.position.set(-0.12, 0.54, -0.56);
    rearShock.rotation.x = -0.35;
    root.add(rearShock);

    // 5. BODI UTAMA PAHAATAN KURVA HALUS (ExtrudeGeometry Beveled)
    const isSlim = ['mio_sporty', 'mio_smile', 'beat_karbu', 'vario_karbu'].includes(style);
    const bodyDepth = isSlim ? 0.21 : 0.27;

    if (isMatic) {
      // Bodi Belakang Meruncing ke Ekor (Side Fairing + Tail)
      const tailPoints = [
        [-0.78, 0.84], [-0.45, 0.82], [-0.12, 0.74], [-0.08, 0.52],
        [-0.36, 0.48], [-0.68, 0.66]
      ];
      const rearBody = this.createSculptedPanel(tailPoints, bodyDepth, 0.025, bodyMat);
      rearBody.position.set(0, 0.68, -0.42);
      root.add(rearBody);

      // Strip Layer 1 & Layer 2 menempel aerodinamis di samping bodi
      const decal1Points = [
        [-0.72, 0.79], [-0.35, 0.75], [-0.22, 0.63], [-0.58, 0.68]
      ];
      const strip1Mesh = this.createSculptedPanel(decal1Points, bodyDepth + 0.012, 0.01, strip1Mat);
      strip1Mesh.position.set(0, 0.69, -0.45);
      root.add(strip1Mesh);

      const decal2Points = [
        [-0.64, 0.72], [-0.28, 0.67], [-0.24, 0.58], [-0.54, 0.63]
      ];
      const strip2Mesh = this.createSculptedPanel(decal2Points, bodyDepth + 0.016, 0.008, strip2Mat);
      strip2Mesh.position.set(0, 0.66, -0.43);
      root.add(strip2Mesh);

      // Dek Kaki & Sayap Depan Tajam (Front Shield / Tameng)
      const frontPoints = [
        [0.24, 0.42], [0.34, 0.88], [0.52, 0.94], [0.64, 0.64], [0.46, 0.42]
      ];
      const frontCowl = this.createSculptedPanel(frontPoints, bodyDepth + 0.02, 0.028, bodyMat);
      frontCowl.position.set(0, 0.68, 0.42);
      root.add(frontCowl);

      // Sayap Samping Depan beraksen Strip 1
      const wingPoints = [
        [0.28, 0.52], [0.38, 0.82], [0.56, 0.74], [0.44, 0.48]
      ];
      const frontWing = this.createSculptedPanel(wingPoints, bodyDepth + 0.032, 0.012, strip1Mat);
      frontWing.position.set(0, 0.66, 0.42);
      root.add(frontWing);

      // Jok Slim Drag Contoured
      const seatPoints = [
        [-0.68, 0.85], [-0.35, 0.84], [-0.14, 0.78], [-0.16, 0.73], [-0.66, 0.78]
      ];
      const seat = this.createSculptedPanel(seatPoints, bodyDepth - 0.03, 0.02, darkPlasticMat);
      seat.position.set(0, 0.81, -0.41);
      root.add(seat);
    } else {
      // Bodi Motor Kopling (Satria FU / Ninja 150 RR)
      const sportPoints = [
        [-0.76, 0.86], [-0.38, 0.8], [-0.1, 0.74], [0.22, 0.88],
        [0.56, 0.82], [0.52, 0.52], [0.16, 0.48], [-0.35, 0.58]
      ];
      const sportBody = this.createSculptedPanel(sportPoints, bodyDepth, 0.026, bodyMat);
      sportBody.position.set(0, 0.72, -0.08);
      root.add(sportBody);

      const sportDecal = this.createSculptedPanel(
        [[-0.65, 0.8], [-0.15, 0.72], [0.46, 0.76], [0.36, 0.6], [-0.45, 0.66]],
        bodyDepth + 0.016,
        0.01,
        strip1Mat
      );
      sportDecal.position.set(0, 0.72, -0.08);
      root.add(sportDecal);

      const seat = this.createSculptedPanel(
        [[-0.66, 0.87], [-0.28, 0.82], [-0.12, 0.77], [-0.15, 0.72], [-0.64, 0.8]],
        bodyDepth - 0.03,
        0.02,
        darkPlasticMat
      );
      seat.position.set(0, 0.82, -0.38);
      root.add(seat);
    }

    // 6. BATOK STANG, SPION & STANG DRAG RUNDOWN
    const headPod = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), bodyMat);
    headPod.scale.set(1.25, 0.68, 1.15);
    headPod.position.set(0, 0.99, 0.36);
    root.add(headPod);

    const visor = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 10), darkPlasticMat);
    visor.scale.set(1.05, 0.65, 1.1);
    visor.position.set(0, 1.04, 0.4);
    root.add(visor);

    // Stang Kiri & Kanan + Handgrip
    [-0.25, 0.25].forEach((xBar) => {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.24, 10), darkPlasticMat);
      bar.rotation.z = Math.PI / 2 - (xBar > 0 ? 0.14 : -0.14);
      bar.position.set(xBar * 0.75, 0.96, 0.33);
      root.add(bar);
    });

    // 7. LAMPU DEPAN LED DRL ICY CYAN / BOHLAM & PLAT NOMOR KT
    const lampOnHead = ['mio_sporty', 'beat_karbu'].includes(style);
    const isLed = ['vario_led_new', 'vario_led_old', 'aerox'].includes(style);
    const lampColor = isLed ? 0x67e8f9 : 0xfef08a;

    const headlight = new THREE.Mesh(
      new THREE.SphereGeometry(lampOnHead ? 0.075 : 0.11, 14, 10),
      new THREE.MeshBasicMaterial({ color: lampColor })
    );
    headlight.scale.set(1.45, 0.48, 0.55);
    headlight.position.set(0, lampOnHead ? 0.99 : 0.74, lampOnHead ? 0.48 : 0.61);
    root.add(headlight);

    const plateTex = this.createPlateTexture(cfg.plate);
    const frontPlate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.21, 0.09),
      new THREE.MeshBasicMaterial({ map: plateTex })
    );
    frontPlate.position.set(0, 0.87, 0.56);
    frontPlate.rotation.x = -0.42;
    root.add(frontPlate);

    const rearPlate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.21, 0.09),
      new THREE.MeshBasicMaterial({ map: plateTex })
    );
    rearPlate.position.set(0, 0.61, -0.82);
    rearPlate.rotation.y = Math.PI;
    rearPlate.rotation.x = 0.25;
    root.add(rearPlate);

    // 8. KNALPOT RACING STAINLESS + LEHERAN MELENGKUNG + SILENCER TITANIUM BIRU
    const headerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.06, 0.42, isMatic ? -0.16 : 0.12),
      new THREE.Vector3(0.16, 0.26, -0.05),
      new THREE.Vector3(0.18, 0.31, -0.34)
    ]);
    const headerPipe = new THREE.Mesh(new THREE.TubeGeometry(headerCurve, 18, 0.022, 10, false), chromeMat);
    root.add(headerPipe);

    const silencer = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.044, 0.38, 18), chromeMat);
    silencer.position.set(0.2, 0.43, -0.52);
    silencer.rotation.x = Math.PI / 2 - 0.52;
    root.add(silencer);

    const blueTip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.053, 0.053, 0.11, 18),
      new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.92, roughness: 0.14 })
    );
    blueTip.position.set(0.2, 0.53, -0.69);
    blueTip.rotation.x = Math.PI / 2 - 0.52;
    root.add(blueTip);

    let rider = null;
    if (withRider) {
      rider = this.createRiderMesh(helmetColor);
      root.add(rider);
    }

    root.userData = { wheels, wheelRadius: wheelCenterY, rider };
    return root;
  }

  spawnParticle(pos, vel, color, size, life) {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(size, 6, 6),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 })
    );
    mesh.position.copy(pos);
    this.particleGroup.add(mesh);
    this.particles.push({ mesh, vel, life, maxLife: life });
  }

  updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particleGroup.remove(p.mesh);
        this.particles.splice(i, 1);
      } else {
        p.mesh.position.addScaledVector(p.vel, dt);
        p.mesh.scale.addScalar(dt * 1.8);
        p.mesh.material.opacity = (p.life / p.maxLife) * 0.75;
      }
    }
  }

  rebuildPlayerBike3D(withRider = false) {
    const bike = this.garage.getCurrentBike();
    if (!bike) return;
    const cfg = this.garage.getBikeConfig(bike);

    this.playerBikeGroup.clear();
    this.playerBikeGroup.add(this.buildMotorcycleMesh(bike, cfg, withRider, 0x22c55e));
  }

  syncUI() {
    document.getElementById('coin-display').textContent = this.state.coins.toLocaleString('id-ID');
    const bike = this.garage.getCurrentBike();
    if (!bike) return;
    const cfg = this.garage.getBikeConfig(bike);

    const isKopling = bike.transmission === 'kopling_manual';
    document.getElementById('trans-badge').textContent = `${isKopling ? 'KOPLING 6-SPEED' : 'MATIC CVT'} • R${cfg.ring_size}`;
    document.getElementById('btn-clutch').classList.toggle('hidden', !isKopling);
    document.getElementById('gear-box').classList.toggle('hidden', !isKopling);
  }

  enterRaceMode() {
    this.audio.init();
    this.mode = 'RACE';
    this.garageGroup.visible = false;
    this.raceGroup.visible = true;
    this.rebuildPlayerBike3D(true);

    document.getElementById('garage-header').classList.add('hidden');
    document.getElementById('garage-bottom').classList.add('hidden');
    document.getElementById('btn-play').classList.add('hidden');

    document.getElementById('race-header').classList.remove('hidden');
    document.getElementById('quality-bar').classList.remove('hidden');
    document.getElementById('btn-home').classList.remove('hidden');
    document.getElementById('race-overlays').classList.remove('hidden');
    document.getElementById('race-hud').classList.remove('hidden');
    document.getElementById('finish-modal').classList.add('hidden');

    const titleMap = { '201M': '201 M DRAG', '800M': '800 M DRAG', 'SUNMORI': 'SUNMORI FLYOVER' };
    document.getElementById('race-mode-title').textContent = titleMap[this.physics.raceMode] || '201 M DRAG';

    this.syncUI();
    this.startRaceCountdown();
  }

  enterGarageMode() {
    this.mode = 'GARAGE';
    this.audio.mute();
    this.clearCountdowns();
    this.rebuildPlayerBike3D(false);

    this.garageGroup.visible = true;
    this.raceGroup.visible = false;
    this.rivalBikeGroup.visible = false;

    this.playerBikeGroup.position.set(0, 0.05, 0);
    this.playerBikeGroup.rotation.set(0, 0, 0);

    document.getElementById('garage-header').classList.remove('hidden');
    document.getElementById('garage-bottom').classList.remove('hidden');
    document.getElementById('btn-play').classList.remove('hidden');

    document.getElementById('race-header').classList.add('hidden');
    document.getElementById('quality-bar').classList.add('hidden');
    document.getElementById('btn-home').classList.add('hidden');
    document.getElementById('race-overlays').classList.add('hidden');
    document.getElementById('race-hud').classList.add('hidden');
    document.getElementById('finish-modal').classList.add('hidden');

    this.garage.renderPanel();
  }

  clearCountdowns() {
    this.countdownTimers.forEach((id) => clearTimeout(id));
    this.countdownTimers = [];
  }

  startRaceCountdown() {
    this.clearCountdowns();
    this.physics.reset();
    document.getElementById('finish-modal').classList.add('hidden');
    document.getElementById('race-banner').classList.add('hidden');

    const rivalBike = this.state.bikes[(this.state.bikes.findIndex((b) => b.id === this.state.selectedBikeId) + 1) % this.state.bikes.length];
    this.rivalBikeGroup.clear();
    this.rivalBikeGroup.add(this.buildMotorcycleMesh(rivalBike, this.garage.getBikeConfig(rivalBike), true, 0xfacc15));
    this.rivalBikeGroup.visible = true;

    const bulbs = ['bulb-1', 'bulb-2', 'bulb-3', 'bulb-4'];
    bulbs.forEach((id) => document.getElementById(id).classList.remove('on'));

    if (this.physics.raceMode === 'SUNMORI') {
      document.getElementById('bulb-4').classList.add('on');
      document.getElementById('tree-status').textContent = 'SUNMORI MODE - GAS BEBAS!';
      this.physics.phase = 'RACING';
      this.physics.greenTimestamp = performance.now();
      return;
    }

    document.getElementById('tree-status').textContent = 'SIAP DI GARIS START...';
    [1, 2, 3].forEach((step, idx) => {
      const t = setTimeout(() => {
        if (this.physics.phase !== 'COUNTDOWN') return;
        this.physics.countdownStep = step;
        document.getElementById(`bulb-${step}`).classList.add('on');
      }, (idx + 1) * 750);
      this.countdownTimers.push(t);
    });

    const greenT = setTimeout(() => {
      if (this.physics.phase !== 'COUNTDOWN') return;
      document.getElementById('bulb-4').classList.add('on');
      document.getElementById('tree-status').textContent = 'GO!! GAS POLL!';
      this.physics.phase = 'RACING';
      this.physics.greenTimestamp = performance.now();
    }, 3100);
    this.countdownTimers.push(greenT);
  }

  showRaceBanner(text) {
    const b = document.getElementById('race-banner');
    b.textContent = text;
    b.classList.remove('hidden');
    clearTimeout(this.bannerTimer);
    this.bannerTimer = setTimeout(() => b.classList.add('hidden'), 1400);
  }

  drawAnalogGauge(canvasId, ratio, maxLabel, accent) {
    const cv = document.getElementById(canvasId);
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const cx = 65, cy = 68, r = 52;
    ctx.clearRect(0, 0, 130, 130);

    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 0.75, Math.PI * 2.25);
    ctx.stroke();

    ctx.strokeStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 1.9, Math.PI * 2.25);
    ctx.stroke();

    const angle = Math.PI * 0.75 + Math.min(1, Math.max(0, ratio)) * Math.PI * 1.5;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle) * (r - 8), cy + Math.sin(angle) * (r - 8));
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 9px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(maxLabel, cx, cy + 28);
  }

  bindUI() {
    document.getElementById('btn-play').onclick = () => this.enterRaceMode();
    document.getElementById('btn-home').onclick = () => this.enterGarageMode();
    document.getElementById('btn-finish-garage').onclick = () => this.enterGarageMode();
    document.getElementById('btn-race-again').onclick = () => this.startRaceCountdown();

    document.getElementById('btn-reset').onclick = () => {
      if (this.mode === 'GARAGE') this.camYaw = 0.68;
      else this.startRaceCountdown();
    };

    document.querySelectorAll('#garage-dock .dock-btn[data-tab]').forEach((btn) => {
      btn.onclick = () => this.garage.setTab(btn.dataset.tab);
    });

    document.querySelectorAll('#quality-bar .q-btn').forEach((btn) => {
      btn.onclick = () => {
        document.querySelectorAll('#quality-bar .q-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const map = { SD: 0.65, HD: 1.0, FHD: Math.min(2, window.devicePixelRatio || 1.5) };
        this.renderer.setPixelRatio(map[btn.dataset.q] || 1);
      };
    });

    const canvas = document.getElementById('game-canvas');
    canvas.addEventListener('pointerdown', (e) => {
      this.isDragging = true;
      this.lastX = e.clientX;
    });
    window.addEventListener('pointermove', (e) => {
      if (!this.isDragging || this.mode !== 'GARAGE') return;
      this.camYaw -= (e.clientX - this.lastX) * 0.008;
      this.lastX = e.clientX;
    });
    window.addEventListener('pointerup', () => { this.isDragging = false; });

    const bindHold = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      const set = (v) => (e) => {
        e.preventDefault();
        this.audio.init();
        this.physics.inputs[key] = v;
        el.classList.toggle('pressed', v);
      };
      el.addEventListener('pointerdown', set(true));
      el.addEventListener('pointerup', set(false));
      el.addEventListener('pointerleave', set(false));
      el.addEventListener('pointercancel', set(false));
    };

    bindHold('btn-gas', 'gas');
    bindHold('btn-brake', 'brake');
    bindHold('btn-rear-brake', 'rearBrake');
    bindHold('btn-standing', 'standing');
    bindHold('btn-reverse', 'reverse');
    bindHold('btn-clutch', 'clutch');
    bindHold('btn-left', 'left');
    bindHold('btn-right', 'right');

    document.getElementById('btn-gear-up').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const bike = this.garage.getCurrentBike();
      this.physics.shiftUp(bike, this.garage.getBikeConfig(bike), (t) => this.showRaceBanner(t), this.audio);
    });

    document.getElementById('btn-gear-down').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.physics.shiftDown(this.garage.getCurrentBike());
    });
  }

  animateBikeRig(group, speedMs, dt, wheelieAngle = 0) {
    const mesh = group.children[0];
    if (!mesh || !mesh.userData) return;
    const { wheels, wheelRadius, rider } = mesh.userData;
    if (wheels && wheelRadius) {
      const spin = (speedMs * dt) / wheelRadius;
      wheels.forEach((w) => { w.rotation.x += spin; });
    }
    if (rider && rider.userData.torso) {
      const speedTuck = Math.min(0.45, (speedMs * 3.6) / 360);
      rider.userData.torso.rotation.x = speedTuck - wheelieAngle * 0.6;
    }
  }

  start() {
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (this.mode === 'GARAGE') {
        // Posisi kamera agak tinggi dan sedikit mundur agar motor utuh di atas panel bawah
        const radius = 2.85;
        this.camera.position.set(Math.sin(this.camYaw) * radius, 1.32, Math.cos(this.camYaw) * radius);
        this.camera.lookAt(0, 0.48, 0.02);
      } else {
        const bike = this.garage.getCurrentBike();
        const cfg = this.garage.getBikeConfig(bike);
        const stats = this.physics.getEffectiveStats(bike, cfg);
        const targetDist = this.physics.getTargetDistance();

        this.physics.step(dt, bike, cfg, {
          onJumpStart: () => {
            document.getElementById('tree-status').textContent = 'JUMP START! DISKUALIFIKASI';
            this.showRaceBanner('JUMP START! TEKAN RESET');
          },
          onFinish: (res) => {
            const mult = res.targetDist === 800 ? 2 : 1;
            const reward = (res.won ? 750 : 220) * mult;
            this.state.coins += reward;
            this.saveState();
            this.syncUI();

            document.getElementById('finish-title').textContent = res.won ? `FINISH ${res.targetDist}M - JUARA 1!` : 'FINISH - KALAH TIPIS';
            document.getElementById('res-time').textContent = `${res.playerTime.toFixed(3)} s`;
            document.getElementById('res-rival').textContent = `${res.rivalTime.toFixed(3)} s`;
            document.getElementById('res-rt').textContent = `${res.reactionTime.toFixed(3)} s`;
            document.getElementById('res-speed').textContent = `${Math.round(res.topSpeed)} KM/H`;
            document.getElementById('res-reward').textContent = `+${reward} KOIN`;
            document.getElementById('finish-modal').classList.remove('hidden');
          }
        });

        this.audio.update(this.physics.rpm, stats.maxRpm, this.physics.inputs.gas, bike.sound_type);

        this.playerBikeGroup.position.set(this.physics.lateralX, 0, this.physics.distance);
        this.playerBikeGroup.rotation.x = -this.physics.wheelieAngle;
        this.animateBikeRig(this.playerBikeGroup, this.physics.speedMs, dt, this.physics.wheelieAngle);

        this.rivalBikeGroup.position.set(1.6, 0, this.physics.rivalDist);
        this.animateBikeRig(this.rivalBikeGroup, this.physics.rivalSpeedMs, dt, 0);

        if (this.physics.inputs.gas && this.physics.speedMs < 14 && Math.random() < 0.45) {
          this.spawnParticle(
            new THREE.Vector3(this.physics.lateralX, 0.14, this.physics.distance - 0.68),
            new THREE.Vector3((Math.random() - 0.5) * 0.6, 0.7, -1.8),
            0xe2e8f0,
            0.09,
            0.45
          );
        }
        if (this.physics.backfireTimer > 0) {
          this.spawnParticle(
            new THREE.Vector3(this.physics.lateralX + 0.2, 0.54, this.physics.distance - 0.74),
            new THREE.Vector3(0, 0.15, -3.2),
            Math.random() > 0.4 ? 0x38bdf8 : 0xf97316,
            0.065,
            0.14
          );
        }
        this.updateParticles(dt);

        this.camera.position.set(this.physics.lateralX + 1.55, 1.38, this.physics.distance - 2.35);
        this.camera.lookAt(this.physics.lateralX + 0.3, 0.72, this.physics.distance + 4.5);

        const kmh = Math.round(this.physics.speedMs * 3.6);
        document.getElementById('speed-val').textContent = kmh;
        document.getElementById('gear-val').textContent = bike.transmission === 'matic_cvt' ? 'CVT AUTO' : `GEAR ${this.physics.gear}`;
        document.getElementById('race-dist-text').textContent = `${Math.min(targetDist, Math.floor(this.physics.distance))} m / ${targetDist} m`;

        this.drawAnalogGauge('speedo-canvas', kmh / 240, '240 KM/H', '#f8fafc');
        this.drawAnalogGauge('tacho-canvas', this.physics.rpm / stats.maxRpm, `${Math.round(stats.maxRpm / 1000)}K RPM`, '#ef4444');
      }

      this.renderer.render(this.scene, this.camera);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const app = new DragGameApp();
  app.start();
});
