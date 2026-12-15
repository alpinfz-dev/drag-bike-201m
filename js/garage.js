class GarageManager {
  constructor(state, onStateChanged) {
    this.state = state;
    this.onStateChanged = onStateChanged;
    this.activeTab = 'body';
  }

  getCurrentBike() {
    return this.state.bikes.find((b) => b.id === this.state.selectedBikeId) || this.state.bikes[0];
  }

  getBikeConfig(bike) {
    if (!this.state.custom[bike.id]) {
      this.state.custom[bike.id] = {
        body_color: bike.visual.body_color,
        strip_1: bike.visual.strip_1,
        strip_2: bike.visual.strip_2,
        rim_color: bike.visual.rim_color,
        trellis_color: bike.visual.trellis_color,
        plate: bike.default_plate || 'KT 4829 YK',
        ring_size: bike.default_ring || 14,
        rim_style: bike.default_rim_style || 'palang',
        rimsThin: (bike.default_ring || 14) === 17,
        upgrades: { boreup: 0, ecu: 0, cvt: 0, exhaust: 0 }
      };
    }
    if (!this.state.custom[bike.id].ring_size) {
      this.state.custom[bike.id].ring_size = bike.default_ring || 14;
    }
    if (!this.state.custom[bike.id].rim_style) {
      this.state.custom[bike.id].rim_style = bike.default_rim_style || 'palang';
    }
    return this.state.custom[bike.id];
  }

  setTab(tab) {
    this.activeTab = tab;
    document.querySelectorAll('#garage-dock .dock-btn[data-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    this.renderPanel();
  }

  renderPanel() {
    const bike = this.getCurrentBike();
    if (!bike) return;
    const cfg = this.getBikeConfig(bike);

    const catTitle = document.getElementById('garage-cat-title');
    const subTitle = document.getElementById('garage-bike-subtitle');
    const subpanel = document.getElementById('garage-subpanel');

    subTitle.textContent = `${bike.name} [${bike.category} • RING ${cfg.ring_size}] - ${cfg.plate}`;
    subpanel.innerHTML = '';
    subpanel.style.flexWrap = 'wrap';
    subpanel.style.overflowX = 'visible';

    const swatches = ['#111318', '#E84A9C', '#F8FAFC', '#0F294A', '#1E3A8A', '#16A34A', '#DC2626', '#D97724', '#22D3EE', '#FACC15'];

    if (this.activeTab === 'body' || this.activeTab === 'strip1' || this.activeTab === 'strip2') {
      const titles = {
        body: 'BODY & LIVERY - WARNA UTAMA',
        strip1: 'STRIP LAYER 1 - DECAL UTAMA',
        strip2: 'STRIP LAYER 2 - AKSEN GRAFIS'
      };
      const keyMap = { body: 'body_color', strip1: 'strip_1', strip2: 'strip_2' };
      const prop = keyMap[this.activeTab];

      catTitle.textContent = titles[this.activeTab];
      swatches.forEach((hex) => {
        const b = document.createElement('button');
        b.className = 'swatch-btn' + (cfg[prop].toLowerCase() === hex.toLowerCase() ? ' active' : '');
        b.style.background = hex;
        b.onclick = () => {
          cfg[prop] = hex;
          this.onStateChanged();
          this.renderPanel();
        };
        subpanel.appendChild(b);
      });
    } else if (this.activeTab === 'plate') {
      catTitle.textContent = 'PLAT NOMOR KT (KALIMANTAN TIMUR)';
      const inp = document.createElement('input');
      inp.className = 'plate-input';
      inp.maxLength = 11;
      inp.value = cfg.plate;
      inp.placeholder = 'KT 4829 YK';

      const applyBtn = document.createElement('button');
      applyBtn.className = 'chip-action active';
      applyBtn.textContent = 'PASANG PLAT';
      applyBtn.onclick = () => {
        let val = (inp.value.trim() || 'KT 4829 YK').toUpperCase();
        if (!val.startsWith('KT')) val = 'KT ' + val;
        cfg.plate = val;
        this.onStateChanged();
        this.renderPanel();
      };

      const randBtn = document.createElement('button');
      randBtn.className = 'chip-action';
      randBtn.textContent = 'ACAK PLAT KT';
      randBtn.onclick = () => {
        const num = Math.floor(2000 + Math.random() * 4999);
        const suffixes = ['YK', 'AA', 'BA', 'MZ', 'C', 'D'];
        const suf = suffixes[Math.floor(Math.random() * suffixes.length)];
        cfg.plate = `KT ${num} ${suf}`;
        this.onStateChanged();
        this.renderPanel();
      };

      subpanel.appendChild(inp);
      subpanel.appendChild(applyBtn);
      subpanel.appendChild(randBtn);
    } else if (this.activeTab === 'rims') {
      catTitle.textContent = `VELG & RING (RING ${cfg.ring_size} • ${cfg.rim_style === 'jari' ? 'JARI-JARI' : 'PALANG'})`;

      // Pilihan Ring 12, Ring 14, Ring 17
      [12, 14, 17].forEach((ring) => {
        const rBtn = document.createElement('button');
        rBtn.className = 'chip-action' + (cfg.ring_size === ring ? ' active' : '');
        rBtn.textContent = `RING ${ring}`;
        rBtn.onclick = () => {
          cfg.ring_size = ring;
          cfg.rimsThin = ring === 17;
          if (ring === 17) cfg.rim_style = 'jari';
          this.onStateChanged();
          this.renderPanel();
        };
        subpanel.appendChild(rBtn);
      });

      // Pilihan Model Velg: Palang vs Jari-Jari
      const styleBtn = document.createElement('button');
      styleBtn.className = 'chip-action' + (cfg.rim_style === 'jari' ? ' active' : '');
      styleBtn.textContent = cfg.rim_style === 'jari' ? 'MODEL: JARI-JARI' : 'MODEL: PALANG';
      styleBtn.onclick = () => {
        cfg.rim_style = cfg.rim_style === 'jari' ? 'palang' : 'jari';
        this.onStateChanged();
        this.renderPanel();
      };
      subpanel.appendChild(styleBtn);

      // Warna Anodized Velg
      ['#D97724', '#E5E7EB', '#111827', '#22D3EE', '#EF4444', '#A855F7'].forEach((hex) => {
        const b = document.createElement('button');
        b.className = 'swatch-btn' + (cfg.rim_color.toLowerCase() === hex.toLowerCase() ? ' active' : '');
        b.style.background = hex;
        b.onclick = () => {
          cfg.rim_color = hex;
          this.onStateChanged();
          this.renderPanel();
        };
        subpanel.appendChild(b);
      });
    } else if (this.activeTab === 'engine') {
      catTitle.textContent = 'MESIN & KNALPOT TITANIUM';
      const parts = [
        { key: 'boreup', label: 'Bore-Up Blok' },
        { key: 'ecu', label: bike.sound_type === '4t_karbu' ? 'Karbu PE28/PWK' : (bike.category === 'MATIC' ? 'ECU Juken' : 'CDI Racing') },
        { key: 'cvt', label: bike.category === 'MATIC' ? 'Kirian CVT' : 'Rasio Gigi' },
        { key: 'exhaust', label: 'Knalpot Titanium' }
      ];

      parts.forEach((p) => {
        const lv = cfg.upgrades[p.key] || 0;
        const cost = (lv + 1) * 450;
        const btn = document.createElement('button');
        btn.className = 'chip-action' + (lv >= 3 ? ' active' : '');
        btn.textContent = lv >= 3 ? `${p.label} [MAX]` : `${p.label} Lv.${lv} (${cost})`;
        btn.onclick = () => {
          if (lv >= 3) return;
          if (this.state.coins < cost) return;
          this.state.coins -= cost;
          cfg.upgrades[p.key] = lv + 1;
          this.onStateChanged();
          this.renderPanel();
        };
        subpanel.appendChild(btn);
      });
    } else if (this.activeTab === 'bikes') {
      catTitle.textContent = 'PILIH MOTOR (MATIC & KOPLING PLAT KT)';
      subpanel.style.flexWrap = 'nowrap';
      subpanel.style.overflowX = 'auto';
      subpanel.style.justifyContent = 'flex-start';
      subpanel.style.maxWidth = '86vw';
      subpanel.style.paddingBottom = '4px';

      this.state.bikes.forEach((bItem) => {
        const unlocked = bItem.price === 0 || this.state.unlocked.includes(bItem.id);
        const selected = bItem.id === bike.id;
        const btn = document.createElement('button');
        btn.className = 'chip-action' + (selected ? ' active' : '');
        btn.style.whiteSpace = 'nowrap';
        btn.textContent = unlocked
          ? `${bItem.name} [${bItem.category}]`
          : `BELI ${bItem.name} (${bItem.price})`;

        btn.onclick = () => {
          if (unlocked) {
            if (!this.state.unlocked.includes(bItem.id)) this.state.unlocked.push(bItem.id);
            this.state.selectedBikeId = bItem.id;
          } else if (this.state.coins >= bItem.price) {
            this.state.coins -= bItem.price;
            this.state.unlocked.push(bItem.id);
            this.state.selectedBikeId = bItem.id;
          }
          this.onStateChanged();
          this.renderPanel();
        };
        subpanel.appendChild(btn);
      });
    }
  }
}

window.GarageManager = GarageManager;
