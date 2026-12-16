const CACHE = 'setlog-v189';
const IMG = 'setlog-img-1';   // 운동 그림은 버전이 바뀌어도 지우지 않고 계속 써요
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png'];
const SHEETS = ["./img/sheet/ab_slide.webp", "./img/sheet/abs_rollout.webp", "./img/sheet/air_bike.webp", "./img/sheet/arm_pulldown.webp", "./img/sheet/back_squat.webp", "./img/sheet/band_squat.webp", "./img/sheet/bb_calf.webp", "./img/sheet/bb_curl.webp", "./img/sheet/bb_row.webp", "./img/sheet/bench.webp", "./img/sheet/bentover_lat.webp", "./img/sheet/bss.webp", "./img/sheet/btn_press.webp", "./img/sheet/bulgarian.webp", "./img/sheet/burpee.webp", "./img/sheet/cable_cross.webp", "./img/sheet/cable_crunch.webp", "./img/sheet/cable_front.webp", "./img/sheet/cable_lateral.webp", "./img/sheet/cable_oh_ext.webp", "./img/sheet/calf_raise.webp", "./img/sheet/chest_fly_m.webp", "./img/sheet/chest_press_m.webp", "./img/sheet/chinup.webp", "./img/sheet/crunch.webp", "./img/sheet/cycle.webp", "./img/sheet/db_bench.webp", "./img/sheet/db_curl.webp", "./img/sheet/db_fly.webp", "./img/sheet/db_front.webp", "./img/sheet/db_wide_squat.webp", "./img/sheet/db_wrist.webp", "./img/sheet/deadlift.webp", "./img/sheet/decline_bench.webp", "./img/sheet/decline_crunch.webp", "./img/sheet/decline_press_m.webp", "./img/sheet/dips.webp", "./img/sheet/donkey.webp", "./img/sheet/face_pull.webp", "./img/sheet/frog.webp", "./img/sheet/front_squat.webp", "./img/sheet/goblet_squat.webp", "./img/sheet/hack_squat.webp", "./img/sheet/ham_stretch.webp", "./img/sheet/hammer.webp", "./img/sheet/hanging_lr.webp", "./img/sheet/high_row2.webp", "./img/sheet/hip_abd.webp", "./img/sheet/hip_airplane.webp", "./img/sheet/hip_thrust.webp", "./img/sheet/hyper_ext.webp", "./img/sheet/incline_bench.webp", "./img/sheet/incline_curl.webp", "./img/sheet/incline_db_bench.webp", "./img/sheet/incline_db_fly.webp", "./img/sheet/incline_hammer.webp", "./img/sheet/incline_oh_ext.webp", "./img/sheet/incline_press_m.webp", "./img/sheet/interval_run.webp", "./img/sheet/kickback.webp", "./img/sheet/knee_in_hip.webp", "./img/sheet/latpull.webp", "./img/sheet/leg_curl.webp", "./img/sheet/leg_ext.webp", "./img/sheet/leg_press.webp", "./img/sheet/leg_raise.webp", "./img/sheet/lunge.webp", "./img/sheet/lunge_kick.webp", "./img/sheet/lying_db_ext.webp", "./img/sheet/lying_leg_curl.webp", "./img/sheet/machine_side.webp", "./img/sheet/narrow_bench.webp", "./img/sheet/oh_ext.webp", "./img/sheet/ohp.webp", "./img/sheet/onearm_row.webp", "./img/sheet/plate_curl.webp", "./img/sheet/preacher.webp", "./img/sheet/pullup.webp", "./img/sheet/pushdown.webp", "./img/sheet/pushup.webp", "./img/sheet/rdl.webp", "./img/sheet/rear_delt.webp", "./img/sheet/rev_curl.webp", "./img/sheet/rev_pecdeck.webp", "./img/sheet/rev_wrist.webp", "./img/sheet/rope_curl.webp", "./img/sheet/rowing.webp", "./img/sheet/seated_calf.webp", "./img/sheet/seated_leg_curl.webp", "./img/sheet/seated_leg_press.webp", "./img/sheet/seated_row.webp", "./img/sheet/shoulder_press.webp", "./img/sheet/side_crunch.webp", "./img/sheet/side_lateral.webp", "./img/sheet/sissy_squat.webp", "./img/sheet/skull.webp", "./img/sheet/sl_calf.webp", "./img/sheet/sl_dl.webp", "./img/sheet/smith_calf.webp", "./img/sheet/smith_lunge.webp", "./img/sheet/split_lunge.webp", "./img/sheet/stepmill.webp", "./img/sheet/stiff_dl.webp", "./img/sheet/sumo_dl.webp", "./img/sheet/sumo_squat.webp", "./img/sheet/tbar_row.webp", "./img/sheet/top_half.webp", "./img/sheet/v_squat.webp", "./img/sheet/walking_lunge.webp", "./img/sheet/wgs.webp", "./img/sheet/wide_pullup.webp", "./img/sheet/wrist_curl.webp", "./img/sheet/wrist_roller.webp"];
function warmSheets() {
  return caches.open(IMG).then(async c => {
    for (const u of SHEETS) { try { if (!(await c.match(u))) { const r = await fetch(u); if (r.ok) await c.put(u, r); } } catch (e) {} }
  });
}
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== IMG).map(k => caches.delete(k)))).then(() => self.clients.claim()));
  warmSheets();
});
self.addEventListener('message', e => { if (e.data === 'warm') e.waitUntil(warmSheets()); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // 앱 화면: 인터넷 되면 최신, 안 되면 저장본
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req.url, { cache: 'no-store', credentials: 'same-origin' }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('./index.html', c)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // 운동 그림: 그림 저장소 먼저
  if (req.url.includes('/img/sheet/')) {
    e.respondWith(caches.open(IMG).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }))));
    return;
  }
  // 그 외(아이콘, 글꼴): 저장본 먼저
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
    return r;
  }).catch(() => hit)));
});
