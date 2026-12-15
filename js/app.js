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
    this.camYaw = 0.58;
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
      const saved = JSON.parse(localStorage.getItem('drag201m_state_v2'));
      if (saved && Array.isArray(saved.bikes) && saved.bikes.length >= 8) return saved;
    } catch (_) {}
    return {
      version: '1.1.0',
      coins: 5145,
      selectedBikeId: 'vario_150_gen2',
      unlocked: FALLBACK_BIKES.map((b) => b.id),
      bikes: FALLBACK_BIKES,
      custom: {}
    };
  }

  saveState() {
    localStorage.setItem('drag201m_state_v2', JSON.stringify(this.state));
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
    this.renderer.toneMappingExposure = 1.15;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 450);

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
      new THREE.MeshStandardMaterial({ color: 0x1e242d, roughness: 0.35, metalness: 0.45 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.garageGroup.add(floor);

    const backWall = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 10),
      new THREE.MeshStandardMaterial({ color: 0x161b22, roughness: 0.85 })
    );
    backWall.position.set(0, 5, -5.5);
    this.garageGroup.add(backWall);

    const cabinet = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 1.7, 0.7),
      new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.4, metalness: 0.3 })
    );
    cabinet.position.set(-3.4, 0.85, -3.5);
    this.garageGroup.add(cabinet);

    const spot = new THREE.SpotLight(0xe0f2fe, 3.2, 20, Math.PI / 4, 0.5, 1);
    spot.position.set(0.5, 6.2, 1.2);
    spot.castShadow = true;
    this.garageGroup.add(spot);

    this.garageGroup.add(new THREE.AmbientLight(0x94a3b8, 0.75));

    const stand = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.024, 8, 24, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 })
    );
    stand.position.set(0, 0.32, -0.78);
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

    const sun = new THREE.DirectionalLight(0xfffbeb, 1.6);
    sun.position.set(12, 24, 15);
    this.raceGroup.add(sun);
    this.raceGroup.add(new THREE.AmbientLight(0x93c5fd, 0.85));

    // Aspal lintasan panjang (mendukung hingga 1500m Sunmori)
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 1700),
      new THREE.MeshStandardMaterial({ color: 0x262b33, roughness: 0.82 })
    );
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0, 820);
    this.raceGroup.add(road);

    // Marka garis tengah
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    for (let z = 0; z < 1600; z += 7) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 3.4), lineMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, 0.01, z);
      this.raceGroup.add(dash);
    }

    // Garis Finish 201M & 800M
    [201, 800, 1500].forEach((dist) => {
      const fLine = new THREE.Mesh(
        new THREE.PlaneGeometry(12, 0.9),
        new THREE.MeshBasicMaterial({ color: dist === 201 ? 0x22d3ee : 0xfacc15 })
      );
      fLine.rotation.x = -Math.PI / 2;
      fLine.position.set(0, 0.02, dist);
      this.raceGroup.add(fLine);
    });

    // Dinding pembatas bergrafiti & Pilar Jalan Layang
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

      // Penonton di tepi lintasan
      if (z < 900) {
        const person = new THREE.Group();
        const body = new THREE.Mesh(
          new THREE.BoxGeometry(0.36, 0.85, 0.24),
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

  createLiveryTexture(bike, cfg) {
    const cv = document.createElement('canvas');
    cv.width = 512;
    cv.height = 256;
    const ctx = cv.getContext('2d');

    ctx.fillStyle = cfg.body_color;
    ctx.fillRect(0, 0, 512, 256);

    ctx.fillStyle = cfg.strip_1;
    ctx.beginPath();
    ctx.moveTo(40, 210);
    ctx.lineTo(290, 65);
    ctx.lineTo(460, 95);
    ctx.lineTo(210, 230);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = cfg.strip_2;
    ctx.beginPath();
    ctx.moveTo(120, 235);
    ctx.lineTo(360, 110);
    ctx.lineTo(490, 130);
    ctx.lineTo(260, 245);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(bike.name.replace(/Honda |Yamaha |Suzuki |Kawasaki /i, '').toUpperCase(), 38, 52);

    const tex = new THREE.CanvasTexture(cv);
    tex.anisotropy = 4;
    return tex;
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

  createRiderMesh(helmetColor = 0x22c55e) {
    const rider = new THREE.Group();
    const suitMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.65 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, roughness: 0.4 });

    // Pinggul & Kaki menapak di dek / footstep
    const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.28), suitMat);
    pelvis.position.set(0, 0.92, -0.32);
    rider.add(pelvis);

    [-0.18, 0.18].forEach((xSide) => {
      const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.44), suitMat);
      thigh.position.set(xSide, 0.78, -0.1);
      thigh.rotation.x = 0.55;
      const shin = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.36, 0.11), suitMat);
      shin.position.set(xSide, 0.54, 0.08);
      rider.add(thigh, shin);
    });

    // Torso (akan menunduk aerodinamis saat ngebut)
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.98, -0.28);

    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.46, 0.22), suitMat);
    chest.position.set(0, 0.22, 0.06);
    chest.rotation.x = 0.42;
    const chestAccent = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.1, 0.23), stripeMat);
    chestAccent.position.set(0, 0.26, 0.07);
    chestAccent.rotation.x = 0.42;
    torsoGroup.add(chest, chestAccent);

    // Helm Full-Face + Visor Kilap
    const helmet = new THREE.Mesh(
      new THREE.SphereGeometry(0.155, 16, 16),
      new THREE.MeshPhysicalMaterial({ color: helmetColor, roughness: 0.15, clearcoat: 1.0 })
    );
    helmet.position.set(0, 0.52, 0.22);

    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.09, 0.14),
      new THREE.MeshPhysicalMaterial({ color: 0x090d16, roughness: 0.05, metalness: 0.8 })
    );
    visor.position.set(0, 0.52, 0.31);
    torsoGroup.add(helmet, visor);

    // Kedua Lengan memegang stang
    [-0.21, 0.21].forEach((xArm) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.46), suitMat);
      arm.position.set(xArm, 0.32, 0.34);
      arm.rotation.x = 0.32;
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
      map: this.createLiveryTexture(bike, cfg),
      roughness: 0.18,
      metalness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08
    });

    const trellisMat = new THREE.MeshStandardMaterial({
      color: cfg.trellis_color,
      metalness: 0.55,
      roughness: 0.3
    });

    const rimMat = new THREE.MeshStandardMaterial({
      color: cfg.rim_color,
      metalness: 0.85,
      roughness: 0.22
    });

    const tireMat = new THREE.MeshStandardMaterial({ color: 0x14171c, roughness: 0.85 });

    const rimRadius = ring === 17 ? 0.245 : (ring === 12 ? 0.175 : 0.205);
    const tireTube = ring === 17 ? 0.036 : (ring === 12 ? 0.075 : 0.062);
    const wheelCenterY = rimRadius + tireTube + 0.04;
    const wheels = [];

    [-0.72, 0.74].forEach((zPos) => {
      const wheel = new THREE.Group();
      const tire = new THREE.Mesh(new THREE.TorusGeometry(rimRadius + tireTube * 0.75, tireTube, 14, 32), tireMat);
      tire.rotation.y = Math.PI / 2;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(rimRadius, isJari ? 0.015 : 0.022, 10, 28), rimMat);
      rim.rotation.y = Math.PI / 2;
      wheel.add(tire, rim);

      const spokeCount = isJari ? 16 : 5;
      const spokeThick = isJari ? 0.005 : 0.016;
      for (let i = 0; i < spokeCount; i++) {
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(spokeThick, rimRadius * 1.92, spokeThick), rimMat);
        spoke.rotation.x = (i * Math.PI) / spokeCount;
        wheel.add(spoke);
      }
      wheel.position.set(0, wheelCenterY, zPos);
      root.add(wheel);
      wheels.push(wheel);
    });

    const frameBar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.09, 1.1), trellisMat);
    frameBar.position.set(0, 0.44, 0);
    root.add(frameBar);

    const engine = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.26, 0.42),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.28 })
    );
    engine.position.set(0, 0.43, isMatic ? -0.35 : 0.02);
    root.add(engine);

    const isSlimMatic = ['mio_sporty', 'mio_smile', 'beat_karbu', 'vario_karbu'].includes(style);
    const bodyWidth = isSlimMatic ? 0.27 : 0.34;

    const rearBody = new THREE.Mesh(new THREE.BoxGeometry(bodyWidth, 0.23, 0.78), bodyMat);
    rearBody.position.set(0, 0.72, -0.36);
    rearBody.rotation.x = -0.14;
    root.add(rearBody);

    const seat = new THREE.Mesh(
      new THREE.BoxGeometry(bodyWidth - 0.05, 0.09, 0.68),
      new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.9 })
    );
    seat.position.set(0, 0.84, -0.3);
    root.add(seat);

    const frontCowl = new THREE.Mesh(
      new THREE.BoxGeometry(bodyWidth + 0.03, isMatic ? 0.46 : 0.38, 0.44),
      bodyMat
    );
    frontCowl.position.set(0, 0.77, 0.44);
    frontCowl.rotation.x = 0.28;
    root.add(frontCowl);

    const headCowling = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.22), bodyMat);
    headCowling.position.set(0, 1.03, 0.44);
    root.add(headCowling);

    const lampOnHead = ['mio_sporty', 'beat_karbu'].includes(style);
    const isLed = ['vario_led_new', 'vario_led_old', 'aerox'].includes(style);
    const lampColor = isLed ? 0x67e8f9 : 0xfef08a;

    const headlight = new THREE.Mesh(
      new THREE.BoxGeometry(lampOnHead ? 0.18 : 0.28, lampOnHead ? 0.08 : 0.06, 0.04),
      new THREE.MeshBasicMaterial({ color: lampColor })
    );
    headlight.position.set(0, lampOnHead ? 1.02 : 0.74, lampOnHead ? 0.56 : 0.67);
    root.add(headlight);

    const plateTex = this.createPlateTexture(cfg.plate);
    const frontPlate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.22, 0.095),
      new THREE.MeshBasicMaterial({ map: plateTex })
    );
    frontPlate.position.set(0, 0.91, 0.61);
    frontPlate.rotation.x = -0.35;
    root.add(frontPlate);

    const rearPlate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.22, 0.095),
      new THREE.MeshBasicMaterial({ map: plateTex })
    );
    rearPlate.position.set(0, 0.64, -0.78);
    rearPlate.rotation.y = Math.PI;
    rearPlate.rotation.x = 0.25;
    root.add(rearPlate);

    const pipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.042, 0.56, 16),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.9, roughness: 0.2 })
    );
    pipe.position.set(0.21, 0.48, -0.45);
    pipe.rotation.x = Math.PI / 2 - 0.32;
    root.add(pipe);

    const tip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.054, 0.054, 0.14, 16),
      new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.9, roughness: 0.15 })
    );
    tip.position.set(0.21, 0.56, -0.68);
    tip.rotation.x = Math.PI / 2 - 0.32;
    root.add(tip);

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
    this.rebuildPlayerBike3D(true); // Pasang Joki 3D saat masuk lintasan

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
    this.rebuildPlayerBike3D(false); // Lepas Joki di garasi agar detail motor jelas

    this.garageGroup.visible = true;
    this.raceGroup.visible = false;
    this.rivalBikeGroup.visible = false;

    this.playerBikeGroup.position.set(0, 0.06, 0);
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
      if (this.mode === 'GARAGE') this.camYaw = 0.58;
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
      // Joki menunduk aerodinamis saat ngebut & menegak saat wheelie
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
        const radius = 2.65;
        this.camera.position.set(Math.sin(this.camYaw) * radius, 1.18, Math.cos(this.camYaw) * radius);
        this.camera.lookAt(0, 0.62, 0.05);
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

        // Partikel asap ban saat launch / standing & api knalpot backfire
        if (this.physics.inputs.gas && this.physics.speedMs < 14 && Math.random() < 0.45) {
          this.spawnParticle(
            new THREE.Vector3(this.physics.lateralX, 0.14, this.physics.distance - 0.72),
            new THREE.Vector3((Math.random() - 0.5) * 0.6, 0.7, -1.8),
            0xe2e8f0,
            0.09,
            0.45
          );
        }
        if (this.physics.backfireTimer > 0) {
          this.spawnParticle(
            new THREE.Vector3(this.physics.lateralX + 0.21, 0.58, this.physics.distance - 0.76),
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
