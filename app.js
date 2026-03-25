/* ============================================================
   app.js – Data-driven CMS + Liquid Glass + Three.js City
   ============================================================ */

// ─── DEFAULT DATA ──────────────────────────────────
const ADMIN_CODE = '11D2GEO2025';
const STORAGE_KEY = 'geo11d2_data';

const DEFAULT_DATA = {
  settings: {
    productName: 'Sa Bàn Thành Phố Thông Minh',
    teamName: 'Team Địa Lý 11D2',
    schoolName: 'THPT Đoàn Kết - Hai Bà Trưng',
    bgImage: ''
  },
  products: [
    {
      icon: '⚡', title: 'Pin Năng Lượng Môi Trường',
      desc: 'Thu thập năng lượng từ môi trường xung quanh và chuyển đổi thành điện năng',
      modalTitle: 'Pin Năng Lượng Môi Trường',
      modalBody: '<p>Pin năng lượng môi trường là công nghệ thu thập năng lượng từ môi trường xung quanh và chuyển đổi thành điện năng để cung cấp cho các thiết bị điện tử.</p><p>Nguồn năng lượng này có thể đến từ ánh sáng, nhiệt độ, rung động cơ học hoặc sóng vô tuyến. Công nghệ này thuộc lĩnh vực <strong>Energy Harvesting</strong>, giúp tạo ra nguồn điện nhỏ nhưng ổn định cho các thiết bị tiêu thụ năng lượng thấp.</p><h4>Ba thành phần chính:</h4><ul><li><strong>Bộ thu năng lượng:</strong> Thu năng lượng từ môi trường như ánh sáng, nhiệt hoặc chuyển động.</li><li><strong>Mạch chuyển đổi năng lượng:</strong> Chuyển đổi năng lượng thu được thành điện năng sử dụng được.</li><li><strong>Bộ lưu trữ năng lượng:</strong> Lưu trữ điện năng trong pin nhỏ hoặc tụ điện để cung cấp cho thiết bị khi cần.</li></ul>'
    },
    {
      icon: '🔋', title: 'Công Dụng Pin Năng Lượng',
      desc: 'Cung cấp điện, giảm nhu cầu thay pin và ứng dụng trong IoT, y tế',
      modalTitle: 'Công Dụng Pin Năng Lượng Môi Trường',
      modalBody: '<ul><li><strong>Cung cấp điện cho thiết bị nhỏ:</strong> Cảm biến, đồng hồ điện tử hoặc thiết bị IoT.</li><li><strong>Giảm nhu cầu thay pin:</strong> Thiết bị có thể hoạt động lâu dài mà không cần thay pin nhiều lần.</li><li><strong>Ứng dụng IoT:</strong> Sử dụng trong mạng cảm biến không dây, nhà thông minh và thiết bị giám sát môi trường.</li><li><strong>Thiết bị y tế:</strong> Thiết bị theo dõi sức khỏe hoặc cấy ghép dùng nhiệt/chuyển động của cơ thể.</li><li><strong>Bảo vệ môi trường:</strong> Tận dụng năng lượng tự nhiên giúp giảm lượng pin thải ra và hạn chế ô nhiễm.</li><li><strong>Khu vực khó tiếp cận:</strong> Rừng, núi, công trình ngầm hoặc trạm quan trắc có thể dùng pin này.</li></ul>'
    },
    {
      icon: '💧', title: 'Hồ Nhân Tạo',
      desc: 'Hệ thống hồ nhân tạo với các mục đích thủy lợi, thủy điện và kiểm soát lũ',
      modalTitle: 'Các Mục Đích Chính Của Hồ Nhân Tạo',
      modalBody: '<ul><li><strong>Thủy lợi và cung cấp nước:</strong> Tích trữ nước trong mùa mưa, cung cấp nước tưới và sinh hoạt trong mùa khô.</li><li><strong>Thủy điện:</strong> Vận hành các nhà máy thủy điện (ví dụ: hồ Trị An, hồ Hòa Bình).</li><li><strong>Kiểm soát lũ và hạn hán:</strong> Điều tiết dòng chảy, cắt lũ cho hạ lưu và chống hạn.</li><li><strong>Nuôi trồng thủy sản:</strong> Diện tích mặt nước lớn tạo môi trường phát triển nuôi trồng và đánh bắt.</li><li><strong>Du lịch và cảnh quan:</strong> Tạo cảnh quan đẹp, nơi tham quan, nghỉ dưỡng.</li><li><strong>Điều hòa khí hậu:</strong> Giúp cân bằng hệ sinh thái và cải thiện khí hậu vùng lân cận.</li></ul>'
    },
    {
      icon: '🌊', title: 'Cống Lọc Nước Hồ',
      desc: 'Hệ thống lọc nước tuần hoàn kín, đảm bảo chất lượng nước trong xanh',
      modalTitle: 'Cống Lọc Nước Hồ',
      modalBody: '<p>Hoạt động dựa trên nguyên lý <strong>tuần hoàn kín</strong>, hút nước bẩn, đi qua bộ lọc để giữ lại cặn bẩn và trả lại nước sạch.</p><h4>Quy trình chi tiết:</h4><ol><li><strong>Hút nước:</strong> Máy bơm hoạt động liên tục, hút nước từ hồ qua các đường ống dẫn.</li><li><strong>Lọc thô:</strong> Nước qua giỏ lọc để loại bỏ rác thải lớn.</li><li><strong>Lọc tinh:</strong> Nước đi vào bình lọc chứa cát thạch anh, than hoạt tính.</li><li><strong>Trả nước:</strong> Nước sạch được đưa trở lại hồ.</li><li><strong>Bảo dưỡng:</strong> Rửa ngược (Backwash) để vệ sinh lõi lọc định kỳ.</li></ol><p>Hệ thống lọc thường hoạt động <strong>tự động hoặc bán tự động</strong>, giúp duy trì chất lượng nước.</p>'
    }
  ],
  members: { design: [], construction: [], ideas: [] }
};

// ─── STATE ─────────────────────────────────────────
let data;
let currentMemberTab = 'design';
let currentAdminSection = 'members';

function loadData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      data = JSON.parse(stored);
      // Ensure all fields exist (merge with defaults)
      if (!data.settings) data.settings = { ...DEFAULT_DATA.settings };
      if (!data.products) data.products = JSON.parse(JSON.stringify(DEFAULT_DATA.products));
      if (!data.members) data.members = { design: [], construction: [], ideas: [] };
    } catch { data = JSON.parse(JSON.stringify(DEFAULT_DATA)); }
  } else {
    data = JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function saveData() { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }

loadData();

// ─── WATER RIPPLE ──────────────────────────────────
function createRipple(e) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2;
  const x = e.clientX - rect.left - size / 2;
  const y = e.clientY - rect.top - size / 2;

  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = x + 'px'; ripple.style.top = y + 'px';
  el.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());

  const ring = document.createElement('span');
  ring.className = 'ripple-ring';
  ring.style.width = ring.style.height = size + 'px';
  ring.style.left = x + 'px'; ring.style.top = y + 'px';
  el.appendChild(ring);
  ring.addEventListener('animationend', () => ring.remove());

  setTimeout(() => {
    const ring2 = document.createElement('span');
    ring2.className = 'ripple-ring';
    ring2.style.width = ring2.style.height = size + 'px';
    ring2.style.left = x + 'px'; ring2.style.top = y + 'px';
    el.appendChild(ring2);
    ring2.addEventListener('animationend', () => ring2.remove());
  }, 120);
}

function initRipples() {
  document.querySelectorAll('.ripple-container, .admin-btn, .admin-btn-secondary, .admin-btn-danger, .admin-tab, .admin-nav-tab, .scroll-arrow, .nav-link, .modal-close, .admin-close').forEach(el => {
    el.style.position = el.style.position || 'relative';
    el.style.overflow = 'hidden';
    el.removeEventListener('click', createRipple);
    el.addEventListener('click', createRipple);
  });
}

// ─── SMOOTH SCROLL ─────────────────────────────────
function smoothScrollTo(targetEl, duration = 850) {
  const offset = 75;
  const targetY = targetEl.getBoundingClientRect().top + window.scrollY - offset;
  const startY = window.scrollY;
  const dist = targetY - startY;
  let start = null;
  function ease(t) { return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2; }
  function step(ts) {
    if (!start) start = ts;
    const p = Math.min((ts - start) / duration, 1);
    window.scrollTo(0, startY + dist * ease(p));
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function initSmoothNav() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('href').replace('#', ''));
      if (target) smoothScrollTo(target);
    });
  });
}

// ─── RENDER SITE CONTENT ─────────────────────────
function renderSiteContent() {
  const s = data.settings;
  // Hero
  const accent = document.getElementById('hero-title-accent');
  if (accent) accent.textContent = s.productName;
  const badge = document.getElementById('hero-badge');
  if (badge) badge.textContent = '📍 ' + s.schoolName;
  // Root node
  const rootText = document.getElementById('root-node-text');
  if (rootText) rootText.textContent = s.productName;
  // Team section
  const teamTitle = document.getElementById('team-title');
  if (teamTitle) teamTitle.textContent = s.teamName;
  const teamSchool = document.getElementById('team-school');
  if (teamSchool) teamSchool.textContent = s.schoolName;
  // Background image
  if (s.bgImage) {
    document.body.style.backgroundImage = `url('${s.bgImage}')`;
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
    document.body.style.backgroundAttachment = 'fixed';
  } else {
    document.body.style.backgroundImage = '';
  }
}

// ─── RENDER PRODUCT BRANCHES ───────────────────────
function renderBranches() {
  const container = document.getElementById('tree-branches');
  container.innerHTML = '';
  data.products.forEach((p, i) => {
    const side = i % 2 === 0 ? 'left' : 'right';
    const branch = document.createElement('div');
    branch.className = `branch branch-${side} animate-branch`;
    branch.dataset.delay = String(i * 150);
    branch.innerHTML = `
      <div class="branch-connector ${side}-connector"></div>
      <div class="branch-card glass-interactive ripple-container" onclick="openModal(${i})">
        <div class="branch-number">0${i + 1}</div>
        <div class="branch-icon">${p.icon}</div>
        <h3 class="branch-title">${p.title}</h3>
        <p class="branch-desc">${p.desc}</p>
        <div class="branch-read-more">Xem chi tiết →</div>
      </div>
    `;
    container.appendChild(branch);
  });
  // Re-observe for animation
  initBranchAnimations();
  initRipples();
}

// ─── MODAL ─────────────────────────────────────────
function openModal(idx) {
  const p = data.products[idx];
  if (!p) return;
  document.getElementById('modal-dyn-icon').textContent = p.icon;
  document.getElementById('modal-dyn-title').textContent = p.modalTitle || p.title;
  document.getElementById('modal-dyn-body').innerHTML = p.modalBody || '';
  document.getElementById('modal-overlay').classList.add('active');
  document.getElementById('modal-dynamic').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('active');
  document.getElementById('modal-dynamic').classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeAdmin(); } });

// ─── MEMBERS ───────────────────────────────────────
function renderAllMembers() { ['design', 'construction', 'ideas'].forEach(renderGroup); }

function renderGroup(group) {
  const grid = document.getElementById(`members-${group}`);
  const cls = { design: 'mc-design', construction: 'mc-construction', ideas: 'mc-ideas' }[group];
  grid.innerHTML = '';
  if (!data.members[group] || data.members[group].length === 0) {
    for (let i = 0; i < 3; i++) {
      const s = document.createElement('div');
      s.className = 'member-empty-slot';
      s.innerHTML = '<span>+</span><span>Chờ thêm thành viên</span>';
      grid.appendChild(s);
    }
    return;
  }
  data.members[group].forEach(m => {
    const c = document.createElement('div');
    c.className = `member-card glass-interactive ${cls}`;
    c.innerHTML = `<div class="member-avatar">${m.emoji||'👤'}</div><div class="member-name">${m.name}</div><div class="member-role">${m.role}</div>`;
    grid.appendChild(c);
  });
}

// ─── INTRO ─────────────────────────────────────────
function runIntro() {
  const container = document.getElementById('intro-particles');
  for (let i = 0; i < 35; i++) {
    const s = document.createElement('span');
    const sz = Math.random() * 3.5 + 1;
    s.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random()*100}%;animation-duration:${Math.random()*7+5}s;animation-delay:${Math.random()*4}s;`;
    container.appendChild(s);
  }
  const lines = [
    { el: document.getElementById('intro-line-1'), delay: 400, dur: 750 },
    { el: document.getElementById('intro-line-2'), delay: 1500, dur: 750 },
    { el: document.getElementById('intro-line-3'), delay: 2600, dur: 900 }
  ];
  lines.forEach(({ el, delay, dur }) => {
    setTimeout(() => { el.style.animation = `fadeIn ${dur}ms ease forwards`; }, delay);
  });
  setTimeout(() => {
    const intro = document.getElementById('intro-screen');
    const main = document.getElementById('main-site');
    intro.style.animation = 'fadeOut 1.3s cubic-bezier(0.7,0,0.3,1) forwards';
    main.classList.remove('hidden');
    setTimeout(() => {
      main.classList.add('visible');
      initMain();
      setTimeout(() => {
        document.getElementById('navbar').classList.add('visible');
        document.querySelectorAll('.reveal-up').forEach((el, i) => {
          setTimeout(() => el.classList.add('active'), i * 200);
        });
      }, 400);
    }, 400);
    setTimeout(() => { intro.style.display = 'none'; }, 1600);
  }, 4800);
}

// ─── INIT MAIN ─────────────────────────────────────
function initMain() {
  renderSiteContent();
  renderBranches();
  renderAllMembers();
  initHeroCanvas();
  initCityThreeJS();
  initScrollCTA();
  initSmoothNav();
  initNavHighlight();
  initRipples();
}

// ─── HERO CANVAS ───────────────────────────────────
function initHeroCanvas() {
  const c = document.getElementById('hero-canvas');
  const ctx = c.getContext('2d');
  let W, H, pts;
  function resize() { W = c.width = window.innerWidth; H = c.height = window.innerHeight; }
  function create() {
    pts = Array.from({ length: 45 }, () => ({
      x: Math.random()*W, y: Math.random()*H,
      vx: (Math.random()-0.5)*0.12, vy: (Math.random()-0.5)*0.12,
      r: Math.random()*1+0.3, a: Math.random()*0.1+0.02
    }));
  }
  function draw() {
    ctx.clearRect(0,0,W,H);
    for (let i=0; i<pts.length; i++) {
      for (let j=i+1; j<pts.length; j++) {
        const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y, d=Math.sqrt(dx*dx+dy*dy);
        if (d<130) { ctx.strokeStyle=`rgba(139,92,246,${0.04*(1-d/130)})`; ctx.lineWidth=0.4; ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y); ctx.stroke(); }
      }
    }
    pts.forEach(p => {
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0)p.x=W; if(p.x>W)p.x=0; if(p.y<0)p.y=H; if(p.y>H)p.y=0;
      ctx.fillStyle=`rgba(139,92,246,${p.a})`; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  resize(); create(); draw();
  window.addEventListener('resize', () => { resize(); create(); });
}

// ─── THREE.JS 3D CITY ─────────────────────────────
function initCityThreeJS() {
  const container = document.getElementById('city-3d-container');
  if (!container) return;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xe5ede5);
  scene.fog = new THREE.FogExp2(0xe5ede5, 0.016);

  const W = container.clientWidth || 400, H = container.clientHeight || 400;
  const camera = new THREE.PerspectiveCamera(50, W/H, 0.1, 1000);
  camera.position.set(18, 14, 18);
  camera.lookAt(0,0,0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(W, H);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);
  renderer.domElement.style.borderRadius = '28px';

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.05;
  controls.autoRotate = true; controls.autoRotateSpeed = 1.0;
  controls.maxPolarAngle = Math.PI/2.2;
  controls.minDistance = 10; controls.maxDistance = 35;

  // Lights
  scene.add(new THREE.AmbientLight(0xb0c4de, 0.55));
  scene.add(new THREE.HemisphereLight(0x87ceeb, 0x556b2f, 0.45));
  const dir = new THREE.DirectionalLight(0xfff8e1, 0.95);
  dir.position.set(15, 20, 10); dir.castShadow = true;
  dir.shadow.mapSize.set(1024,1024);
  dir.shadow.camera.left=-20; dir.shadow.camera.right=20;
  dir.shadow.camera.top=20; dir.shadow.camera.bottom=-20;
  scene.add(dir);

  // Ground
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40,40), new THREE.MeshPhongMaterial({color:0x7ec850}));
  ground.rotation.x=-Math.PI/2; ground.receiveShadow=true; scene.add(ground);

  // Roads
  function road(x,z,w,d){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshPhongMaterial({color:0x555555}));m.rotation.x=-Math.PI/2;m.position.set(x,0.02,z);m.receiveShadow=true;scene.add(m);}
  road(0,0,30,1.5); road(0,0,1.5,30); road(6,6,12,1.2); road(-6,-6,12,1.2);

  // Sidewalks
  function sidewalk(x,z,w,d){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshPhongMaterial({color:0xccccbb}));m.rotation.x=-Math.PI/2;m.position.set(x,0.015,z);scene.add(m);}
  sidewalk(0,1.2,30,0.5); sidewalk(0,-1.2,30,0.5); sidewalk(1.2,0,0.5,30); sidewalk(-1.2,0,0.5,30);

  // Crosswalks
  function crosswalk(x,z,r){for(let i=-2;i<=2;i++){const s=new THREE.Mesh(new THREE.PlaneGeometry(0.22,1.3),new THREE.MeshBasicMaterial({color:0xffffff}));s.rotation.x=-Math.PI/2;s.rotation.z=r;s.position.set(x+(r===0?i*0.35:0),0.025,z+(r!==0?i*0.35:0));scene.add(s);}}
  crosswalk(0,3.5,0); crosswalk(0,-3.5,0); crosswalk(3.5,0,Math.PI/2); crosswalk(-3.5,0,Math.PI/2);

  // Buildings
  const bClr=[0x4488cc,0x5577bb,0x6699dd,0x7788bb,0x5566aa,0x88aacc,0x667799];
  const blds=[{x:4,z:-5,w:2.5,d:2.5,h:8},{x:-5,z:-4,w:2,d:2,h:6},{x:7,z:3,w:3,d:2,h:10},{x:-3,z:5,w:2,d:2,h:5},{x:2,z:7,w:1.8,d:1.8,h:7},{x:-7,z:2,w:2.5,d:3,h:4},{x:5,z:-9,w:2,d:2,h:12},{x:-4,z:-8,w:3,d:2,h:6},{x:9,z:-3,w:2,d:2,h:9},{x:-8,z:-2,w:2,d:2,h:3},{x:1,z:3,w:1.5,d:1.5,h:15},{x:-2,z:-2,w:2,d:2,h:4}];
  blds.forEach((b,i)=>{
    const m=new THREE.Mesh(new THREE.BoxGeometry(b.w,b.h,b.d),new THREE.MeshPhongMaterial({color:bClr[i%bClr.length],transparent:true,opacity:0.85,specular:0xffffff,shininess:100}));
    m.position.set(b.x,b.h/2,b.z); m.castShadow=true; m.receiveShadow=true; scene.add(m);
    for(let r=0;r<Math.floor(b.h/1.2);r++){const w=new THREE.Mesh(new THREE.PlaneGeometry(b.w*0.65,0.25),new THREE.MeshBasicMaterial({color:0xfff8dc,transparent:true,opacity:0.4+Math.random()*0.3}));w.position.set(b.x,r*1.2+1,b.z+b.d/2+0.01);scene.add(w);}
    if(b.h>6){const a=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.8,4),new THREE.MeshPhongMaterial({color:0x888888}));a.position.set(b.x,b.h+0.4,b.z);scene.add(a);const l=new THREE.Mesh(new THREE.SphereGeometry(0.04,4,4),new THREE.MeshBasicMaterial({color:0xff0000}));l.position.set(b.x,b.h+0.8,b.z);scene.add(l);}
    if(b.h>4){const ac=new THREE.Mesh(new THREE.BoxGeometry(0.25,0.15,0.15),new THREE.MeshPhongMaterial({color:0xcccccc}));ac.position.set(b.x+b.w/2-0.25,b.h+0.08,b.z);scene.add(ac);}
  });

  // Trees
  function tree(x,z,s=1){const t=new THREE.Mesh(new THREE.CylinderGeometry(0.1*s,0.13*s,1*s,8),new THREE.MeshPhongMaterial({color:0x8B4513}));t.position.set(x,0.5*s,z);t.castShadow=true;scene.add(t);const c=new THREE.Mesh(new THREE.SphereGeometry(0.6*s,8,8),new THREE.MeshPhongMaterial({color:0x228B22,flatShading:true}));c.position.set(x,1.3*s,z);c.castShadow=true;scene.add(c);}
  [[-2,8],[3,9],[-9,5],[10,6],[-10,-5],[8,-7],[-6,8],[4,-3],[-3,-6],[6,-6],[-5,1],[3,-10],[-8,7],[10,-9],[7,8],[-10,0],[0,10],[0,-10],[-11,-8],[11,5],[-9,-9],[9,9]].forEach(([x,z])=>tree(x,z,0.75+Math.random()*0.5));

  // Lake
  const lake=new THREE.Mesh(new THREE.CircleGeometry(3,32),new THREE.MeshPhongMaterial({color:0x4499cc,transparent:true,opacity:0.55,specular:0xffffff,shininess:200}));
  lake.rotation.x=-Math.PI/2;lake.position.set(-5,0.05,6);scene.add(lake);

  // Fountain
  const fb=new THREE.Mesh(new THREE.CylinderGeometry(0.7,0.9,0.35,16),new THREE.MeshPhongMaterial({color:0xaaaaaa,specular:0xffffff,shininess:60}));fb.position.set(-5,0.22,6);scene.add(fb);
  const fp=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.1,1.3,8),new THREE.MeshPhongMaterial({color:0xbbbbbb}));fp.position.set(-5,0.9,6);scene.add(fp);
  const drops=[];for(let i=0;i<18;i++){const d=new THREE.Mesh(new THREE.SphereGeometry(0.03,4,4),new THREE.MeshBasicMaterial({color:0x88ccff,transparent:true,opacity:0.5}));const a=Math.random()*Math.PI*2;d.position.set(-5,1.4,6);d.userData={angle:a,radius:Math.random()*0.4,speed:0.5+Math.random()*0.5,phase:Math.random()*Math.PI*2};scene.add(d);drops.push(d);}

  // Wind turbines
  const blades=[];
  function turbine(x,z){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.1,5.5,8),new THREE.MeshPhongMaterial({color:0xeeeeee}));p.position.set(x,2.75,z);p.castShadow=true;scene.add(p);const h=new THREE.Mesh(new THREE.SphereGeometry(0.18,8,8),new THREE.MeshPhongMaterial({color:0xdddddd}));h.position.set(x,5.5,z);scene.add(h);const g=new THREE.Group();for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.1,2.2,0.025),new THREE.MeshPhongMaterial({color:0xf0f0f0}));b.position.y=1.1;const w=new THREE.Group();w.add(b);w.rotation.z=(Math.PI*2/3)*i;g.add(w);}g.position.set(x,5.5,z);scene.add(g);blades.push(g);}
  turbine(-10,3);turbine(10,-4);turbine(-8,-7);turbine(8,7);

  // Solar panels
  function solar(x,z,r=0){const p=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.05,1),new THREE.MeshPhongMaterial({color:0x1a3a5c,specular:0x6688aa,shininess:80}));p.position.set(x,0.55,z);p.rotation.x=-Math.PI/6;p.rotation.y=r;scene.add(p);const f=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.7,6),new THREE.MeshPhongMaterial({color:0x999999}));f.position.set(x,0.28,z);scene.add(f);}
  solar(-11,-2,0.3);solar(-12,-2,0.3);solar(-11,-3.5,0.3);solar(-12,-3.5,0.3);solar(11,2,-0.5);solar(12,2,-0.5);

  // Cars
  const cClr=[0xff4444,0x4444ff,0xffff44,0x44ff44,0xff8800];
  function car(x,z,r=0){const b=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.35,0.55),new THREE.MeshPhongMaterial({color:cClr[Math.floor(Math.random()*cClr.length)]}));b.position.set(x,0.28,z);b.rotation.y=r;b.castShadow=true;scene.add(b);const c=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.25,0.45),new THREE.MeshPhongMaterial({color:0xaaddff,transparent:true,opacity:0.65}));c.position.set(x,0.5,z);c.rotation.y=r;scene.add(c);}
  car(2,0.9,0);car(-3,-0.9,Math.PI);car(0.9,4,Math.PI/2);car(-0.9,-3,-Math.PI/2);car(5,0.9,0);car(-6,-0.9,Math.PI);

  // Street lamps
  function lamp(x,z){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.05,2.8,6),new THREE.MeshPhongMaterial({color:0x444444}));p.position.set(x,1.4,z);scene.add(p);const a=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.03,0.03),new THREE.MeshPhongMaterial({color:0x444444}));a.position.set(x+0.35,2.8,z);scene.add(a);const l=new THREE.Mesh(new THREE.SphereGeometry(0.08,6,6),new THREE.MeshBasicMaterial({color:0xffee88}));l.position.set(x+0.7,2.75,z);scene.add(l);const pl=new THREE.PointLight(0xffdd66,0.25,4);pl.position.set(x+0.7,2.7,z);scene.add(pl);}
  [[2,1.8],[-2,1.8],[5,1.8],[-5,1.8],[8,1.8],[2,-1.8],[-2,-1.8],[5,-1.8],[-5,-1.8],[1.8,3],[1.8,-3],[1.8,6]].forEach(([x,z])=>lamp(x,z));

  // Flower beds
  function flowers(cx,cz,n=8){const p=new THREE.Mesh(new THREE.CircleGeometry(0.7,12),new THREE.MeshPhongMaterial({color:0x55aa33}));p.rotation.x=-Math.PI/2;p.position.set(cx,0.02,cz);scene.add(p);const fc=[0xff6688,0xffaa44,0xff44aa,0xffdd55,0xaa66ff];for(let i=0;i<n;i++){const a=(i/n)*Math.PI*2,r=0.25+Math.random()*0.3;const f=new THREE.Mesh(new THREE.SphereGeometry(0.07,6,6),new THREE.MeshPhongMaterial({color:fc[i%fc.length]}));f.position.set(cx+Math.cos(a)*r,0.13,cz+Math.sin(a)*r);scene.add(f);}}
  flowers(3,5,10);flowers(-2,9,8);flowers(8,-5,6);flowers(-9,3,8);flowers(4,-8,7);

  // Benches
  function bench(x,z,r=0){const s=new THREE.Mesh(new THREE.BoxGeometry(1,0.07,0.35),new THREE.MeshPhongMaterial({color:0x8B4513}));s.position.set(x,0.32,z);s.rotation.y=r;scene.add(s);const b=new THREE.Mesh(new THREE.BoxGeometry(1,0.4,0.05),new THREE.MeshPhongMaterial({color:0x8B4513}));b.position.set(x+Math.sin(r)*0.15,0.5,z+Math.cos(r)*0.15);b.rotation.y=r;scene.add(b);}
  bench(-3,7.5,0);bench(-7,5,Math.PI/2);bench(6,5,Math.PI);

  // Bus stops
  function busStop(x,z){const r=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.06,0.9),new THREE.MeshPhongMaterial({color:0x6688aa,transparent:true,opacity:0.65}));r.position.set(x,2.1,z);scene.add(r);for(let px of[-0.8,0.8]){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,2.1,6),new THREE.MeshPhongMaterial({color:0x888888}));p.position.set(x+px,1.05,z+0.4);scene.add(p);}const bp=new THREE.Mesh(new THREE.BoxGeometry(1.8,1.3,0.03),new THREE.MeshPhongMaterial({color:0x88aacc,transparent:true,opacity:0.45}));bp.position.set(x,1.3,z-0.4);scene.add(bp);}
  busStop(7,1.8);busStop(-7,-1.8);

  // Animate
  let t=0;
  function animate(){
    requestAnimationFrame(animate);
    controls.update(); t+=0.016;
    blades.forEach(b=>{b.rotation.z+=0.025;});
    drops.forEach(d=>{const u=d.userData;const p=(t*u.speed+u.phase)%Math.PI;d.position.y=1.4+Math.sin(p)*1;d.position.x=-5+Math.cos(u.angle)*(u.radius+p/Math.PI*0.7);d.position.z=6+Math.sin(u.angle)*(u.radius+p/Math.PI*0.7);d.material.opacity=0.5*(1-p/Math.PI);});
    renderer.render(scene,camera);
  }
  animate();

  const ro = new ResizeObserver(()=>{const w=container.clientWidth,h=container.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);});
  ro.observe(container);
}

// ─── SCROLL CTA ────────────────────────────────────
function initScrollCTA() {
  const cta = document.getElementById('scroll-cta');
  const arrow = document.getElementById('scroll-arrow');
  const target = document.getElementById('product');
  if (cta) cta.addEventListener('click', () => smoothScrollTo(target));
  if (arrow) arrow.addEventListener('click', () => smoothScrollTo(target));
}

// ─── NAV HIGHLIGHT ─────────────────────────────────
function initNavHighlight() {
  const sects = [
    { id: 'hero', nav: null },
    { id: 'product', nav: 'nav-product' },
    { id: 'meaning', nav: 'nav-meaning' },
    { id: 'about', nav: 'nav-about' },
  ];
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        sects.forEach(s => { if (s.nav) document.getElementById(s.nav).classList.remove('active'); });
        const match = sects.find(s => s.id === en.target.id);
        if (match && match.nav) document.getElementById(match.nav).classList.add('active');
      }
    });
  }, { threshold: 0.3 });
  sects.forEach(s => { const el = document.getElementById(s.id); if (el) obs.observe(el); });
}

// ─── BRANCH ANIMATIONS ────────────────────────────
function initBranchAnimations() {
  const cards = document.querySelectorAll('.branch-card');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const branch = en.target.closest('.animate-branch');
        const delay = parseInt(branch?.dataset.delay || 0);
        setTimeout(() => {
          en.target.classList.add('visible');
          en.target.style.transition = 'opacity 0.7s ease, transform 0.7s cubic-bezier(0.16,1,0.3,1)';
        }, delay);
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.15 });
  cards.forEach(c => obs.observe(c));
}

// (Admin accessed via visible button in footer)

// ─── ADMIN PANEL ──────────────────────────────────
function openAdmin() {
  document.getElementById('admin-overlay').classList.add('active');
  document.getElementById('admin-panel').classList.add('open');
  document.getElementById('admin-code-input').value = '';
  document.getElementById('admin-error').classList.add('hidden');
  document.getElementById('admin-login-view').classList.remove('hidden');
  document.getElementById('admin-main-view').classList.add('hidden');
  document.body.style.overflow = 'hidden';
}
function closeAdmin() {
  document.getElementById('admin-overlay').classList.remove('active');
  document.getElementById('admin-panel').classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('admin-overlay').addEventListener('click', closeAdmin);

function checkAdminCode() {
  const val = document.getElementById('admin-code-input').value.trim();
  if (val === ADMIN_CODE) {
    document.getElementById('admin-login-view').classList.add('hidden');
    document.getElementById('admin-main-view').classList.remove('hidden');
    renderAdminMembers();
    renderAdminProducts();
    loadSettingsForm();
    initRipples();
  } else {
    document.getElementById('admin-error').classList.remove('hidden');
    const inp = document.getElementById('admin-code-input');
    inp.value = ''; inp.style.borderColor = '#ff453a';
    setTimeout(() => { inp.style.borderColor = ''; }, 1000);
  }
}
document.getElementById('admin-code-input').addEventListener('keydown', e => { if (e.key === 'Enter') checkAdminCode(); });

// Admin section switching
function switchAdminSection(section) {
  currentAdminSection = section;
  document.querySelectorAll('.admin-nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(`navtab-${section}`).classList.add('active');
  document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
  document.getElementById(`admin-sec-${section}`).classList.add('active');
}

// Member tab switching
function switchMemberTab(tab) {
  currentMemberTab = tab;
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(`tab-${tab}`).classList.add('active');
  renderAdminMembers();
}

function addMember() {
  const name = document.getElementById('member-name').value.trim();
  const role = document.getElementById('member-role').value.trim();
  const emoji = document.getElementById('member-emoji').value.trim() || '👤';
  if (!name || !role) { alert('Vui lòng nhập đủ tên và chức vụ!'); return; }
  data.members[currentMemberTab].push({ name, role, emoji });
  saveData(); renderAllMembers(); renderAdminMembers();
  document.getElementById('member-name').value = '';
  document.getElementById('member-role').value = '';
  document.getElementById('member-emoji').value = '';
}

function deleteMember(group, idx) {
  data.members[group].splice(idx, 1);
  saveData(); renderAllMembers(); renderAdminMembers();
}

function renderAdminMembers() {
  const list = document.getElementById('admin-member-list');
  const tab = currentMemberTab;
  list.innerHTML = '';
  if (!data.members[tab] || data.members[tab].length === 0) {
    list.innerHTML = '<p style="color:var(--text-3);font-size:0.82rem;text-align:center;padding:0.8rem;">Chưa có thành viên nào</p>';
    return;
  }
  data.members[tab].forEach((m, idx) => {
    const item = document.createElement('div');
    item.className = 'admin-member-item';
    item.innerHTML = `<span class="item-emoji">${m.emoji||'👤'}</span><div class="item-info"><div class="item-name">${m.name}</div><div class="item-role">${m.role}</div></div><button class="item-del" onclick="deleteMember('${tab}',${idx})">Xóa</button>`;
    list.appendChild(item);
  });
}

// ─── ADMIN PRODUCTS ───────────────────────────────
function renderAdminProducts() {
  const list = document.getElementById('admin-products-list');
  list.innerHTML = '';

  // Add new product button at top
  const addForm = document.createElement('div');
  addForm.className = 'admin-add-product-form';
  addForm.innerHTML = `
    <h4>➕ Thêm Sản Phẩm Mới</h4>
    <input class="admin-input" id="new-product-icon" placeholder="Icon emoji (vd: ⚡)" />
    <input class="admin-input" id="new-product-title" placeholder="Tên sản phẩm" />
    <input class="admin-input" id="new-product-desc" placeholder="Mô tả ngắn" />
    <button class="admin-btn" onclick="addProduct()">➕ Thêm Sản Phẩm</button>
  `;
  list.appendChild(addForm);

  // Existing products
  data.products.forEach((p, i) => {
    const item = document.createElement('div');
    item.className = 'admin-product-item';
    // Escape HTML for safe display in inputs
    const escTitle = (p.title || '').replace(/"/g, '&quot;');
    const escDesc = (p.desc || '').replace(/"/g, '&quot;');
    const escModalTitle = (p.modalTitle || p.title || '').replace(/"/g, '&quot;');
    const escModalBody = (p.modalBody || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    item.innerHTML = `
      <div class="admin-product-header">
        <h4><span>${p.icon}</span> Sản phẩm ${i+1}: ${p.title}</h4>
        <button class="product-del-btn" onclick="deleteProduct(${i})">Xóa</button>
      </div>
      <div class="admin-product-fields">
        <label>Icon (emoji)</label>
        <input class="admin-input" value="${p.icon}" onchange="updateProduct(${i},'icon',this.value)" />
        <label>Tiêu đề</label>
        <input class="admin-input" value="${escTitle}" onchange="updateProduct(${i},'title',this.value)" />
        <label>Mô tả ngắn</label>
        <input class="admin-input" value="${escDesc}" onchange="updateProduct(${i},'desc',this.value)" />
        <label>Tiêu đề Modal</label>
        <input class="admin-input" value="${escModalTitle}" onchange="updateProduct(${i},'modalTitle',this.value)" />
        <label>Nội dung Modal (HTML)</label>
        <textarea class="admin-textarea" onchange="updateProduct(${i},'modalBody',this.value)">${p.modalBody||''}</textarea>
      </div>
    `;
    list.appendChild(item);
  });
}

function addProduct() {
  const icon = document.getElementById('new-product-icon').value.trim() || '📦';
  const title = document.getElementById('new-product-title').value.trim();
  const desc = document.getElementById('new-product-desc').value.trim();
  if (!title) { alert('Vui lòng nhập tên sản phẩm!'); return; }
  data.products.push({
    icon, title, desc: desc || 'Mô tả sản phẩm',
    modalTitle: title,
    modalBody: `<p>${desc || 'Nội dung chi tiết sản phẩm.'}</p>`
  });
  saveData();
  renderBranches();
  renderAdminProducts();
}

function deleteProduct(idx) {
  if (data.products.length <= 1) { alert('Cần ít nhất 1 sản phẩm!'); return; }
  if (!confirm(`Xóa sản phẩm "${data.products[idx].title}"?`)) return;
  data.products.splice(idx, 1);
  saveData();
  renderBranches();
  renderAdminProducts();
}

function updateProduct(idx, field, value) {
  data.products[idx][field] = value;
  saveData();
  renderBranches();
  renderAdminProducts();
}

// ─── ADMIN SETTINGS ───────────────────────────────
function loadSettingsForm() {
  document.getElementById('setting-product-name').value = data.settings.productName || '';
  document.getElementById('setting-team-name').value = data.settings.teamName || '';
  document.getElementById('setting-school-name').value = data.settings.schoolName || '';
  document.getElementById('setting-bg-image').value = data.settings.bgImage || '';
}

function saveSettings() {
  data.settings.productName = document.getElementById('setting-product-name').value.trim() || DEFAULT_DATA.settings.productName;
  data.settings.teamName = document.getElementById('setting-team-name').value.trim() || DEFAULT_DATA.settings.teamName;
  data.settings.schoolName = document.getElementById('setting-school-name').value.trim() || DEFAULT_DATA.settings.schoolName;
  data.settings.bgImage = document.getElementById('setting-bg-image').value.trim();
  saveData();
  renderSiteContent();
  renderBranches();
  alert('✅ Đã lưu cài đặt!');
}

function resetAllData() {
  if (!confirm('⚠️ Bạn có chắc muốn reset tất cả dữ liệu về mặc định?')) return;
  localStorage.removeItem(STORAGE_KEY);
  data = JSON.parse(JSON.stringify(DEFAULT_DATA));
  saveData();
  renderSiteContent();
  renderBranches();
  renderAllMembers();
  renderAdminMembers();
  renderAdminProducts();
  loadSettingsForm();
  alert('🔄 Đã reset về mặc định!');
}

// ─── KICK OFF ──────────────────────────────────────
runIntro();
