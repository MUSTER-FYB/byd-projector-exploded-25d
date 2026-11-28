(() => {
  // 19 层精细拆解配置（由上至下）
  // width: 相对机身(380px)的物理比例宽度
  // exX, exY: 完全爆炸时相对中心的位移（px）
  // ay: 合拢状态下的微调 Y 坐标
  // z: Z-index 层叠顺序（越大越靠上）
  // depth: 2.5D 视差深度权重（正值靠前，负值靠后）
  const LAYERS = [
    { id: 'top_logo',           file: '01_top_logo.webp',            w: 182, ay: -54, exX: 0,    exY: -535, z: 39, depth: 1.00, glow: 'breath', label: '顶面 Logo 圆盘',    tag: '顶面盖板', body: '齐平嵌在顶面正中的微凹金属圆盘，带 BYD 标识；右侧为一字形呼吸灯条，右下角为电容触摸开关键。' },
    { id: 'touch_board',        file: '02_touch_board.webp',         w: 172, ay: -48, exX: 0,    exY: -475, z: 38, depth: 0.90,               label: '触摸 + 呼吸灯小板',  tag: '顶面电路', body: '紧贴圆盘正下方的圆形柔性电路板：镀铜电容触摸电极对应开关键，7 颗微型 LED 照亮呼吸灯条，尾部 FPC 排线连向主板。' },
    { id: 'diffuser',           file: '03_diffuser.webp?v=9',        w: 380, ay: -38, exX: 0,    exY: -400, z: 37, depth: 0.80, glow: 'warm',   label: '半透明溜肩灯罩',    tag: '光学灯罩', body: '极薄微拱曲面溜肩半透明磨砂灯罩盖片，点亮内部 3000K 暖光后呈现温润通透的次表面散射光晕，指示开机、语音与充电状态。' },
    { id: 'led_ring',           file: '04_led_ring.webp?v=9',        w: 235, ay: -28, exX: 0,    exY: -332, z: 36, depth: 0.68, glow: 'warm',   label: '灯罩暖光灯环',      tag: '灯罩光源', body: '正圆形中空环形柔性灯板，均匀排列一圈 3000K 暖白贴片 LED 灯珠，向上均匀照亮整圈溜肩灯罩。' },
    { id: 'main_pcb',           file: '05_main_pcb.webp?v=8',        w: 270, ay: -16, exX: 0,    exY: -258, z: 35, depth: 0.56,               label: '核心主控主板',      tag: '主板 PCB', body: '高密度沉金哑光黑多层主板，集成 EMI 屏蔽罩、主控 SoC 芯片与多组 BTB 排线座，统筹光机、摄像头、风扇、扬声器与电池。' },
    { id: 'fan',                file: '06_fan.webp',                 w: 145, ay: -6,  exX: -120, exY: -180, z: 34, depth: 0.44,               label: '离心散热风扇',      tag: '散热系统', body: '超薄多叶涡轮离心式静音鼓风机，从顶部进风并将光机热量沿风道推向左侧散热格栅高效排出。' },
    { id: 'vent_cover',         file: '07_vent_cover.webp',          w: 138, ay: 4,   exX: -252, exY: -128, z: 33, depth: 0.38,               label: '打孔金属散热罩',    tag: '防尘散热', body: '激光微孔不锈钢散热防尘网片，贴合左侧风道出口，正对机身左侧 13 道竖向格栅孔。' },
    { id: 'speaker',            file: '08_speaker.webp?v=9',         w: 145, ay: -2,  exX: 232,  exY: -162, z: 33, depth: 0.38,               label: '跑道形音腔扬声器',  tag: '声学模组', body: '封闭式定制修长跑道形高保真音腔扬声器，发声面朝向机身右侧出声孔，内侧为密封声学腔体与微型排线接口。' },
    { id: 'dlp',                file: '09_dlp.webp',                 w: 156, ay: 4,   exX: 108,  exY: -100, z: 32, depth: 0.48,               label: 'DLP 投影光机 + 镜头', tag: '光学引擎', body: '微型压铸黑化 DLP 光学引擎，配备紫蓝多层增透镀膜大口径玻璃镜头、紫铜热管与 CNC 铝制散热鳍片。' },
    { id: 'cam',                file: '10_cam.webp',                 w: 96,  ay: 12,  exX: 222,  exY: -64,  z: 33, depth: 0.56,               label: '双摄窗 + 摄像头板',  tag: '视觉传感', body: '前置胶囊形光学玻璃双摄窗口与微型双摄 PCB 模组，支持自动对焦、梯形校正与手势/环境感知。' },
    { id: 'upper_shell',        file: '11_upper_shell.webp',         w: 380, ay: -8,  exX: 0,    exY: -42,  z: 28, depth: 0.22,               label: '上半机身外壳',      tag: '主体上壳', body: '清透月岩浅暖钛灰哑光工程塑料上壳，左右两侧设 13 道竖向格栅孔，正面预留大镜头与胶囊双摄窗位。' },
    { id: 'upper_bottom_cover', file: '11b_upper_bottom_cover.webp?v=10', w: 374, ay: 8, exX: 0, exY: 36,   z: 26, depth: 0.10,               label: '上半机身散热底盖',  tag: '上壳底盖', body: '封闭上半机身底部的薄型盖板，表面排布高密度胶囊形散热进风孔阵列；翻起 34° 投影时底部自然露空加速散热。' },
    { id: 'hinge',              file: '12_hinge.webp?v=10',          w: 168, ay: 18,  exX: -205, exY: 78,   z: 25, depth: 0.00,               label: '后部翻转铰链',      tag: '精密转轴', body: '贯穿后部的 CNC 不锈钢阻尼翻转转轴，连接上下机身，实现约 34° 无级悬停翻起投影。' },
    { id: 'lower_top_cover',    file: '14a_lower_top_cover.webp?v=9', w: 374, ay: 22, exX: 0,   exY: 146,  z: 24, depth: -0.10,              label: '下半机身顶盖板',    tag: '下壳顶盖', body: '与整机同色的月岩浅暖钛灰细腻哑光平整盖板，密封承托于下半机身电池仓上方。' },
    { id: 'battery',            file: '13_battery.webp?v=8',         w: 248, ay: 26,  exX: 0,    exY: 222,  z: 23, depth: -0.22,              label: '高密度锂电池',      tag: '能源模组', body: '扁平定制大容量 3.85V 聚合物锂电池包，采用深灰铝塑复合膜封装，后端集成 BMS 保护板与排线。' },
    { id: 'magnet',             file: '15_magnet.webp',              w: 228, ay: 30,  exX: 0,    exY: 300,  z: 22, depth: -0.34, glow: 'coil', label: '磁吸充电模块',      tag: '无线供电', body: '装在下壳内部的中空环形无线磁吸充电组件（中央圆孔供中心吸盘穿过），集成紫铜线圈、铁氧体屏蔽片、两段弧形磁铁条与镀金触点。' },
    { id: 'suction',            file: '16_suction.webp?v=9',         w: 126, ay: 36,  exX: 0,    exY: 364,  z: 20, depth: -0.46,              label: '底部中心吸盘',      tag: '防滑吸附', body: '超薄扁平半透明烟灰硅胶真空吸盘底垫，穿过磁吸充电模块与下壳中心圆孔对接吸附，按压即可稳固固定于桌面。' },
    { id: 'lower_shell',        file: '14_lower_shell.webp?v=5',     w: 380, ay: 40,  exX: 0,    exY: 444,  z: 16, depth: -0.60,              label: '下半机身外壳',      tag: '主体下壳', body: '位于机身最底部的托盘式下半外壳，两侧底缘带弧形内凹扣手槽，底部中央大圆孔承接中心吸盘，内腔承托磁吸充电模块与电池。' },
    { id: 'dock',               file: '17_dock.webp',                w: 404, ay: 185, exX: 0,    exY: 560,  z: 10, depth: -0.84,              label: '旋转磁吸底座',      tag: '独立底座', body: 'CNC 阳极氧化铝独立磁吸旋转底座，内置可水平旋转的磁吸定位转盘与闪电充电标识，轻松调整投影朝向。' },
  ];

  const $ = (id) => document.getElementById(id);
  const stageWrap = $('stage-wrap');
  const stage = $('stage');
  const layersRoot = $('layers-root');
  const marksRoot = $('marks-root');
  const assembledWrap = $('assembled-wrap');
  const axisLine = $('axis-line');
  const fxAirflow = $('fx-airflow');
  const fxWaves = $('fx-waves');
  const listEl = $('list');
  const infoEl = $('info');
  const exSlider = $('ex');
  const exVal = $('exVal');
  const bExplode = $('bExplode');

  // 状态
  const S = {
    explode: 0,
    target: 0,
    dockOff: 0,
    dockT: 0,
    light: false,
    demo: 0,
    demoT: 0,
    auto: false,
    dark: false,
    clean: false,
    sel: null,
    // 鼠标视差
    mx: 0, my: 0,
    pmx: 0, pmy: 0,
    // 缩放和平移
    zoom: 1, zoomT: 1,
    panX: 0, panY: 0,
    panXT: 0, panYT: 0,
  };

  // 构建 17 层 DOM + 编号浮标 + 右侧列表
  const nodes = {};
  const marks = {};
  const listBtns = {};
  listEl.innerHTML = '<h3>零件层级（由上至下 · 19层）</h3>';

  assembledWrap.style.width = '380px';

  LAYERS.forEach((L, idx) => {
    // 零件层
    const el = document.createElement('div');
    el.className = 'layer-node';
    el.style.width = L.w + 'px';
    el.style.zIndex = L.z;
    el.dataset.id = L.id;

    const img = document.createElement('img');
    img.src = './parts/' + L.file;
    img.alt = L.label;
    img.draggable = false;
    el.appendChild(img);

    if (L.glow) {
      const ov = document.createElement('div');
      ov.className = 'light-overlay light-' + L.glow;
      el.appendChild(ov);
    }

    el.addEventListener('click', (e) => {
      if (dragMoved) return;
      e.stopPropagation();
      selectLayer(L.id);
    });
    layersRoot.appendChild(el);
    nodes[L.id] = el;

    // 红色编号浮标
    const mk = document.createElement('div');
    mk.className = 'mark';
    mk.innerHTML = `<span class="mark-dot">${idx + 1}</span><span class="mark-label">${L.label}</span>`;
    mk.addEventListener('click', (e) => {
      e.stopPropagation();
      selectLayer(L.id);
    });
    marksRoot.appendChild(mk);
    marks[L.id] = mk;

    // 右侧目录项
    const btn = document.createElement('button');
    btn.innerHTML = `<i>${idx + 1}</i><span>${L.label}</span>`;
    btn.addEventListener('click', () => selectLayer(L.id));
    listEl.appendChild(btn);
    listBtns[L.id] = btn;
  });

  // 构建风道与声波 SVG 动画元素
  const AIR_COUNT = 5;
  const airPaths = [];
  for (let i = 0; i < AIR_COUNT; i++) {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke', 'url(#airGrad)');
    p.setAttribute('stroke-width', (2.2 + (i % 2) * 0.8).toFixed(1));
    p.setAttribute('stroke-linecap', 'round');
    p.setAttribute('stroke-dasharray', '18 160');
    fxAirflow.appendChild(p);
    airPaths.push(p);
  }
  const waveCircles = [];
  for (let i = 0; i < 3; i++) {
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
    c.setAttribute('fill', 'none');
    c.setAttribute('stroke', '#38bdf8');
    c.setAttribute('stroke-width', '2');
    fxWaves.appendChild(c);
    waveCircles.push(c);
  }

  // 选中零件
  function selectLayer(id) {
    S.sel = S.sel === id ? null : id;
    const idx = LAYERS.findIndex((l) => l.id === S.sel);
    const L = LAYERS[idx];

    LAYERS.forEach((item) => {
      const on = item.id === S.sel;
      nodes[item.id].classList.toggle('selected', on);
      nodes[item.id].classList.toggle('dimmed', !!S.sel && !on);
      marks[item.id].classList.toggle('on', on);
      listBtns[item.id].classList.toggle('on', on);
    });

    if (!L) {
      infoEl.classList.remove('show');
      return;
    }

    $('iidx').textContent = `${String(idx + 1).padStart(2, '0')} / ${LAYERS.length}`;
    $('itag').textContent = L.tag;
    $('ititle').textContent = L.label;
    $('ibody').textContent = L.body;
    $('ithumb').src = './parts/' + L.file;
    infoEl.classList.add('show');
    listBtns[L.id].scrollIntoView({ block: 'nearest', behavior: 'smooth' });

    // 收拢状态下点击任意零件自动炸开
    if (S.target < 0.65) {
      S.target = 1;
      syncSliderUI(1);
    }
  }

  $('iClose').onclick = () => selectLayer(null);
  $('iPrev').onclick = () => stepSelection(-1);
  $('iNext').onclick = () => stepSelection(1);

  function stepSelection(delta) {
    const cur = LAYERS.findIndex((l) => l.id === S.sel);
    const next = cur < 0 ? 0 : (cur + delta + LAYERS.length) % LAYERS.length;
    selectLayer(LAYERS[next].id);
  }

  // 键盘上下键切换零件，ESC 取消选中，空格一键爆炸/合拢
  addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); stepSelection(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); stepSelection(-1); }
    else if (e.key === 'Escape' && S.sel) { selectLayer(null); }
    else if (e.key === ' ' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      toggleExplode();
    }
  });

  // 滑块与底部按钮
  function syncSliderUI(v) {
    const pct = Math.round(v * 100);
    exSlider.value = pct;
    exVal.textContent = pct + '%';
    bExplode.textContent = v > 0.5 ? '合拢复位' : '一键爆炸';
    bExplode.classList.toggle('on', v > 0.5);
  }

  function toggleExplode() {
    S.target = S.target > 0.5 ? 0 : 1;
    if (S.target === 0 && S.sel) selectLayer(null);
    syncSliderUI(S.target);
  }

  exSlider.addEventListener('input', (e) => {
    S.target = Number(e.target.value) / 100;
    exVal.textContent = e.target.value + '%';
    bExplode.textContent = S.target > 0.5 ? '合拢复位' : '一键爆炸';
    bExplode.classList.toggle('on', S.target > 0.5);
  });

  bExplode.onclick = toggleExplode;

  function bindToggle(id, get, fn) {
    const btn = $(id);
    btn.onclick = () => {
      fn();
      btn.classList.toggle('on', !!get());
    };
  }

  bindToggle('bLight', () => S.light, () => {
    S.light = !S.light;
    document.body.classList.toggle('light-on', S.light);
  });
  bindToggle('bDemo', () => S.demoT, () => {
    S.demoT = S.demoT ? 0 : 1;
    if (S.demoT && S.target < 0.7) { S.target = 1; syncSliderUI(1); }
  });
  bindToggle('bDock', () => S.dockT, () => {
    S.dockT = S.dockT ? 0 : 1;
  });
  bindToggle('bAuto', () => S.auto, () => {
    S.auto = !S.auto;
  });
  bindToggle('bTheme', () => S.dark, () => {
    S.dark = !S.dark;
    document.body.classList.toggle('theme-dark', S.dark);
    document.body.classList.toggle('theme-light', !S.dark);
    $('bTheme').textContent = S.dark ? '浅色展台' : '暗夜展台';
  });
  bindToggle('bMarks', () => S.clean, () => {
    S.clean = !S.clean;
    document.body.classList.toggle('clean', S.clean);
    $('bMarks').textContent = S.clean ? '显示标注' : '隐藏标注';
  });

  $('bReset').onclick = () => {
    S.zoomT = 1;
    S.panXT = 0;
    S.panYT = 0;
  };

  // 鼠标视差 + 拖拽平移 + 滚轮缩放
  let dragging = false;
  let dragMoved = false;
  let downX = 0, downY = 0, startPanX = 0, startPanY = 0;

  stageWrap.addEventListener('pointerdown', (e) => {
    dragging = true;
    dragMoved = false;
    downX = e.clientX;
    downY = e.clientY;
    startPanX = S.panXT;
    startPanY = S.panYT;
  });

  addEventListener('pointermove', (e) => {
    S.mx = (e.clientX / innerWidth - 0.5) * 2;
    S.my = (e.clientY / innerHeight - 0.5) * 2;
    if (!dragging) return;
    const dx = e.clientX - downX;
    const dy = e.clientY - downY;
    if (Math.hypot(dx, dy) > 4) dragMoved = true;
    S.panXT = Math.max(-520, Math.min(520, startPanX + dx));
    S.panYT = Math.max(-460, Math.min(460, startPanY + dy));
  });

  addEventListener('pointerup', () => { dragging = false; });

  stageWrap.addEventListener('click', () => {
    if (!dragMoved && S.sel) selectLayer(null);
  });

  stageWrap.addEventListener('dblclick', () => {
    S.zoomT = 1;
    S.panXT = 0;
    S.panYT = 0;
  });

  stageWrap.addEventListener('wheel', (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    S.zoomT = Math.max(0.55, Math.min(2.6, S.zoomT * factor));
  }, { passive: false });

  // 缓动工具
  const ease = (x) => {
    x = Math.min(1, Math.max(0, x));
    return x * x * (3 - 2 * x);
  };

  // 启动后自动展开一次展示效果
  setTimeout(() => {
    S.target = 1;
    syncSliderUI(1);
  }, 700);

  // 主渲染循环（60fps 丝滑插值）
  let last = performance.now();
  let t = 0;

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    t += dt;

    const k = (s) => Math.min(1, dt * s);
    S.explode += (S.target - S.explode) * k(4.2);
    S.dockOff += (S.dockT - S.dockOff) * k(5.0);
    S.demo += (S.demoT - S.demo) * k(4.5);
    S.zoom += (S.zoomT - S.zoom) * k(7.5);
    S.panX += (S.panXT - S.panX) * k(7.5);
    S.panY += (S.panYT - S.panY) * k(7.5);

    const targetMx = S.auto ? Math.sin(t * 0.9) * 0.85 : S.mx;
    const targetMy = S.auto ? Math.cos(t * 0.65) * 0.55 : S.my;
    S.pmx += (targetMx - S.pmx) * k(4.5);
    S.pmy += (targetMy - S.pmy) * k(4.5);

    // 根据视口高度和爆炸程度自动缩放舞台，确保 19 层完整落在画面内且不压到底部控制栏
    const baseFit = Math.min(innerWidth / 1320, innerHeight / 1300);
    const explodeFit = 1.22 - 0.38 * ease(S.explode);
    const totalScale = Math.max(0.40, baseFit * explodeFit * S.zoom);

    const tiltY = S.pmx * 7.5;
    const tiltX = -S.pmy * 5.2;
    stage.style.transform = `translate3d(${S.panX}px, ${S.panY - 30}px, 0) scale(${totalScale}) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;

    // 虚线轴透明度
    axisLine.style.opacity = (ease(S.explode) * 0.85).toFixed(3);

    // 合拢态整机交叉淡出（0 -> 0.18 期间无缝过渡到 17 层）
    const hostFade = 1 - ease(S.explode / 0.2);
    assembledWrap.style.opacity = hostFade.toFixed(3);
    const hostPx = S.pmx * 10;
    const hostPy = S.pmy * 6 - 38;
    assembledWrap.style.transform = `translate(-50%, -50%) translate3d(${hostPx}px, ${hostPy}px, 0)`;

    // 更新 17 层位置与视差
    const exEase = ease(S.explode);
    let fanPos = { x: -125, y: -102 };
    let ventPos = { x: -275, y: -46 };
    let spkPos = { x: 255, y: -86 };

    LAYERS.forEach((L, idx) => {
      const el = nodes[L.id];
      const mk = marks[L.id];

      // 错峰缓动：越靠外的层启动越早
      const delay = L.id === 'dock' ? 0 : (Math.abs(idx - 10) / 17) * 0.16;
      const e = ease((S.explode - delay) / (1 - delay));

      let x = L.exX * e;
      let y = L.ay * (1 - e) + L.exY * e;

      // 底座脱离按钮：即使在合拢态也可以单独把底座拉远
      if (L.id === 'dock') {
        y += S.dockOff * 115 * (1 - e * 0.45);
      }

      // 2.5D 视差偏移
      const px = S.pmx * L.depth * (14 + 14 * e);
      const py = S.pmy * L.depth * (8 + 8 * e);

      const isSel = S.sel === L.id;
      const selScale = isSel ? 1.14 : 1;
      const selBoostY = isSel ? -6 : 0;

      // 除底座外，主机 16 层在完全合拢时隐藏，避免和 00_assembled 叠边
      let op = 1;
      if (L.id !== 'dock') {
        op = ease(S.explode / 0.18);
      }
      if (S.sel && !isSel) {
        op *= 0.28;
      }

      el.style.opacity = op.toFixed(3);
      el.style.pointerEvents = op > 0.15 ? 'auto' : 'none';
      el.style.transform = `translate(-50%, -50%) translate3d(${(x + px).toFixed(1)}px, ${(y + py + selBoostY).toFixed(1)}px, 0) scale(${selScale})`;

      if (L.id === 'fan') fanPos = { x: x + px, y: y + py };
      if (L.id === 'vent_cover') ventPos = { x: x + px, y: y + py };
      if (L.id === 'speaker') spkPos = { x: x + px, y: y + py };

      // 红色编号浮标跟随各层右边缘（左侧零件放左侧）
      const side = L.exX < -80 ? -1 : 1;
      const mx = x + px + side * (L.w * 0.48 + 18);
      const my = y + py;
      const showMark = !S.clean && (S.explode > 0.45 || isSel);
      mk.style.opacity = showMark ? (S.sel && !isSel ? '0.28' : '1') : '0';
      mk.style.pointerEvents = showMark ? 'auto' : 'none';
      mk.style.transform = `translate(-50%, -50%) translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
    });

    // 风道气流 & 声波动画
    fxAirflow.style.opacity = (S.demo * exEase).toFixed(3);
    fxWaves.style.opacity = (S.demo * exEase).toFixed(3);
    if (S.demo > 0.01) {
      airPaths.forEach((p, i) => {
        const spread = (i - 2) * 14;
        const x1 = fanPos.x - 10;
        const y1 = fanPos.y - 6 + spread * 0.5;
        const cx = (fanPos.x + ventPos.x) * 0.5 - 10;
        const cy = (fanPos.y + ventPos.y) * 0.5 - 16 + spread * 0.6;
        const x2 = ventPos.x - 56;
        const y2 = ventPos.y + 22 + spread;
        p.setAttribute('d', `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`);
        const dashOff = -((t * 150 + i * 36) % 178);
        p.setAttribute('stroke-dashoffset', dashOff.toFixed(1));
      });

      waveCircles.forEach((c, i) => {
        const phase = (t * 0.85 + i / 3) % 1;
        const rx = 24 + phase * 82;
        const ry = 18 + phase * 62;
        c.setAttribute('cx', (spkPos.x + 28).toFixed(1));
        c.setAttribute('cy', (spkPos.y + 8).toFixed(1));
        c.setAttribute('rx', rx.toFixed(1));
        c.setAttribute('ry', ry.toFixed(1));
        c.setAttribute('opacity', ((1 - phase) * 0.85).toFixed(3));
      });
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
