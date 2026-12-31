"use strict";

// keep in step with VERSION in sw.js; add a CHANGELOG entry for every release the user would notice
const APP_VERSION = 63;
const CHANGELOG = [
  { v: 63, date: "2026-12-31", added: ["Günlük: uyku süresi (saat). Son 7 günün ortalaması üstteki kartta, grafiği İlerleme'de"] },
  { v: 62, date: "2026-12-31", added: ["Vücut ölçüleri: Yağsız kütle grafiği. Kilo ve yağ oranından hesaplanır, ayrıca ölçü girmen gerekmez"] },
  { v: 61, date: "2026-12-31", added: ["Günlük: kendi kalori ve makro hedefini elle yazabilirsin (Hedef koy)", "Dönemler: hedef hız (kg/hafta). Kart yolunda mı, hızlı mı, yavaş mı olduğunu ve bitiş tarihindeki tahmini kiloyu gösterir; bitiş ileri bir tarih olabilir", "Takvim: ‹ › ile eski aylara git", "Hareket gelişimi: pull-up ve dips vücut ağırlığınla, ağırlıksız hareketler tekrar sayısıyla izlenir", "Gün ekranı: o gün programın dışında yaptığın hareketler de listelenir", "Grafikler: ilk, son ve en iyi değer grafiğin üstünde yazar; hedefin kesik çizgiyle, dönemlerin (cut, bulk) adıyla görünür"],
    changed: ["Adım grafiği sütun oldu; uzun aralıklarda adım ve kalori haftalık ortalamayla gösterilir", "Kilo grafiği: tartı değerleri nokta, 7 günlük ortalama çizgi", "Grafiklerde günlük noktalar koyulaştı, yazılar büyüdü; küçük ölçüm farkları artık uçurum gibi görünmez", "Sol–sağ ve yağ–yağsız kütle renkleri renk körlüğünde de ayrılır", "Haftalık seri takvim haftasına göre sayılır; artık günden güne değişmez", "Başka bir günden birkaç set yapınca antrenman o güne geçmez; hareketlerin çoğu hangi gündense onda kalır", "İlerleme çok daha hızlı açılır, setler daha hızlı kaydedilir", "Günlük: son kayıtlar iki satır; ondalıklar her yerde virgüllü", "Vücut kompozisyonu: yağsız kütle kaybı artık yeşil görünmez; haftalık hız iki ondalıklı"],
    fixed: ["Not ekleyince kaydedilmemiş set ya da kalori değerleri siliniyordu", "\"Seti kaydet\"e çift dokununca set iki kez kaydediliyordu", "Bir dönemde ağırlıksız hareket öne çıkınca İlerleme'nin alt yarısı boş kalabiliyordu", "Kayıt başarısız olursa artık uyarı çıkar; veritabanı bağlantısı koparsa kendisi yeniden bağlanır", "Eski bir kardiyo kaydını düzeltince yeni kayıt da o tarihe yazılıyordu", "Kardiyo grafiğinde tempo 6,5 gibi ondalık yazıyordu; artık 6:32 ve yukarı = daha hızlı"] },
  { v: 60, date: "2026-11-22", added: ["Antrenman: Son antrenmanlar listesi; dokununca o günün setlerini açar, düzeltebilirsin. Daha eski günler için tarih seçici"],
    changed: ["İlerleme: aralık seçimi aşağı kayarken ekranın üstünde kalır", "Set ekranı: Bugün sütununda sadece bugünün setleri; geçen seferin seti yanındaki sütunda", "Set ekranı: Geçmiş listesi bir önceki seansla başlar", "Program tablosundan açılan gün her zaman bugünün tarihiyle açılır"] },
  { v: 59, date: "2026-11-22", added: ["İlerleme: grafiğe dokununca o günün değeri grafiğin üstünde yazar", "Aralık seçeneklerine 1 ay eklendi"],
    changed: ["İlerleme'de tek aralık seçimi: Hareket gelişimi, Vücut kompozisyonu ve Vücut ölçüleri de üstteki aralığa uyar", "Grafikler sadeleşti: yuvarlak eksen değerleri, ay ya da hafta etiketleri; adım ve kaloride günlük değerler nokta, 7 günlük ortalama çizgi", "Vücut ölçüleri: seçilen her ölçü kendi küçük grafiğinde (kilo ile bel aynı eksende değil)"],
    removed: ["Son 4 haftada set sayısı tablosu", "Vücut ölçülerinde Değer/Değişim seçimi ve kartların kendi aralık seçicileri"] },
  { v: 58, date: "2026-11-22", changed: ["Günlük ve Antrenman: başka bir güne gidince çıkan \"Bugüne dön\" butonu artık okunuyor"],
    removed: ["Antrenman'ın üstündeki son 4 haftanın renkli tablosu (altındaki son 7 gün satırı kaldı)", "Günlük: kalori makrolarla uyuşmayınca çıkan uyarı ve kaydederken sorulan onay"] },
  { v: 56, date: "2026-10-08", added: ["Renk temaları geri geldi (Ayarlar → Görünüm): Okyanus, Gül kurusu, Orman, Grafit"],
    changed: ["Başlıkta ince renkli bant; ana butonlar, açık set, seçili sekme ve dinlenme sayacı temanın renginde"] },
  { v: 55, date: "2026-10-08", changed: ["Yağ oranı (Navy): o gün boyun girmediysen son boyun ölçün kullanılır (kadınlarda kalça da); eski bel kayıtları da hesaplanır"] },
  { v: 54, date: "2026-10-08", added: ["Hareket gelişimi, Vücut ölçüleri ve Vücut kompozisyonu: her kartın kendi aralığı (3 ay, 6 ay, 1 yıl, tümü ya da iki tarih arası)", "Vücut kompozisyonu: son kilo gününde yağ oranı yoksa bunu söyler ve yağ oranının hangi günden olduğunu yazar"] },
  { v: 53, date: "2026-10-08", added: ["Set ekranı tablo oldu: bütün setler satır satır, yanında geçen seferin aynı seti", "Sıradaki set açık gelir; kg (makinede 5, dumbbell'de 2,5), tekrar ve RIR için doğrudan −/+", "Antrenman: son 4 haftanın takvimi, program tablosu (son tarih, hacim eğilimi) ve Sıradaki'yi başlat"],
    changed: ["Yeni sade görünüm: beyaz sayfa, renkli bant yok, bölümler çizgiyle ayrılır, alt menü yazılı", "Günlerin renkleri plakalardan (mavi, kırmızı, sarı, yeşil)", "Bir seti düzeltmek ya da silmek için satırına dokun"],
    removed: ["Renk temaları (Okyanus, Gül kurusu, Orman, Grafit): yeni görünümde renkli bant yok"] },
  { v: 52, date: "2026-10-08", added: ["Antrenman'ın üstünde son 7 günün özeti ve sıradaki gün (tek dokunuşla başla)", "Günlük'ün üstünde kalori halkası ve makro çubukları; yazarken güncellenir", "İlerleme'nin üstünde son 3 ayın kilo eğrisi ve yağ oranı", "Ayarlar → Görünüm: Otomatik, Açık ya da Koyu"],
    changed: ["Yeni görünüm: büyük başlıklar, ince kenarlı kartlar, havada duran cam alt menü; gün kartlarında renkli numara", "Koyu mod yenilendi"],
    removed: ["Günlük ve Ölçüler'de tarih seçicinin altında yanlışlıkla görünen ikinci tarih kutusu"] },
  { v: 51, date: "2026-10-08", changed: ["Öneri: cable hareketlerinde ağırlık artışı 2.5 kg yerine 5 kg"] },
  { v: 50, date: "2026-10-05", changed: ["Öneri artık tekrar ve RIR kutularını değiştirmiyor; kutular geçen antrenmanın aynı setini gösterir. Öneri sadece ağırlık artırılacaksa kg'yi günceller, yazısı kutuların üstünde kalır."] },
  { v: 49, date: "2026-10-05", changed: ["Set kutuları geçen antrenmanın aynı setiyle dolu gelir (2. set için geçen seferin 2. seti)"],
    removed: ["Set kutularının ve bugünkü setlerin altındaki \"geçen\" satırı (sayfanın altında zaten görünüyor)"] },
  { v: 48, date: "2026-10-03", added: ["Kardiyo: koşu, yürüyüş, bisiklet ve yüzme (Antrenman sekmesinin altında); tempo/hız, rekorlar, tahmini kalori", "Son 7 gün kartında kardiyo dakikaları ve 150 dakika hedefi", "3 kardiyo rozeti"] },
  { v: 47, date: "2026-10-03", added: ["Set girişinde tekrar (±1) ve RIR (±0,5) için − / + butonları", "Her alanın altında geçen antrenmanın aynı setindeki değer ve farkı"] },
  { v: 46, date: "2026-10-02", removed: ["Günlük: lif alanı"] },
  { v: 45, date: "2026-10-02", added: ["Günlük: kalori makrolarla (protein ve karb. 4, yağ 9 kcal/g) 20 kcal'den fazla uyuşmazsa uyarı"] },
  { v: 44, date: "2026-10-01", added: ["Vücut kompozisyonu kartına kendi zaman aralığı: 3 ay, 6 ay, 1 yıl, tümü ya da bir dönem", "Ayarlar'da sürüm notları"],
    changed: ["Özet'teki \"Kas grubu başına set\" listesi açılır kapanır oldu, başta kapalı"], removed: ["İlerleme'deki \"Önce ve şimdi\" kartı"] },
  { v: 43, date: "2026-10-01", added: ["İlerleme fotoğrafları (Ölçüler sekmesi)", "Programda hareketi muadiliyle değiştirme (⇄)"] },
  { v: 42, date: "2026-10-01", added: ["Son 7 gün karnesi ve haftalık seri", "Hedefler", "Dönemler (cut / bulk / koruma)", "Hareket gelişimi grafiği"] },
  { v: 41, date: "2026-10-01", removed: ["Bildirim denemesi"] },
  { v: 40, date: "2026-10-01", added: ["Sürüm numarası Ayarlar'da ve güncelleme mesajında"] },
];

// ---------- IndexedDB ----------
const TABLES = ["exercises", "workouts", "sets", "nutrition", "metrics", "measurements", "days", "day_exercises", "exercise_notes", "profile", "programs", "phases", "goals", "cardio"];
let db;

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("fitness", 6);
    req.onupgradeneeded = () => {
      const d = req.result;
      for (const t of TABLES) if (!d.objectStoreNames.contains(t)) d.createObjectStore(t, { keyPath: "id" });
      if (!d.objectStoreNames.contains("meta")) d.createObjectStore("meta");
      if (!d.objectStoreNames.contains("photos")) d.createObjectStore("photos", { keyPath: "id" }); // progress photos, kept out of exports
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// the browser may drop the connection while the app sits in the background: reopen once and repeat the same write
async function tx(store, mode, fn) {
  try {
    return await runTx(store, mode, fn);
  } catch (e) {
    if (!/InvalidStateError|UnknownError/.test(e?.name) && !/connection/i.test(e?.message || "")) throw e;
    db = await openDb();
    return runTx(store, mode, fn);
  }
}
function runTx(store, mode, fn) {
  return new Promise((resolve, reject) => {
    const t = db.transaction(store, mode);
    const s = t.objectStore(store);
    const out = fn(s);
    t.oncomplete = () => resolve(out && "result" in out ? out.result : undefined);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error || new Error("Kayıt iptal edildi"));
  });
}
const getAll = (store) => tx(store, "readonly", (s) => s.getAll());
const getOne = (store, id) => tx(store, "readonly", (s) => s.get(id));
const putRaw = (store, row) => tx(store, "readwrite", (s) => s.put(row));
const getMeta = (k) => tx("meta", "readonly", (s) => s.get(k));
const setMeta = (k, v) => tx("meta", "readwrite", (s) => s.put(v, k));

// in-memory cache of live (non-deleted) rows; a write reloads only the table it touched
const cache = {};
const stamps = {}; // table → updated_at of every row (deleted ones too), for the "aktarılmadı" counter
let memo = {}; // lookups and heavy results derived from the cache, dropped on every reload
const memoized = (key, fn) => (key in memo ? memo[key] : (memo[key] = fn()));
async function loadCache(tables = TABLES) {
  for (const t of tables) {
    const rows = await getAll(t);
    cache[t] = rows.filter((r) => !r.deleted);
    stamps[t] = rows.map((r) => r.updated_at);
    if (t === "day_exercises") cache.dayItemsAll = rows;
  }
  memo = {};
}

const putMany = (store, rows) => tx(store, "readwrite", (s) => { for (const r of rows) s.put(r); });

async function save(table, row) {
  const full = { deleted: 0, ...row, updated_at: Date.now() };
  await putRaw(table, full);
  await loadCache([table]);
  updateBadge();
  return full;
}
async function saveMany(table, rows) {
  if (!rows.length) return;
  const now = Date.now();
  await putMany(table, rows.map((r) => ({ deleted: 0, ...r, updated_at: now })));
  await loadCache([table]);
  updateBadge();
}
async function remove(table, id) {
  const row = await getOne(table, id);
  if (row) await save(table, { ...row, deleted: 1 });
}

// ---------- first-run seed (ids match the Mac archive) ----------
const SEED_METRICS = [
  ["weight", "Kilo", "kg"], ["body_fat", "Yağ oranı", "%"],
  ["neck", "Boyun", "cm"], ["shoulder", "Omuz", "cm"], ["chest", "Göğüs", "cm"],
  ["arm_r", "Sağ kol", "cm"], ["arm_l", "Sol kol", "cm"],
  ["forearm_r", "Sağ ön kol", "cm"], ["forearm_l", "Sol ön kol", "cm"],
  ["waist", "Bel", "cm"], ["hips", "Kalça", "cm"],
  ["thigh_r", "Sağ bacak", "cm"], ["thigh_l", "Sol bacak", "cm"],
  ["calf_r", "Sağ baldır", "cm"], ["calf_l", "Sol baldır", "cm"],
];
const SEED_EXERCISES = [
  ["bench", "Bench Press", "Göğüs"], ["incline_db", "Incline Dumbbell Press", "Göğüs"],
  ["squat", "Squat", "Bacak"], ["deadlift", "Deadlift", "Sırt"],
  ["rdl", "Romanian Deadlift", "Bacak"], ["leg_press", "Leg Press", "Bacak"],
  ["ohp", "Overhead Press", "Omuz"], ["lateral", "Lateral Raise", "Omuz"],
  ["pullup", "Pull-up", "Sırt"], ["row", "Barbell Row", "Sırt"],
  ["lat_pd", "Lat Pulldown", "Sırt"], ["curl", "Biceps Curl", "Kol"],
  ["triceps_pd", "Triceps Pushdown", "Kol"], ["leg_curl", "Leg Curl", "Bacak"],
  ["calf_raise", "Calf Raise", "Bacak"],
];
async function seed() {
  if (await getMeta("seeded")) return;
  // updated_at = 1 so any later user edit wins; not counted as "unexported"
  await putMany("metrics", SEED_METRICS.map(([k, name, unit], i) => ({ id: "metric-" + k, name, unit, sort_order: i, updated_at: 1, deleted: 0 })));
  await putMany("exercises", SEED_EXERCISES.map(([k, name, muscle_group]) => ({ id: "ex-" + k, name, muscle_group, updated_at: 1, deleted: 0 })));
  await setMeta("seeded", 1);
}

// every day belongs to a program; days from before programs existed (or from old files) go to "Programım"
async function ensurePrograms() {
  const progIds = new Set(cache.programs.map((p) => p.id));
  const orphans = cache.days.filter((d) => !progIds.has(d.program_id));
  if (!orphans.length) return;
  if (!progIds.has("prog-main")) {
    const old = await getOne("programs", "prog-main");
    await save("programs", { ...(old || {}), id: "prog-main", name: old?.name || "Programım", created_at: old?.created_at || 1, deleted: 0 });
  }
  for (const d of orphans) await save("days", { ...d, program_id: "prog-main" });
}

// library: adds the built-in exercises once per LIBRARY_VERSION, skipping ids and names that already exist
async function seedLibrary() {
  if (((await getMeta("libraryVersion")) || 0) >= LIBRARY_VERSION) return;
  const existing = await getAll("exercises");
  const ids = new Set(existing.map((e) => e.id));
  const names = new Set(existing.filter((e) => !e.deleted).map((e) => fold(e.name)));
  const slug = (n) => fold(n).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const add = [];
  const entries = [...Object.entries(LIBRARY).flatMap(([group, list]) => list.map((name) => [name, group])), ...LIBRARY_EXTRA];
  {
    for (const [name, group] of entries) {
      const id = "ex-l-" + slug(name);
      if (ids.has(id) || names.has(fold(name))) continue;
      names.add(fold(name));
      add.push({ id, name, muscle_group: group, updated_at: 1, deleted: 0 });
    }
  }
  // starter exercises the user never edited (updated_at 1) move to the finer groups; 2 so the Mac copy updates too
  const regroup = existing.filter((e) => e.updated_at === 1 && SEED_GROUPS[e.id] && e.muscle_group !== SEED_GROUPS[e.id])
    .map((e) => ({ ...e, muscle_group: SEED_GROUPS[e.id], updated_at: 2 }));
  await putMany("exercises", [...add, ...regroup]);
  await setMeta("libraryVersion", LIBRARY_VERSION);
}

// ---------- export to Mac / restore ----------
const EXPORT_FORMAT = "fitness-export";

async function unexportedCount() {
  const since = (await getMeta("lastExport")) || 0;
  let n = 0;
  for (const t of TABLES) for (const u of stamps[t] || []) if (u > since && u > 2) n++;
  return n;
}

async function exportFile() {
  const now = Date.now();
  const tables = {};
  for (const t of TABLES) tables[t] = await getAll(t);
  const payload = { format: EXPORT_FORMAT, version: 1, exported_at: now, source: "iphone", tables };
  const d = new Date();
  const stamp = today() + "-" + String(d.getHours()).padStart(2, "0") + String(d.getMinutes()).padStart(2, "0");
  const file = new File([JSON.stringify(payload)], `fitness-export-${stamp}.json`, { type: "application/json" });
  const download = () => {
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
      } catch (e) {
        if (e.name === "AbortError") return; // user closed the share sheet
        download();
      }
    } else {
      download();
    }
    await setMeta("lastExport", now);
    toast("Dışa aktarıldı");
  } catch (e) {
    toast("Aktarılamadı: " + e.message);
  } finally {
    updateBadge();
  }
}

async function restoreFile(file) {
  let data;
  try { data = JSON.parse(await file.text()); } catch { return toast("Dosya okunamadı"); }
  if (data?.format !== EXPORT_FORMAT || !data.tables) return toast("Bu bir fitness yedeği değil");
  if (!confirm("Yedekteki kayıtlar telefondakilerle birleştirilecek. Devam?")) return;
  let n = 0;
  for (const t of TABLES) {
    const local = new Map((await getAll(t)).map((r) => [r.id, r.updated_at]));
    const incoming = (data.tables[t] || []).filter((r) => r && typeof r.id === "string" && (!local.has(r.id) || r.updated_at > local.get(r.id)));
    await putMany(t, incoming);
    n += incoming.length;
  }
  // on a fresh phone, what came from the Mac is already archived there
  if (data.source === "mac" && !(await getMeta("lastExport"))) await setMeta("lastExport", data.exported_at);
  await setMeta("seeded", 1);
  await loadCache();
  await ensurePrograms();
  await refreshNavy();
  renderAll();
  updateBadge();
  toast(`${n} kayıt geri yüklendi`);
}

function setBadge(text, cls) {
  const b = $("#sync-badge");
  b.textContent = text;
  b.className = "sync-badge " + cls;
}
async function updateBadge() {
  const n = await unexportedCount();
  const last = await getMeta("lastExport");
  const days = last ? Math.floor((Date.now() - last) / 86400000) : null;
  if (n) setBadge(`${n} aktarılmadı`, days === null || days >= 7 ? "error" : "pending");
  else setBadge("✓ arşivde", "ok");
  const st = $("#s-status");
  if (st) {
    st.textContent = `Mac'e aktarılmamış kayıt: ${n}. Son aktarma: ${last ? new Date(last).toLocaleString("tr-TR") : "hiç"}.` +
      (n && days !== null && days >= 7 ? " Bir haftadan uzun süredir aktarılmadı." : "");
  }
}

// ---------- helpers ----------
const $ = (sel) => document.querySelector(sel);
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2));
const today = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
const num = (v) => (v === "" || v == null || isNaN(Number(v)) ? null : Number(v));
const fmt = (v, dec = 1) => (v == null ? "–" : Number.isInteger(v) ? String(v) : v.toFixed(dec).replace(/\.?0+$/, "").replace(".", ",")); // Turkish decimals, for display only
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const e1rm = (kg, reps, rir) => (kg && reps ? kg * (1 + (reps + (rir || 0)) / 30) : null);
const byName = (a, b) => a.name.localeCompare(b.name, "tr");

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 2200);
}

const workoutById = () => memoized("workouts", () => Object.fromEntries(cache.workouts.map((w) => [w.id, w])));
const exerciseById = () => memoized("exercises", () => Object.fromEntries(cache.exercises.map((e) => [e.id, e])));
const setById = () => memoized("sets", () => Object.fromEntries(cache.sets.map((s) => [s.id, s])));
// exercise id → date → its sets in order
const setIndex = () => memoized("setIndex", () => {
  const wmap = workoutById(), out = {};
  for (const s of cache.sets) { const d = wmap[s.workout_id]?.date; if (d) ((out[s.exercise_id] ||= {})[d] ||= []).push(s); }
  for (const byDate of Object.values(out)) for (const list of Object.values(byDate)) list.sort((a, b) => a.set_no - b.set_no);
  return out;
});
// date → every set logged that day
const setsByDate = () => memoized("setsByDate", () => {
  const wmap = workoutById(), out = {};
  for (const s of cache.sets) { const d = wmap[s.workout_id]?.date; if (d) (out[d] ||= []).push(s); }
  return out;
});
const setsOn = (date) => setsByDate()[date] || [];

// ---------- navigation ----------
const TITLES = { workout: "Antrenman", nutrition: "Günlük", measure: "Ölçüler", progress: "İlerleme", settings: "Ayarlar" };
function showView(name) {
  if (name === "workout" && $("#view-workout").classList.contains("active") && W.screen !== "days") go("days"); // tapping the active tab pops to the day list
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === "view-" + name));
  document.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("active", b.dataset.view === name));
  $("#view-title").textContent = TITLES[name];
  updateHeader();
  if (name === "progress") renderProgress();
  if (name === "nutrition" && $("#n-calc-box").open) renderCalc(); // latest weight / body fat may have changed in Ölçüler
  if (name === "settings") { renderSettings(); updateBadge(); }
}

// ---------- workout: days → day → exercise ----------
// W.screen: "days" | "day" | "exercise"
let openedOn = today();
const W = { screen: "days", dayId: null, exId: null, date: today(), editMode: false, editingSetId: null };
const workoutId = (d) => "w-" + d;
const TR_MONTHS = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
const TR_DAYS = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
const weekday = (ds) => TR_DAYS[new Date(ds + "T12:00:00").getDay()];
function fmtDate(ds) {
  const [y, m, d] = ds.split("-").map(Number);
  return `${d} ${TR_MONTHS[m - 1]}` + (String(y) !== today().slice(0, 4) ? ` ${y}` : "");
}
function fmtRest(sec) {
  if (!sec) return "–";
  if (sec < 60) return `${sec} sn`;
  return sec % 60 ? `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}` : `${sec / 60} dk`;
}
const repRange = (it) => (it.rep_min == null ? "" : it.rep_max && it.rep_max !== it.rep_min ? `${it.rep_min}-${it.rep_max}` : `${it.rep_min}`);
function specText(it, sep = " · ") {
  const parts = [];
  if (it.target_sets) parts.push(`${it.target_sets}×${repRange(it)}`);
  if (it.target_rir != null) parts.push(`RIR ${fmt(it.target_rir)}`);
  if (it.rest_sec) parts.push(`${fmtRest(it.rest_sec)} dinlenme`);
  return parts.join(sep) || "hedef yok";
}
// target form: separate fields so there is nothing to type in a special format
const REST_OPTIONS = [0, 30, 45, 60, 75, 90, 105, 120, 150, 180, 210, 240, 300];
const SPEC_DEFAULT = { target_sets: 3, rep_min: 8, rep_max: 12, target_rir: 1, rest_sec: 120 };
function specForm(it = SPEC_DEFAULT) {
  const v = (x) => (x == null ? "" : x);
  const rests = REST_OPTIONS.includes(it.rest_sec || 0) ? REST_OPTIONS : [...REST_OPTIONS, it.rest_sec].sort((a, b) => a - b);
  return `<div class="spec-form">
    <label>Set<input type="number" inputmode="numeric" min="1" data-f="target_sets" value="${v(it.target_sets)}"></label>
    <label>Tekrar<span class="rep-range"><input type="number" inputmode="numeric" min="1" data-f="rep_min" value="${v(it.rep_min)}" aria-label="En az tekrar"><span>–</span><input type="number" inputmode="numeric" min="1" data-f="rep_max" value="${v(it.rep_max !== it.rep_min ? it.rep_max : "")}" placeholder="max" aria-label="En çok tekrar"></span></label>
    <label>RIR<input type="number" inputmode="decimal" step="0.5" min="0" data-f="target_rir" value="${v(it.target_rir)}"></label>
    <label>Dinlenme<select data-f="rest_sec">${rests.map((r) => `<option value="${r}" ${r === (it.rest_sec || 0) ? "selected" : ""}>${r ? fmtRest(r) : "yok"}</option>`).join("")}</select></label>
  </div>`;
}
function readSpec(box) {
  const f = (k) => num(box.querySelector(`[data-f="${k}"]`).value);
  const spec = { target_sets: f("target_sets"), rep_min: f("rep_min"), rep_max: f("rep_max"), target_rir: f("target_rir"), rest_sec: f("rest_sec") || null };
  if (spec.rep_min == null && spec.rep_max != null) spec.rep_min = spec.rep_max;
  if (spec.rep_max == null) spec.rep_max = spec.rep_min;
  if (spec.rep_min != null && spec.rep_max < spec.rep_min) [spec.rep_min, spec.rep_max] = [spec.rep_max, spec.rep_min];
  return spec;
}
const exNoteId = (date, exId) => `en-${date}-${exId}`;
const exNote = (date, exId) => cache.exercise_notes.find((n) => n.id === exNoteId(date, exId))?.notes || "";
// notes are stored as lines of text and shown as a numbered list
const noteLines = (text) => String(text || "").split("\n").map((l) => l.trim()).filter(Boolean);
const noteHtml = (text, sep = "<br>") => noteLines(text).map(esc).join(sep);
function noteBlock(kind, text) {
  const lines = noteLines(text);
  const ph = { day: "Not ekle: uyku, enerji, ağrı…", ex: "Not ekle: ağrı, makine, tutuş…", nut: "Not ekle: öğün, su, takviye…" }[kind];
  return `<div class="notes">
    <div class="note-add"><input type="text" class="note-input" data-kind="${kind}" placeholder="${ph}" autocomplete="off" enterkeyhint="done">
      <button type="button" class="note-add-btn" data-act="note-add" data-kind="${kind}">Ekle</button></div>
    ${lines.length ? `<ol class="note-list">${lines.map((l, i) => `<li><button type="button" class="note-text" data-act="note-edit" data-kind="${kind}" data-i="${i}">${esc(l)}</button><button type="button" class="icon-btn" data-act="note-del" data-kind="${kind}" data-i="${i}" aria-label="Notu sil">✕</button></li>`).join("")}</ol>` : ""}
  </div>`;
}
const noteText = (kind) => (kind === "day" ? cache.workouts.find((w) => w.id === workoutId(W.date))?.notes : exNote(W.date, W.exId)) || "";
async function saveNoteLines(kind, lines) {
  const text = lines.join("\n");
  if (kind === "day") {
    const id = workoutId(W.date);
    const old = await getOne("workouts", id);
    if ((old && !old.deleted ? old.notes || "" : "") === text) return;
    await save("workouts", { ...(old || {}), id, date: W.date, day_id: old?.day_id || W.dayId || null, notes: text, deleted: 0 });
  } else {
    const id = exNoteId(W.date, W.exId);
    if (!text) await remove("exercise_notes", id);
    else await save("exercise_notes", { id, date: W.date, exercise_id: W.exId, notes: text });
  }
  renderWorkout();
}
async function noteAction(act, kind, i, input) {
  const lines = noteLines(noteText(kind));
  if (act === "note-add") {
    const v = input?.value.trim();
    if (!v) return input?.focus();
    input.value = "";
    return saveNoteLines(kind, [...lines, v]);
  }
  if (act === "note-edit") {
    const v = prompt("Notu düzenle (silmek için boş bırak):", lines[i]);
    if (v === null) return;
    if (v.trim()) lines[i] = v.trim(); else lines.splice(i, 1);
    return saveNoteLines(kind, lines);
  }
  if (act === "note-del" && confirm(`"${lines[i]}" silinsin mi?`)) {
    lines.splice(i, 1);
    return saveNoteLines(kind, lines);
  }
}

const setText = (s) => `${fmt(s.weight_kg)} kg × ${fmt(s.reps)}${s.rir != null ? ` · RIR ${fmt(s.rir)}` : ""}`;
const setShort = (s) => `${fmt(s.weight_kg)}×${fmt(s.reps)}${s.rir != null ? " @" + fmt(s.rir) : ""}`;

const sortedDays = () => [...cache.days].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
const dayItems = (dayId) => cache.day_exercises.filter((i) => i.day_id === dayId).sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
const dayItem = (dayId, exId) => cache.day_exercises.find((i) => i.day_id === dayId && i.exercise_id === exId);

const setsFor = (exId, date) => setIndex()[exId]?.[date] || [];
// past sessions of an exercise before `beforeDate`, newest first
function sessions(exId, beforeDate, limit = 99) {
  const wmap = workoutById();
  return Object.keys(setIndex()[exId] || {}).filter((d) => d < beforeDate).sort().reverse().slice(0, limit)
    .map((date) => ({ date, dayId: wmap[workoutId(date)]?.day_id, sets: setsFor(exId, date) }));
}
const lastSession = (exId, beforeDate) => sessions(exId, beforeDate, 1)[0] || null;

function saveRoute() {
  localStorageSet("route", JSON.stringify({ screen: W.screen, dayId: W.dayId, exId: W.exId }));
}
function go(screen, patch = {}) {
  Object.assign(W, { screen, editingSetId: null, specEditId: null }, patch);
  if (screen !== "day") { W.editMode = false; W.addQuery = ""; W.addExId = null; W.addGroup = null; W.swapId = null; }
  saveRoute();
  renderWorkout();
  window.scrollTo(0, 0);
}
function goBack() {
  if (W.screen === "exercise" && W.dayId) go("day");
  else go("days");
}

function updateHeader() {
  const active = $("#view-workout").classList.contains("active");
  const back = $("#back-btn");
  if (!active) { back.classList.add("hidden"); return; }
  const day = cache.days.find((d) => d.id === W.dayId);
  const ex = cache.exercises.find((e) => e.id === W.exId);
  back.classList.toggle("hidden", W.screen === "days");
  $("#view-title").textContent = W.screen === "exercise" ? ex?.name || "" : W.screen === "day" ? day?.name || "" : W.screen === "cardio" ? CARDIO[C.kind]?.name || "" : "Antrenman";
}

// ---------- date navigator (Antrenman, Günlük, Ölçüler) ----------
// ‹ [Bugün] › — the label reads "Bugün"/"Dün"/"Pzt, 21 Eyl"; tapping it swaps in the native picker
const DATE_NAVS = {
  w: { get: () => W.date, set: (d) => setWorkoutDate(d), refresh: () => renderWorkout() },
  n: { get: () => $("#n-date").value, set: (d) => { $("#n-date").value = d; renderNutrition(); }, refresh: () => { $("#n-date-nav").innerHTML = dateNav("n"); } },
  m: { get: () => $("#m-date").value, set: (d) => { $("#m-date").value = d; renderMeasure(); }, refresh: () => { $("#m-date-nav").innerHTML = dateNav("m"); } },
};
let datePicking = null;
const dayLabel = (d) => (d === today() ? "Bugün" : d === shiftDate(today(), -1) ? "Dün" : `${weekday(d)}, ${fmtDate(d)}`);
const dayWord = (d) => (d === today() ? "bugün" : d === shiftDate(today(), -1) ? "dün" : fmtDate(d)); // inside titles
function dateNav(key) {
  const v = DATE_NAVS[key].get(), other = v !== today();
  return `<div class="date-nav ${other ? "other" : ""}" data-dn="${key}">
    <button type="button" class="step" data-dn-act="prev" aria-label="Önceki gün">‹</button>
    ${datePicking === key
      ? `<input type="date" class="date-input" data-dn-act="pick" value="${v}" max="${today()}" aria-label="Tarih seç">`
      : `<button type="button" class="date-label" data-dn-act="open" aria-label="Tarihi değiştir">${dayLabel(v)}</button>`}
    <button type="button" class="step" data-dn-act="next" aria-label="Sonraki gün" ${other ? "" : "disabled"}>›</button>
    ${other ? `<button type="button" class="step today-btn" data-dn-act="today" aria-label="Bugüne dön">Bugüne dön</button>` : ""}
  </div>`;
}
function onDateNavClick(ev) {
  const el = ev.target.closest("[data-dn-act]");
  const host = el?.closest("[data-dn]");
  if (!el || !host || el.dataset.dnAct === "pick") return;
  const nav = DATE_NAVS[host.dataset.dn], v = nav.get();
  const act = el.dataset.dnAct;
  if (act === "prev") return nav.set(shiftDate(v, -1));
  if (act === "next") return nav.set(shiftDate(v, 1));
  if (act === "today") return nav.set(today());
  if (act === "open") {
    datePicking = host.dataset.dn;
    nav.refresh();
    const input = document.querySelector(`[data-dn="${datePicking}"] .date-input`);
    input?.focus();
    try { input?.showPicker?.(); } catch { /* not supported: the visible field is enough */ }
  }
}
function onDateNavChange(ev) {
  if (ev.target.dataset.dnAct !== "pick") return;
  const key = ev.target.closest("[data-dn]").dataset.dn;
  const v = ev.target.value;
  datePicking = null;
  if (v) DATE_NAVS[key].set(v > today() ? today() : v); // iOS "Sıfırla" clears the value: keep the current date
  else DATE_NAVS[key].refresh();
}
function onDateNavBlur(ev) {
  if (ev.target.dataset?.dnAct !== "pick") return;
  setTimeout(() => { // closed without choosing
    if (datePicking && document.activeElement !== ev.target) { const k = datePicking; datePicking = null; DATE_NAVS[k].refresh(); }
  }, 300);
}
function shiftDate(ds, delta) {
  const [y, m, d] = ds.split("-").map(Number);
  const t = new Date(y, m - 1, d + delta);
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
}
function setWorkoutDate(ds) {
  if (!ds || ds > today()) ds = today();
  if (ds === W.date) return;
  W.date = ds;
  W.editingSetId = null;
  renderWorkout();
}

function renderWorkout() {
  // guard against routes to deleted items (e.g. after a restore)
  if (W.screen === "day" && !cache.days.some((d) => d.id === W.dayId)) W.screen = "days";
  if (W.screen === "exercise" && W.dayId && !cache.days.some((d) => d.id === W.dayId)) W.dayId = null;
  if (W.screen === "exercise" && !cache.exercises.some((e) => e.id === W.exId)) W.screen = "day";
  if (W.screen === "cardio" && (typeof renderCardio !== "function" || !C.kind)) W.screen = "days";
  const root = $("#w-root");
  const draft = readDraft();
  root.innerHTML = W.screen === "days" ? renderDays() : W.screen === "day" ? renderDay() : W.screen === "cardio" ? renderCardio() : renderExercise();
  root.className = W.screen !== "days" && W.dayId ? dayTint(W.dayId) : "";
  updateHeader();
  if (W.screen === "exercise") prefillForm();
  if (W.screen === "day" && W.editMode) renderAddResults();
  if (W.screen === "cardio") afterCardioRender();
  applyDraft(draft);
}
// what is typed but not saved yet (set values, a half-written note) must survive a re-render of the same screen
const SET_INPUTS = ["#w-kg", "#w-reps", "#w-rir"];
const setFormValues = () => SET_INPUTS.map((sel) => $(sel)?.value ?? "").join("|");
const noteKey = () => [W.screen, W.dayId, W.screen === "exercise" ? W.exId : "", W.date].join("|");
const setFormKey = () => [W.exId, W.date, W.editingSetId || "", setsFor(W.exId, W.date).length].join("|");
let shown = {}; // keys and prefilled values of the screen on display
function readDraft() {
  const typed = $("#w-kg") && setFormValues();
  return { ...shown, set: typed != null && typed !== shown.prefill ? typed : null, note: $("#w-root .note-input")?.value || "" };
}
function applyDraft(d) {
  shown = { noteKey: noteKey(), setKey: $("#w-kg") ? setFormKey() : null, prefill: $("#w-kg") ? setFormValues() : null };
  if (d.set != null && shown.setKey && d.setKey === shown.setKey) d.set.split("|").forEach((v, i) => { $(SET_INPUTS[i]).value = v; });
  const note = $("#w-root .note-input");
  if (note && d.note && d.noteKey === shown.noteKey) note.value = d.note;
}

// every workout day keeps its own color, in list order
const dayTint = (dayId) => { const i = sortedDays().findIndex((d) => d.id === dayId); return i < 0 ? "" : `tint-c${i % 8}`; };

// programs, most recently used first: the one trained last (or created last) is the current one
function sortedPrograms(lastDone) {
  const used = (p) => Math.max(p.created_at || 0, ...sortedDays().filter((d) => d.program_id === p.id).map((d) => (lastDone[d.id] ? Date.parse(lastDone[d.id]) : 0)));
  return [...cache.programs].sort((a, b) => used(b) - used(a));
}

function renderDays() {
  const wmap = workoutById();
  const lastDone = {};
  for (const w of cache.workouts) if (w.day_id && (!lastDone[w.day_id] || w.date > lastDone[w.day_id])) {
    if (cache.sets.some((s) => s.workout_id === w.id)) lastDone[w.day_id] = w.date;
  }
  const todayDay = wmap[workoutId(today())]?.day_id;
  const card = (d) => {
    const n = dayItems(d.id).length;
    const last = lastDone[d.id];
    return `<button type="button" class="day-card ${dayTint(d.id)} ${d.id === todayDay ? "today" : ""}" data-act="open-day" data-id="${esc(d.id)}">
      <span class="day-ic" aria-hidden="true">${esc(dayInitial(d.name))}</span>
      <span class="day-txt"><span class="day-name">${esc(d.name)}</span>
      <span class="meta">${n} hareket${last ? ` · son: ${fmtDate(last)}` : ""}${d.id === todayDay ? " · bugün" : ""}</span></span>
      <span class="chev">›</span></button>`;
  };
  const progs = sortedPrograms(lastDone);
  if (!progs.length) return `<p class="hint empty-state">Henüz program yok. PPL, Full Body, Upper/Lower gibi bir program ekle, sonra içine günlerini koy.</p>` +
    `<button type="button" class="wide ghost" data-act="new-program">+ Yeni program</button>`;
  const section = (p, i) => {
    const days = sortedDays().filter((d) => d.program_id === p.id);
    const last = days.map((d) => lastDone[d.id]).filter(Boolean).sort().pop();
    const editing = W.progEdit === p.id;
    // while editing, each day gets its own delete; the program itself can go only once it is empty
    const row = (d) => editing ? `<div class="day-edit-row">${card(d)}<button type="button" class="icon-btn danger" data-act="delete-day-row" data-id="${esc(d.id)}" aria-label="${esc(d.name)} gününü sil">✕</button></div>` : card(d);
    const body = (days.length ? `<div class="day-list">${days.map(row).join("")}</div>` : `<p class="hint empty-state">Bu programda gün yok.</p>`) +
      (editing ? `<div class="row prog-actions">
          <button type="button" class="ghost grow" data-act="rename-program" data-id="${esc(p.id)}">Adını değiştir</button>
          ${days.length ? "" : `<button type="button" class="ghost grow danger-text" data-act="delete-program" data-id="${esc(p.id)}">Programı sil</button>`}</div>
          ${days.length ? `<p class="hint prog-hint">Programı silmek için önce günlerini sil ya da başka programa taşı.</p>` : ""}` : "") +
      `<button type="button" class="wide ghost" data-act="new-day" data-id="${esc(p.id)}">+ Gün ekle</button>`;
    const meta = `${days.length} gün${last ? ` · son: ${fmtDate(last)}` : ""}`;
    const head = `<span class="prog-name">${esc(p.name)}</span><span class="prog-meta">${meta}</span>`;
    const edit = `<button type="button" class="prog-edit" data-act="prog-edit" data-id="${esc(p.id)}" aria-label="Programı düzenle">${editing ? "Bitti" : "Düzenle"}</button>`;
    // the current program is always open; older ones fold away
    return i === 0
      ? `<section class="prog current"><div class="prog-head"><div>${head}</div>${edit}</div>${body}</section>`
      : `<details class="prog" ${editing || W.progOpen?.has(p.id) ? "open" : ""} data-prog="${esc(p.id)}"><summary class="prog-head"><div>${head}</div>${edit}</summary>${body}</details>`;
  };
  return heatCard() +
    progs.map((p, i) => (i === 1 ? `<div class="prog-older">Önceki programlar</div>` : "") + (i === 0 && W.progEdit !== p.id ? progTable(p, lastDone, todayDay) : section(p, i))).join("") +
    pastCard() +
    `<button type="button" class="wide ghost" data-act="new-program">+ Yeni program</button>` + (typeof cardioTiles === "function" ? cardioTiles() : "");
}

// the last workouts, each opens its day on that date so sets can be fixed; older dates through the picker
function pastCard() {
  const wmap = workoutById(), n = {};
  for (const s of cache.sets) { const w = wmap[s.workout_id]; if (w) n[w.date] = (n[w.date] || 0) + 1; }
  const list = cache.workouts.filter((w) => n[w.date] && w.day_id && !w.deleted).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  if (!list.length) return "";
  const dayName = (id) => cache.days.find((d) => d.id === id)?.name || "";
  return `<section class="past-sec"><h2 class="sec-title">Son antrenmanlar</h2>
    ${list.map((w) => `<button type="button" class="past-row ${dayTint(w.day_id)}" data-act="open-past" data-id="${w.date}">
      <span class="pd">${dayLabel(w.date)}</span><span class="pn"><i class="sw"></i>${esc(dayName(w.day_id))}</span><span class="ps">${n[w.date]} set ›</span></button>`).join("")}
    <label class="past-pick">Daha eski bir gün<input type="date" id="w-past-date" max="${today()}"></label></section>`;
}
function openPast(date) {
  const w = cache.workouts.find((x) => x.id === workoutId(date) && !x.deleted);
  if (!w || !w.day_id || !cache.sets.some((s) => s.workout_id === w.id)) return toast(`${fmtDate(date)}: antrenman kaydı yok`);
  go("day", { dayId: w.day_id, date });
}
// "1. Push" → "1", "Upper A" → "U": the small colored tile on each day card
const dayInitial = (name) => { const t = String(name || "").trim(); const m = t.match(/^\d+/); return m ? m[0] : (t[0] || "•").toLocaleUpperCase("tr-TR"); };
// progress ring: frac 0–1; drawn with pathLength so no inline style is needed (CSP)
function ringSvg(frac, stroke = 9) {
  const p = Math.max(0, Math.min(1, frac || 0)) * 100;
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="track" cx="50" cy="50" r="${50 - stroke / 2}" stroke-width="${stroke}"/>` +
    (p > 0 ? `<circle class="fill" cx="50" cy="50" r="${50 - stroke / 2}" stroke-width="${stroke}" pathLength="100" stroke-dasharray="${p.toFixed(1)} 100"/>` : "") + `</svg>`;
}
// one line over the program: workouts and sets in the last 7 days, weekly streak
function heatCard() {
  if (typeof workoutDates !== "function" || typeof streakInfo !== "function") return "";
  const wmap = workoutById(), t = today(), from = shiftDate(t, -6), dates = workoutDates(), st = streakInfo(dates);
  const sets = cache.sets.filter((x) => (wmap[x.workout_id]?.date || "") >= from).length;
  return `<section class="hm-sec" aria-label="Son 7 gün"><p class="hm-line">Son 7 gün <b>${dates.filter((d) => d >= from).length}</b> antrenman, <b>${sets}</b> set. Bu hafta <b>${st.cur}/${st.need}</b>, seri <b>${st.run} hafta</b>.</p></section>`;
}
// which day comes next in a program: today's if started, else the one after the last trained
function nextDayOf(days, lastDone, todayDay) {
  const started = days.find((d) => d.id === todayDay);
  if (started) return { day: started, started: true };
  let li = -1;
  days.forEach((d, i) => { if (lastDone[d.id] && (li < 0 || lastDone[d.id] >= lastDone[days[li].id])) li = i; });
  return { day: days[(li + 1) % days.length], started: false };
}
// tiny line of a day's training volume (kg × reps) over its last five sessions
function volSpark(dayId) {
  const wmap = workoutById(), vol = {};
  for (const st of cache.sets) { const w = wmap[st.workout_id]; if (w?.day_id === dayId) vol[w.date] = (vol[w.date] || 0) + (st.weight_kg || 0) * (st.reps || 0); }
  const v = Object.keys(vol).sort().slice(-5).map((d) => vol[d]);
  if (v.length < 2) return "";
  const lo = Math.min(...v), hi = Math.max(...v), span = Math.max(hi - lo, hi * 0.15) || 1, mid = (lo + hi) / 2; // a 2% change is not a cliff
  const pts = v.map((x, i) => [(3 + (i * 63) / (v.length - 1)).toFixed(1), (10 - ((x - mid) / span) * 13).toFixed(1)]);
  return `<svg class="spark" viewBox="0 0 70 20" aria-hidden="true"><path d="M${pts.map((p) => p.join(",")).join(" L")}"/><circle cx="${pts[pts.length - 1][0]}" cy="${pts[pts.length - 1][1]}" r="2.6"/></svg>`;
}
// the current program as a table: one row per day, the next one to train underneath as a button
function progTable(p, lastDone, todayDay) {
  const days = sortedDays().filter((d) => d.program_id === p.id);
  const head = `<div class="prog-head tb-head"><div><span class="prog-name">${esc(p.name)}</span></div>
    <button type="button" class="prog-edit" data-act="prog-edit" data-id="${esc(p.id)}">Düzenle</button></div>`;
  if (!days.length) return `<section class="prog current">${head}<p class="hint empty-state">Bu programda gün yok.</p>
    <button type="button" class="wide ghost" data-act="new-day" data-id="${esc(p.id)}">+ Gün ekle</button></section>`;
  const rows = days.map((d) => `<button type="button" class="drow ${dayTint(d.id)} ${d.id === todayDay ? "today" : ""}" data-act="open-day" data-id="${esc(d.id)}">
      <span class="dn"><i class="sw"></i>${esc(d.name)}</span><span class="dh">${dayItems(d.id).length}</span>
      <span class="dl">${lastDone[d.id] ? (lastDone[d.id] === today() ? "bugün" : fmtDate(lastDone[d.id])) : "–"}</span><span class="dv">${volSpark(d.id)}</span></button>`).join("");
  const nx = nextDayOf(days, lastDone, todayDay);
  return `<section class="prog current">${head}
    <div class="dtbl"><div class="drow th"><span>Gün</span><span>Hrk</span><span>Son</span><span>Hacim</span></div>${rows}</div>
    <button type="button" class="go-next" data-act="open-day" data-id="${esc(nx.day.id)}"><span>${nx.started ? "Bugün" : "Sıradaki"}: <b>${esc(nx.day.name)}</b></span><span>${nx.started ? "Devam et" : "Başlat"} ›</span></button>
  </section>`;
}

function renderDay() {
  const items = dayItems(W.dayId);
  const exMap = exerciseById();
  const w = cache.workouts.find((x) => x.id === workoutId(W.date));
  let html = W.editMode
    ? `<div class="toolbar"><span class="hint">Sıra, hedef ve hareketleri düzenle</span>
       <button type="button" class="primary small" data-act="edit-toggle">Bitti</button></div>`
    : `<div class="toolbar">${dateNav("w")}</div>`;

  if (!items.length && !W.editMode) html += `<p class="hint empty-state">Bu günde hareket yok. Aşağıdan "Günü düzenle"ye basıp hareket ekle.</p>`;

  html += items.map((it, i) => {
    const ex = exMap[it.exercise_id];
    if (!ex) return "";
    if (W.editMode && W.specEditId === it.id) {
      return `<div class="ex-card spec-editing" data-spec-box="${esc(it.id)}"><b>${esc(ex.name)}</b>${specForm(it)}
        <div class="row"><button type="button" class="primary grow" data-act="spec-save" data-id="${esc(it.id)}">Kaydet</button>
        <button type="button" class="ghost" data-act="spec-cancel">Vazgeç</button></div></div>`;
    }
    if (W.editMode) {
      return `<div class="ex-card editing">
        <div class="ex-top"><b>${esc(ex.name)}</b>
          <button type="button" class="rest-chip" data-act="rest" data-id="${esc(it.id)}">${specText(it)} ✎</button></div>
        <div class="edit-actions">
          <button type="button" class="icon-btn" data-act="up" data-id="${esc(it.id)}" ${i === 0 ? "disabled" : ""} aria-label="Yukarı">↑</button>
          <button type="button" class="icon-btn" data-act="down" data-id="${esc(it.id)}" ${i === items.length - 1 ? "disabled" : ""} aria-label="Aşağı">↓</button>
          <button type="button" class="icon-btn" data-act="swap-item" data-id="${esc(it.id)}" aria-label="Muadiliyle değiştir">⇄</button>
          <button type="button" class="icon-btn danger" data-act="remove-item" data-id="${esc(it.id)}" aria-label="Günden çıkar">✕</button>
        </div></div>`;
    }
    const last = lastSession(it.exercise_id, W.date);
    const doneToday = setsFor(it.exercise_id, W.date).length;
    return `<button type="button" class="ex-card" data-act="open-ex" data-id="${esc(it.exercise_id)}">
      <div class="ex-top"><b>${esc(ex.name)}</b></div>
      <div class="spec">${specText(it)}</div>
      <div class="meta">${last ? `${fmtDate(last.date)}: ${last.sets.map(setShort).join(" · ")}` : "Önceki kayıt yok"}</div>
      ${last && exNote(last.date, it.exercise_id) ? `<div class="meta note-line">${noteHtml(exNote(last.date, it.exercise_id), " · ")}</div>` : ""}
      ${doneToday ? `<div class="done ${it.target_sets && doneToday < it.target_sets ? "partial" : ""}">✓ ${doneToday}${it.target_sets ? "/" + it.target_sets : ""} set</div>` : ""}
    </button>`;
  }).join("");

  if (!W.editMode && w?.day_id === W.dayId) {
    // the date belongs to this day but holds sets of exercises outside its plan: show them here, otherwise they are nowhere
    const planned = new Set(items.map((i) => i.exercise_id));
    const extra = [...new Set(setsOn(W.date).map((s) => s.exercise_id))].filter((id) => !planned.has(id) && exMap[id]);
    if (extra.length) html += `<div class="field-label">Bu günün programı dışında</div>` + extra.map((id) => `<button type="button" class="ex-card" data-act="open-ex" data-id="${esc(id)}">
      <div class="ex-top"><b>${esc(exMap[id].name)}</b></div><div class="meta">${setsFor(id, W.date).map(setShort).join(" · ")}</div></button>`).join("");
  }

  if (W.editMode) {
    const swapping = W.swapId ? items.find((i) => i.id === W.swapId) : null;
    const inDay = new Set(items.map((i) => i.exercise_id));
    const opts = [...cache.exercises].filter((e) => !inDay.has(e.id)).sort(byName);
    html += `<div class="card add-card">
      ${swapping ? `<h2>${esc(exMap[swapping.exercise_id]?.name || "")} yerine</h2><p class="hint">Yeni hareketi seç. Hedef (set, tekrar, RIR, dinlenme) aynen geçer; eski hareketin geçmişi silinmez, yeni hareketin ekranında görünür.</p>` : `<h2>Hareket ekle</h2>`}
      <div class="chips group-chips" id="w-add-groups"></div>
      <label>Hareket<input type="search" id="w-add-q" value="${esc(W.addQuery || "")}" placeholder="Ara: bench, db, cable, squat…" autocomplete="off" autocapitalize="off" enterkeyhint="search"></label>
      <div id="w-add-results" class="pick-list"></div>
      <div class="field-label">Hedef</div>
      <div id="w-add-spec">${specForm(swapping || undefined)}</div>
      ${swapping ? `<div class="row"><button type="button" class="primary grow" data-act="add-item">Değiştir</button><button type="button" class="ghost" data-act="swap-cancel">Vazgeç</button></div>` : `<button type="button" class="primary" data-act="add-item">Güne ekle</button>`}
    </div>
    ${cache.programs.length > 1 ? `<label class="day-prog">Program<select id="w-day-prog">${cache.programs.map((p) =>
      `<option value="${esc(p.id)}" ${p.id === cache.days.find((d) => d.id === W.dayId)?.program_id ? "selected" : ""}>${esc(p.name)}</option>`).join("")}</select></label>` : ""}
    <div class="row">
      <button type="button" class="ghost grow" data-act="rename-day">Adını değiştir</button>
      <button type="button" class="ghost grow danger-text" data-act="delete-day">Günü sil</button>
    </div>`;
  } else {
    html += `<button type="button" class="wide ghost" data-act="edit-toggle">✎ Günü düzenle</button>`;
    html += `<div class="card"><h2>Antrenman notları · ${dayWord(W.date)}</h2>${noteBlock("day", w?.notes)}</div>`;
  }
  return html;
}

function renderExercise() {
  const exId = W.exId;
  const it = dayItem(W.dayId, exId);
  const todays = setsFor(exId, W.date);
  const past = sessions(exId, W.date, W.dayId ? 8 : 99);
  const last = past[0];
  const dayName = (id) => cache.days.find((d) => d.id === id)?.name;
  // what each set is compared with: the last session, or for a swapped-in exercise the one it replaced
  const oldId = !last && it?.replaces;
  const ref = last || (oldId && lastSession(oldId, "9999")) || null;
  const refLabel = ref ? (last ? `${weekday(ref.date)}, ${fmtDate(ref.date)}` : `${esc(cache.exercises.find((e) => e.id === oldId)?.name || "")} · ${fmtDate(ref.date)}`) : "";
  const editing = W.editingSetId ? cache.sets.find((s) => s.id === W.editingSetId) : null;
  const short = (x) => (x ? `${fmt(x.weight_kg)} × ${fmt(x.reps)}${x.rir != null ? ` <em>RIR ${fmt(x.rir).replace(".", ",")}</em>` : ""}` : "–");
  const inc = incrementFor(cache.exercises.find((e) => e.id === exId));
  const incTxt = fmt(inc).replace(".", ",");
  const prs = personalRecords();

  const open = (n, set) => `<div class="set-open" id="w-open">
      <div class="so-h"><b>${n}. set</b><span>${ref?.sets[n - 1] ? `geçen: ${short(ref.sets[n - 1])}` : ""}</span></div>
      <p class="hint so-hint" id="w-next-hint"></p>
      <div class="so-g">
        <div><label>kg<input type="number" id="w-kg" inputmode="decimal" step="0.5" min="0"></label>
          <span class="stepper"><button type="button" data-act="step" data-id="w-kg" data-d="-${inc}" aria-label="${incTxt} kg azalt">−${incTxt}</button><button type="button" data-act="step" data-id="w-kg" data-d="${inc}" aria-label="${incTxt} kg artır">+${incTxt}</button></span></div>
        <div><label>Tekrar<input type="number" id="w-reps" inputmode="numeric" step="1" min="0"></label>
          <span class="stepper"><button type="button" data-act="step" data-id="w-reps" data-d="-1" aria-label="Tekrarı azalt">−1</button><button type="button" data-act="step" data-id="w-reps" data-d="1" aria-label="Tekrarı artır">+1</button></span></div>
        <div><label>RIR<input type="number" id="w-rir" inputmode="decimal" step="0.5" min="0"></label>
          <span class="stepper"><button type="button" data-act="step" data-id="w-rir" data-d="-0.5" aria-label="RIR azalt">−½</button><button type="button" data-act="step" data-id="w-rir" data-d="0.5" aria-label="RIR artır">+½</button></span></div>
      </div>
      <button type="button" class="primary" data-act="add-set">${set ? `${n}. seti güncelle` : `${n}. seti kaydet`}</button>
      ${set ? `<div class="row so-edit"><button type="button" class="ghost grow" data-act="cancel-edit">Vazgeç</button><button type="button" class="ghost grow danger-text" data-act="del-set" data-id="${esc(set.id)}">Seti sil</button></div>` : ""}
    </div>`;

  // one row per set: done (green, tap to fix), the open one, and the ones still to come (last session's values)
  const n = Math.max(todays.length + (editing ? 0 : 1), it?.target_sets || 0, ref?.sets.length || 0);
  let rows = "";
  for (let i = 1; i <= n; i++) {
    const done = todays[i - 1];
    if (done && done.id === W.editingSetId) rows += open(i, done);
    else if (done) rows += `<button type="button" class="srow done" data-act="edit-set" data-id="${esc(done.id)}" aria-label="${i}. seti düzenle">
        <span class="i">${i}</span><span class="v">${short(done)}${prs.has(done.id) ? ` <span class="pr" title="${esc(prs.get(done.id))}">🏆</span>` : ""}</span><span class="p">${short(ref?.sets[i - 1])}</span><span class="ok" aria-hidden="true">✓</span></button>`;
    else if (i === todays.length + 1 && !editing) rows += open(i, null);
    else rows += `<div class="srow todo"><span class="i">${i}</span><span class="v">–</span><span class="p">${short(ref?.sets[i - 1])}</span><span class="ok" aria-hidden="true"></span></div>`;
  }
  const vol = todays.reduce((t, s) => t + (s.weight_kg || 0) * (s.reps || 0), 0);
  const refNote = last && exNote(last.date, exId);

  const head = `<div class="ex-top">${dateNav("w")}
      <button type="button" class="rest-chip" data-act="rest" data-id="${esc(it?.id || "")}">${it ? specText(it) + " ✎" : "hedef yok"}</button></div>
    ${it && W.specEditId === it.id ? `<div class="spec-inline" data-spec-box="${esc(it.id)}">${specForm(it)}
      <div class="row"><button type="button" class="primary grow" data-act="spec-save" data-id="${esc(it.id)}">Hedefi kaydet</button>
      <button type="button" class="ghost" data-act="spec-cancel">Vazgeç</button></div></div>` : ""}`;

  const table = `<section class="sets-tbl" aria-label="Setler">
      <div class="srow sh"><span>Set</span><span>${W.date === today() ? "Bugün" : fmtDate(W.date)}</span><span>${ref ? `Geçen · ${refLabel}` : "Geçen"}</span><span></span></div>
      ${rows}
      ${todays.length ? `<p class="hint so-vol">Hacim ${fmt(Math.round(vol))} kg</p>` : ""}
      ${refNote ? `<div class="note">Geçen seferin notu: ${noteHtml(refNote)}</div>` : ""}
    </section>`;

  const notes = `<div class="note-wrap"><div class="field-label">Hareket notları · ${dayWord(W.date)}</div>${noteBlock("ex", exNote(W.date, exId))}</div>`;

  const older = past; // the last session is in the Geçen column and also first in the history list
  const history = older.length
    ? `<section class="hist-sec"><h2>Geçmiş</h2>` + older.map((p) => {
        const best = Math.max(...p.sets.map((s) => e1rm(s.weight_kg, s.reps, s.rir) || 0));
        return `<div class="hist-row"><div class="hist-head"><b>${weekday(p.date)}, ${fmtDate(p.date)}</b><span class="meta">${[dayName(p.dayId) ? esc(dayName(p.dayId)) : "", best ? `1RM≈${Math.round(best)}` : ""].filter(Boolean).join(" · ")}</span></div>
          ${p.sets.map((s) => `<div class="hist-set"><span>${setText(s)}</span>${W.dayId ? "" : `<button type="button" class="icon-btn" data-act="del-set" data-id="${esc(s.id)}" aria-label="Sil">✕</button>`}</div>`).join("")}${exNote(p.date, exId) ? `<div class="note">${noteHtml(exNote(p.date, exId))}</div>` : ""}</div>`;
      }).join("") + `</section>`
    : "";

  return head + table + nextCard(it, todays.length) + notes + history;
}

function prefillForm() {
  const kg = $("#w-kg");
  if (!kg) return;
  const todays = setsFor(W.exId, W.date);
  const last = lastSession(W.exId, W.date);
  const editing = W.editingSetId && cache.sets.find((s) => s.id === W.editingSetId);
  // today's last set wins (weight already chosen today), otherwise last session's first set
  const it = dayItem(W.dayId, W.exId);
  // the suggestion only shapes the first set of the day; later sets follow what was actually lifted today
  const sug = !editing && !todays.length && suggestionsOn() ? suggestion(W.exId, it, W.date) : null;
  // fields start from the same set of the previous session; with more sets than last time, from today's last set
  const ref = editing || last?.sets[todays.length] || todays[todays.length - 1] || last?.sets[0];
  // reps and RIR always show what was done last time; the suggestion only moves the weight (when it says to add)
  kg.value = (sug?.kind === "up" ? sug.kg : null) ?? ref?.weight_kg ?? "";
  $("#w-reps").value = ref?.reps ?? "";
  $("#w-rir").value = ref?.rir ?? "";
  const hints = [];
  if (sug) hints.push(`<span class="sug sug-${sug.kind}">${esc(sug.text)}</span>`);
  if (it?.target_sets && it.rep_max) hints.push(esc(`Hedef: ${it.target_sets}×${repRange(it)}${it.target_rir != null ? " @ RIR " + fmt(it.target_rir) : ""}`));
  $("#w-next-hint").innerHTML = hints.join("<br>");
}

async function ensureWorkout() {
  const id = workoutId(W.date);
  const cur = await getOne("workouts", id);
  let dayId = W.dayId || cur?.day_id || null; // logging outside a day keeps the date's existing day
  // a date belongs to one day: a few sets borrowed from another day do not take it over, unless most exercises are from there
  if (cur && !cur.deleted && cur.day_id && cur.day_id !== dayId && setsOn(W.date).length && cache.days.some((d) => d.id === cur.day_id)) {
    const logged = new Set(setsOn(W.date).map((s) => s.exercise_id)).add(W.exId);
    const fits = (id) => dayItems(id).filter((i) => logged.has(i.exercise_id)).length;
    if (fits(cur.day_id) >= fits(dayId)) dayId = cur.day_id;
  }
  if (!cur || cur.deleted || cur.day_id !== dayId) {
    await save("workouts", { notes: "", ...(cur || {}), id, date: W.date, day_id: dayId, deleted: 0 });
  }
}

let savingSet = false; // a double tap must not log the set twice
async function addOrUpdateSet() {
  if (savingSet) return;
  savingSet = true;
  try { await saveSetForm(); } finally { savingSet = false; }
}
async function saveSetForm() {
  const kg = num($("#w-kg").value), reps = num($("#w-reps").value), rir = num($("#w-rir").value);
  if (reps == null) return toast("Tekrar sayısını gir");
  await ensureWorkout();
  if (W.editingSetId) {
    const s = await getOne("sets", W.editingSetId);
    await save("sets", { ...s, weight_kg: kg, reps, rir });
    W.editingSetId = null;
    toast("Set güncellendi");
  } else {
    const n = setsFor(W.exId, W.date).length + 1;
    const saved = await save("sets", { id: uid(), workout_id: workoutId(W.date), exercise_id: W.exId, set_no: n, weight_kg: kg, reps, rir, notes: "", created_at: Date.now() });
    const it = dayItem(W.dayId, W.exId);
    const pr = personalRecords().get(saved.id);
    if (it?.rest_sec && W.date === today()) startRest(it.rest_sec, cache.exercises.find((e) => e.id === W.exId)?.name || "");
    toast(pr ? `🏆 Yeni rekor: ${pr}` : `${n}. set kaydedildi`);
  }
  renderWorkout();
}

async function deleteSet(id) {
  const s = cache.sets.find((x) => x.id === id);
  if (!s || !confirm(`${s.set_no}. set silinsin mi?`)) return;
  await remove("sets", id);
  const rest = cache.sets.filter((x) => x.workout_id === s.workout_id && x.exercise_id === s.exercise_id).sort((a, b) => a.set_no - b.set_no);
  await saveMany("sets", rest.map((x, i) => ({ ...x, set_no: i + 1 })).filter((x, i) => rest[i].set_no !== x.set_no));
  if (W.editingSetId === id) W.editingSetId = null;
  renderWorkout();
}

const MUSCLE_GROUPS = ["Göğüs", "Sırt", "Omuz", "Biceps", "Triceps", "Ön kol", "Quadriceps", "Hamstring", "Kalça", "Baldır", "Karın", "Tüm vücut", "Diğer"];

// search: case/diacritic-insensitive, every word must match (in any order), common gym abbreviations expand
const fold = (t) => String(t || "").toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
const ALIASES = {
  db: ["dumbbell"], bb: ["barbell"], kb: ["kettlebell"], ohp: ["overhead press", "shoulder press"], rdl: ["romanian deadlift"],
  sm: ["smith"], overhead: ["shoulder"], shoulder: ["overhead"], quad: ["quadriceps"], ham: ["hamstring"], abs: ["karin"], glute: ["kalca"],
};
// each typed word must start a word of the name ("chin" ≠ ma-chin-e); runs of words may be typed joined ("pullup" = Pull-up)
function matchesQuery(ex, q) {
  const words = fold(q).replace(/[-']/g, " ").split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const hw = fold(`${ex.name} ${ex.muscle_group || ""}`).replace(/[-']/g, " ").split(/\s+/).filter(Boolean);
  const phrase = " " + hw.join(" ");
  const starts = (w) => hw.some((_, i) => hw.slice(i, i + 3).join("").startsWith(w));
  return words.every((w) => starts(w) || (ALIASES[w] || []).some((a) => phrase.includes(" " + a)));
}
function searchExercises(q, { exclude = new Set(), group = null } = {}) {
  const f = fold(q).trim();
  return cache.exercises
    .filter((e) => !exclude.has(e.id) && (!group || e.muscle_group === group) && matchesQuery(e, q))
    // names that start with the query come first
    .sort((a, b) => (f && fold(b.name).startsWith(f)) - (f && fold(a.name).startsWith(f)) || byName(a, b));
}
async function newExercise(suggested = "") {
  const name = prompt("Hareket adı:", suggested);
  if (!name || !name.trim()) return null;
  const existing = cache.exercises.find((e) => e.name.toLowerCase() === name.trim().toLowerCase());
  if (existing) return existing;
  const g = prompt(`Kas grubu (${MUSCLE_GROUPS.join(", ")}):`, "Diğer") || "Diğer";
  return save("exercises", { id: uid(), name: name.trim(), muscle_group: g.trim() });
}

async function newDay(programId) {
  const name = prompt("Gün adı (ör. Push-A, Pull-A, Legs, Upper):");
  if (!name || !name.trim()) return;
  const order = Math.max(0, ...cache.days.map((d) => d.sort_order ?? 0)) + 1;
  const d = await save("days", { id: uid(), name: name.trim(), sort_order: order, program_id: programId });
  go("day", { dayId: d.id, editMode: true });
}

function renderAddResults() {
  const box = $("#w-add-results");
  if (!box) return;
  const groups = MUSCLE_GROUPS.filter((g) => cache.exercises.some((e) => e.muscle_group === g));
  $("#w-add-groups").innerHTML = [["", "Hepsi"], ...groups.map((g) => [g, g])].map(([v, l]) =>
    `<button type="button" class="chip ${(W.addGroup || "") === v ? "on all" : ""}" data-act="add-group" data-group="${esc(v)}">${esc(l)}</button>`).join("");
  const inDay = new Set(dayItems(W.dayId).map((i) => i.exercise_id));
  const q = W.addQuery || "";
  const chosen = W.addExId && cache.exercises.find((e) => e.id === W.addExId);
  if (chosen) {
    box.innerHTML = `<div class="pick-row picked"><span>✓ ${esc(chosen.name)} <span class="meta">· ${esc(chosen.muscle_group || "")}</span></span><button type="button" class="icon-btn" data-act="unpick" aria-label="Seçimi kaldır">✕</button></div>`;
    return;
  }
  const hits = searchExercises(q, { exclude: inDay, group: W.addGroup || null });
  const exact = cache.exercises.some((e) => fold(e.name) === fold(q.trim()));
  // a chosen muscle group lists all of its exercises (scrollable); a bare search shows the best few
  const limit = W.addGroup ? 150 : 8;
  if (!q.trim() && !W.addGroup) { box.innerHTML = `<div class="hint pick-more">Bölge seç ya da ara.</div>`; return; }
  box.classList.toggle("scroll", !!W.addGroup);
  box.innerHTML = hits.slice(0, limit).map((e) =>
    `<button type="button" class="pick-row" data-act="pick-ex" data-id="${esc(e.id)}"><span>${esc(e.name)}</span><span class="meta">${esc(e.muscle_group || "")}</span></button>`).join("") +
    (hits.length > limit ? `<div class="hint pick-more">+${hits.length - limit} hareket daha, aramayı daralt</div>` : "") +
    (!hits.length && !q.trim() ? `<div class="hint pick-more">Bu bölgede eklenecek hareket kalmadı.</div>` : "") +
    (q.trim() && !exact ? `<button type="button" class="pick-row new" data-act="pick-new">+ Yeni hareket: “${esc(q.trim())}”</button>` : "");
}

async function addItem() {
  let exId = W.addExId;
  if (!exId) return toast("Önce listeden bir hareket seç");
  const spec = readSpec($("#w-add-spec"));
  if (dayItem(W.dayId, exId)) return toast("Bu hareket zaten bu günde");
  W.addExId = null;
  W.addQuery = "";
  const old = W.swapId ? cache.day_exercises.find((i) => i.id === W.swapId) : null;
  W.swapId = null;
  const order = old ? old.sort_order : Math.max(0, ...dayItems(W.dayId).map((i) => i.sort_order ?? 0)) + 1;
  // a swap removes the old item (its removal time is kept for history) and links the new one to it
  if (old) await remove("day_exercises", old.id);
  await save("day_exercises", { target_sets: null, rep_min: null, rep_max: null, target_rir: null, ...spec, id: uid(), day_id: W.dayId, exercise_id: exId, sort_order: order, created_at: Date.now(),
    ...(old ? { replaces: old.exercise_id } : {}) });
  if (old) toast("Hareket değiştirildi");
  renderWorkout();
}

async function moveItem(id, dir) {
  const items = dayItems(W.dayId);
  const i = items.findIndex((x) => x.id === id), j = i + dir;
  if (i < 0 || j < 0 || j >= items.length) return;
  [items[i], items[j]] = [items[j], items[i]];
  await saveMany("day_exercises", items.map((x, k) => ({ ...x, sort_order: k })).filter((x, k) => items[k].sort_order !== x.sort_order));
  renderWorkout();
}

async function saveSpec(itemId) {
  const it = cache.day_exercises.find((x) => x.id === itemId);
  const box = document.querySelector(`[data-spec-box="${itemId}"]`);
  if (!it || !box) return;
  await save("day_exercises", { ...it, ...readSpec(box) });
  W.specEditId = null;
  renderWorkout();
  toast("Hedef kaydedildi");
}

async function onWorkoutClick(ev) {
  const el = ev.target.closest("[data-act]");
  if (!el || el.dataset.act === "date") return;
  const id = el.dataset.id;
  if (el.dataset.act === "pick-ex") {
    W.addExId = id;
    W.addQuery = cache.exercises.find((e) => e.id === id)?.name || "";
    $("#w-add-q").value = W.addQuery;
    renderAddResults();
    return;
  }
  if (el.dataset.act === "add-group") {
    W.addGroup = el.dataset.group || null;
    W.addExId = null;
    renderAddResults();
    $("#w-add-results").scrollTop = 0;
    return;
  }
  if (el.dataset.act === "unpick") { W.addExId = null; renderAddResults(); return $("#w-add-q")?.focus(); }
  if (el.dataset.act === "pick-new") {
    const ex = await newExercise((W.addQuery || "").trim());
    if (!ex) return;
    W.addExId = ex.id;
    W.addQuery = ex.name;
    $("#w-add-q").value = ex.name;
    renderAddResults();
    return;
  }
  if (el.dataset.act.startsWith("note-")) {
    return noteAction(el.dataset.act, el.dataset.kind, Number(el.dataset.i), el.closest(".notes")?.querySelector(".note-input"));
  }
  switch (el.dataset.act) {
    case "open-day": return go("day", { dayId: id, date: today() });
    case "open-past": return openPast(id);
    case "open-ex": return go("exercise", { exId: id });
    case "new-day": return newDay(id);
    case "new-program": {
      const name = prompt("Program adı (ör. PPL, Full Body, Upper/Lower):");
      if (!name || !name.trim()) return;
      const p = await save("programs", { id: uid(), name: name.trim(), created_at: Date.now() });
      return newDay(p.id);
    }
    case "prog-edit": ev.preventDefault(); W.progEdit = W.progEdit === id ? null : id; return renderWorkout();
    case "rename-program": {
      const p = cache.programs.find((x) => x.id === id);
      const name = p && prompt("Yeni ad:", p.name);
      if (name && name.trim()) { await save("programs", { ...p, name: name.trim() }); renderWorkout(); }
      return;
    }
    case "delete-day-row": {
      const d = cache.days.find((x) => x.id === id);
      if (!d || !confirm(`"${d.name}" silinsin mi? Bu günde yaptığın setler silinmez.`)) return;
      await saveMany("day_exercises", dayItems(d.id).map((it) => ({ ...it, deleted: 1 })));
      await remove("days", d.id);
      return renderWorkout();
    }
    case "delete-program": {
      const p = cache.programs.find((x) => x.id === id);
      if (!p || cache.days.some((d) => d.program_id === id)) return;
      if (!confirm(`"${p.name}" programı silinsin mi?`)) return;
      await remove("programs", id);
      W.progEdit = null;
      return renderWorkout();
    }
    case "edit-toggle": W.editMode = !W.editMode; W.specEditId = null; W.swapId = null; return renderWorkout();
    case "add-item": return addItem();
    case "swap-item": W.swapId = id; W.addExId = null; W.addQuery = ""; W.specEditId = null; renderWorkout(); return document.querySelector(".add-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
    case "swap-cancel": W.swapId = null; return renderWorkout();
    case "up": return moveItem(id, -1);
    case "down": return moveItem(id, 1);
    case "rest": if (!id) return toast("Bu hareket bir güne bağlı değil"); W.specEditId = W.specEditId === id ? null : id; return renderWorkout();
    case "spec-save": return saveSpec(id);
    case "spec-cancel": W.specEditId = null; return renderWorkout();
    case "remove-item": {
      const it = cache.day_exercises.find((x) => x.id === id);
      const ex = it && cache.exercises.find((e) => e.id === it.exercise_id);
      if (it && confirm(`${ex?.name || "Hareket"} bu günden çıkarılsın mı? Geçmiş kayıtlar silinmez.`)) { await remove("day_exercises", id); renderWorkout(); }
      return;
    }
    case "rename-day": {
      const d = cache.days.find((x) => x.id === W.dayId);
      const name = d && prompt("Yeni ad:", d.name);
      if (name && name.trim()) { await save("days", { ...d, name: name.trim() }); renderWorkout(); }
      return;
    }
    case "delete-day": {
      const d = cache.days.find((x) => x.id === W.dayId);
      if (!d || !confirm(`"${d.name}" silinsin mi? Bu günde yaptığın setler silinmez.`)) return;
      await saveMany("day_exercises", dayItems(d.id).map((it) => ({ ...it, deleted: 1 })));
      await remove("days", d.id);
      return go("days");
    }
    case "add-set": // the second half of a double tap lands on the next set's button: ignore it
      if (Date.now() - (W.setTap || 0) < 300) return;
      W.setTap = Date.now();
      return addOrUpdateSet();
    case "step": {
      const input = $("#" + id);
      const d = Number(el.dataset.d), v = num(input.value);
      const next = Math.max(0, Math.round(((v ?? 0) + d) * 10) / 10);
      input.value = next;
      return;
    }
    case "cancel-edit": W.editingSetId = null; return renderWorkout();
    case "del-set": ev.stopPropagation(); return deleteSet(id);
    case "edit-set": W.editingSetId = id; renderWorkout(); return $("#w-open")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
}

function onWorkoutKey(ev) {
  if (ev.key !== "Enter" || !ev.target.classList.contains("note-input")) return;
  ev.preventDefault();
  noteAction("note-add", ev.target.dataset.kind, 0, ev.target);
}
// ---------- rest timer ----------
let rest = { end: 0 };
let restTick = null, wakeLock = null, audioCtx = null;
const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

function unlockAudio() {
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch { /* no audio */ }
}
function beep() {
  if (!audioCtx) return;
  const t = audioCtx.currentTime;
  for (const o of [0, 0.3, 0.6]) {
    const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
    osc.frequency.value = 880;
    g.gain.setValueAtTime(0.0001, t + o);
    g.gain.exponentialRampToValueAtTime(0.5, t + o + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + o + 0.2);
    osc.connect(g).connect(audioCtx.destination);
    osc.start(t + o);
    osc.stop(t + o + 0.22);
  }
}
async function requestWake() { try { wakeLock = await navigator.wakeLock?.request("screen"); } catch { wakeLock = null; } }
function releaseWake() { try { wakeLock?.release(); } catch { /* ignore */ } wakeLock = null; }

function startRest(sec, name) {
  unlockAudio();
  rest = { end: Date.now() + sec * 1000, total: sec * 1000, name, done: false };
  localStorageSet("rest", JSON.stringify(rest));
  requestWake();
  runRest();
}
function runRest() {
  clearInterval(restTick);
  restTick = setInterval(tickRest, 250);
  tickRest();
}
function stopRest() {
  rest = { end: 0 };
  clearInterval(restTick);
  localStorageSet("rest", "");
  releaseWake();
  $("#rest-bar").classList.add("hidden");
  document.body.classList.remove("rest-on");
}
function tickRest() {
  if (!rest.end) return stopRest();
  const bar = $("#rest-bar");
  const left = Math.ceil((rest.end - Date.now()) / 1000);
  bar.classList.remove("hidden");
  document.body.classList.add("rest-on");
  $("#rest-label").textContent = rest.name ? `Dinlenme · ${rest.name}` : "Dinlenme";
  // CSSOM (not a style attribute) so the CSP stays strict
  bar.style.setProperty("--p", rest.total ? Math.max(0, Math.min(1, (rest.end - Date.now()) / rest.total)).toFixed(3) : "1");
  if (left > 0) {
    bar.classList.remove("done");
    $("#rest-time").textContent = clock(left);
    return;
  }
  if (!rest.done) {
    rest.done = true;
    if (left > -5) beep(); // don't beep for timers that ran out while the app was closed
    releaseWake();
  }
  bar.classList.add("done");
  $("#rest-time").textContent = "Hazır";
  if (left < -5) stopRest();
}
function restoreRest() {
  try {
    const r = JSON.parse(localStorageGet("rest") || "null");
    if (r?.end && r.end > Date.now() - 5000) { rest = r; runRest(); }
  } catch { /* ignore */ }
}

// ---------- nutrition ----------
// fiber_g stays in the data (older entries, exports) but is no longer entered
const N_FIELDS = ["kcal", "protein_g", "carb_g", "fat_g", "steps", "sleep_h"]; // sleep_h: hours of the night that ended that morning
const MACROS = ["kcal", "protein_g", "carb_g", "fat_g", "fiber_g"];
const hasData = (r) => r && (N_FIELDS.some((f) => r[f] != null) || noteLines(r.notes).length);
const nutRow = (date) => cache.nutrition.find((n) => n.date === date);
const nutValues = () => N_FIELDS.map((f) => $("#n-" + f).value).join("|");
let nutShown = null; // { date, values } as last filled in; anything different on the same date is typed but not saved yet
function renderNutrition() {
  const date = $("#n-date").value;
  const row = nutRow(date);
  const typed = nutShown?.date === date && nutShown.values !== nutValues();
  const noteDraft = nutShown?.date === date ? $("#n-notes-box .note-input")?.value : "";
  if (!typed) {
    for (const f of N_FIELDS) $("#n-" + f).value = row?.[f] ?? "";
    nutShown = { date, values: nutValues() };
  }
  $("#n-entry-title").textContent = date === today() ? "Bugünü gir" : `Kayıt · ${dayWord(date)}`;
  $("#n-date-nav").innerHTML = dateNav("n");
  renderTargets();
  $("#n-notes-title").textContent = `Notlar · ${dayWord(date)}`;
  if ($("#n-calc-box").open && !document.activeElement?.closest("#n-calc")) renderCalc();
  $("#n-notes-box").innerHTML = noteBlock("nut", row?.notes);
  if (noteDraft) $("#n-notes-box .note-input").value = noteDraft;
  const recent = cache.nutrition.filter(hasData).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 14);
  $("#n-list").innerHTML = recent.length
    ? `<h2>Son kayıtlar</h2>` + recent.map((n) => {
        const macros = MACROS.some((f) => n[f] != null);
        const notes = noteLines(n.notes);
        const sub = [macros ? `P${fmt(n.protein_g)} · K${fmt(n.carb_g)} · Y${fmt(n.fat_g)}` : "", [n.steps != null && `${numTR(n.steps)} adım`, n.sleep_h != null && `${numTR(n.sleep_h, 2)} sa uyku`].filter(Boolean).join(" · ")];
        return `<button type="button" class="nut-row ${n.date === date ? "on" : ""}" data-nut-date="${n.date}">
          <span class="nut-top"><b>${weekday(n.date)}, ${fmtDate(n.date)}${onTarget(n) ? ` <span class="hit" title="Hedefte">✓</span>` : ""}</b><span>${n.kcal != null ? `${numTR(n.kcal)} kcal` : `<span class="meta">${N_FIELDS.some((f) => n[f] != null) ? "kcal yok" : "sadece not"}</span>`}</span></span>
          ${sub.some(Boolean) ? `<span class="nut-sub"><span>${sub[0]}</span><span>${sub[1]}</span></span>` : ""}
          ${notes.length ? `<span class="nut-notes">${notes.map(esc).join(" · ")}</span>` : ""}</button>`;
      }).join("") + `<p class="hint spaced">Bir güne dokununca o gün yukarıda açılır.</p>`
    : `<p class="hint">Henüz kayıt yok.</p>`;
}
async function saveNutrition() {
  const date = $("#n-date").value;
  if (!date) return;
  const slept = num($("#n-sleep_h").value);
  if (slept != null && (slept < 0 || slept > 24)) return toast("Uykuyu saat olarak yaz, ör. 6,5");
  const row = { ...(nutRow(date) || {}), id: "n-" + date, date };
  for (const f of N_FIELDS) row[f] = num($("#n-" + f).value);
  if (hasData(row)) await save("nutrition", row);
  else if (nutRow(date)) await remove("nutrition", row.id); // everything cleared: drop the day
  nutShown = { date, values: nutValues() }; // saved: nothing is pending any more
  renderNutrition();
  toast(`${fmtDate(date)} kaydedildi`);
}
// ---------- tip of the day (tips.js) ----------
let tipShift = 0;
function renderTip() {
  if (typeof TIPS === "undefined" || !TIPS.length) return;
  const d = new Date();
  const dayOfYear = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000);
  const tip = TIPS[(dayOfYear + tipShift) % TIPS.length];
  $("#n-tip").innerHTML = `<div class="tip-head"><span>💡 Günün bilgisi · ${esc(tip.c)}</span>
      <button type="button" class="tip-next" id="n-tip-next">Sonraki ›</button></div>
    <p class="tip-text">${esc(tip.t)}</p>
    <a class="tip-src" href="https://doi.org/${esc(tip.d)}" target="_blank" rel="noopener">Kaynak: ${esc(tip.s)} ↗</a>`;
}

// ---------- daily targets ----------
const onTarget = (n, pr = profile()) => pr.target_kcal && n.kcal != null && Math.abs(n.kcal - pr.target_kcal) <= pr.target_kcal * 0.1 && (!pr.target_protein || (n.protein_g || 0) >= pr.target_protein * 0.9);
// the summary card on the band: calories as a ring, macros as bars, steps and sleep; follows the fields as they are typed
function renderTargets() {
  const pr = profile(), date = $("#n-date").value;
  const v = (f) => num($("#n-" + f).value);
  const kcal = v("kcal"), steps = v("steps"), slept = v("sleep_h");
  const tr = (x) => Math.round(x).toLocaleString("tr-TR");
  const pctOf = (val, t) => (t ? Math.min(100, Math.round(((val || 0) / t) * 100)) : 0);
  const macro = (cls, label, val, target) => `<div class="${cls}"><div class="macro-top"><span>${label}</span><b>${val != null ? tr(val) : "–"}${target ? ` / ${tr(target)}` : ""} g</b></div>
    <span class="bar"><i class="${target && val > target * 1.1 ? "over" : ""}" style-w="${target ? pctOf(val, target) : val ? 100 : 0}"></i></span></div>`;
  const left = pr.target_kcal && kcal != null ? pr.target_kcal - kcal : null;
  const from = shiftDate(date || today(), -6);
  const avg7 = (f) => { const wk = cache.nutrition.filter((n) => n[f] != null && n.date >= from && n.date <= (date || today())); return wk.length ? wk.reduce((a, n) => a + n[f], 0) / wk.length : null; };
  const stepAvg = avg7("steps"), sleepAvg = avg7("sleep_h");
  $("#n-sum").innerHTML = `<div class="day-sum">
      <div class="ring kcal-ring ${pr.target_kcal && kcal != null && Math.abs(kcal - pr.target_kcal) <= pr.target_kcal * 0.1 ? "done" : ""}">${ringSvg(pr.target_kcal ? (kcal || 0) / pr.target_kcal : kcal ? 1 : 0, 10)}
        <span><b>${kcal != null ? tr(kcal) : "–"}</b><small>${pr.target_kcal ? `/ ${tr(pr.target_kcal)} kcal` : "kcal"}</small></span></div>
      <div class="macros">${macro("m-prot", "Protein", v("protein_g"), pr.target_protein)}${macro("m-carb", "Karb.", v("carb_g"), pr.target_carb)}${macro("m-fat", "Yağ", v("fat_g"), pr.target_fat)}</div>
    </div>
    <div class="sum-foot"><span>Adım <b>${steps != null ? tr(steps) : "–"}</b></span><span>${stepAvg != null ? `7 gün ort. <b>${tr(stepAvg)}</b>` : ""}</span></div>
    ${slept != null || sleepAvg != null ? `<div class="sum-foot more"><span>Uyku <b>${slept != null ? `${numTR(slept, 2)} sa` : "–"}</b></span><span>${sleepAvg != null ? `7 gün ort. <b>${numTR(sleepAvg, 1)} sa</b>` : ""}</span></div>` : ""}
    ${pr.target_kcal
      ? `<div class="sum-goal"><span>${pr.goal ? `Hedef: <b>${esc(pr.goal)}</b>` : "Kendi hedefin"}${left != null ? ` · ${left >= 0 ? `<b>${tr(left)} kcal</b> kaldı` : `<b>${tr(-left)} kcal</b> fazla`}` : ""}</span>${goalEditOpen ? "" : `<button type="button" class="sum-edit" data-nt="edit">Değiştir</button>`}</div>`
      : `<div class="sum-goal"><span>Günlük hedef yok.</span>${goalEditOpen ? "" : `<button type="button" class="sum-edit" data-nt="edit">Hedef koy</button>`}</div>`}`;
  $("#n-sum").querySelectorAll("[style-w]").forEach((el) => { el.style.width = el.getAttribute("style-w") + "%"; });
}
// own daily target: kcal and grams typed by hand; the calculator below fills the same fields from a formula
let goalEditOpen = false;
const GOAL_FIELDS = [["target_kcal", "Kalori (kcal)", "ör. 2300"], ["target_protein", "Protein (g)", "ör. 140"], ["target_carb", "Karb. (g)", "boş olabilir"], ["target_fat", "Yağ (g)", "boş olabilir"]];
function renderGoalEdit() {
  const pr = profile();
  $("#n-goal").innerHTML = goalEditOpen ? `<div class="goal-form"><div class="goal-grid">${GOAL_FIELDS.map(([k, label, ph]) =>
      `<label>${label}<input type="number" inputmode="numeric" min="0" id="nt-${k}" value="${pr[k] ?? ""}" placeholder="${ph}"></label>`).join("")}</div>
    <div class="row"><button type="button" class="primary grow" data-nt="save">Hedefi kaydet</button><button type="button" class="ghost" data-nt="cancel">Vazgeç</button>
    ${pr.target_kcal ? `<button type="button" class="ghost danger-text" data-nt="clear">Kaldır</button>` : ""}</div></div>` : "";
}
async function onGoalEdit(act) {
  if (act === "save") {
    const next = Object.fromEntries(GOAL_FIELDS.map(([k]) => [k, num($("#nt-" + k).value)]));
    if (!next.target_kcal) return toast("Kalori hedefini gir");
    const same = GOAL_FIELDS.every(([k]) => (profile()[k] ?? null) === next[k]);
    await save("profile", { ...profile(), id: "profile", ...next, goal: same ? profile().goal ?? null : null });
    toast(`Günlük hedef: ${numTR(next.target_kcal)} kcal${next.target_protein ? `, ${next.target_protein} g protein` : ""}`);
  }
  if (act === "clear") {
    if (!confirm("Günlük hedef kaldırılsın mı? Kayıtların silinmez.")) return;
    await save("profile", { ...profile(), id: "profile", goal: null, ...Object.fromEntries(GOAL_FIELDS.map(([k]) => [k, null])) });
  }
  goalEditOpen = act === "edit";
  renderGoalEdit();
  renderNutrition();
  if (goalEditOpen) $("#nt-target_kcal").focus();
}

// ---------- calorie calculator ----------
const ACTIVITY = [
  ["sed", "Sedanter", 1.2, "Masa başı iş, günde 5.000 adımın altı, az ya da hiç antrenman."],
  ["mod", "Orta", 1.55, "Haftada 3–5 antrenman, günde 7–10 bin adım."],
  ["act", "Aktif", 1.725, "Haftada 6–7 antrenman ya da ayakta/fiziksel iş, 10 bin adımın üstü."],
];
const latestMeasure = (mid) => [...cache.measurements].filter((m) => m.metric_id === mid && m.value != null).sort((a, b) => b.date.localeCompare(a.date))[0];
const ageOf = (pr) => (pr.birth_year ? new Date().getFullYear() - pr.birth_year : null);
function renderCalc() {
  const pr = profile();
  const w = latestMeasure("metric-weight"), bf = latestMeasure("metric-body_fat");
  const act = pr.activity || "mod";
  const cutoff = shiftDate(today(), -14);
  const steps = cache.nutrition.filter((n) => n.steps != null && n.date > cutoff).map((n) => n.steps);
  const avgSteps = steps.length ? Math.round(steps.reduce((a, b) => a + b, 0) / steps.length) : null;
  $("#n-calc").innerHTML = `
    <div class="calc-grid">
      <label>Cinsiyet<select id="c-sex"><option value="">Seç</option><option value="m" ${pr.sex === "m" ? "selected" : ""}>Erkek</option><option value="f" ${pr.sex === "f" ? "selected" : ""}>Kadın</option></select></label>
      <label>Yaş<input type="number" id="c-age" inputmode="numeric" min="14" max="90" value="${ageOf(pr) ?? ""}"></label>
      <label>Boy (cm)<input type="number" id="c-height" inputmode="numeric" value="${pr.height_cm ?? ""}"></label>
      <label>Kilo (kg)<input type="number" id="c-weight" inputmode="decimal" step="0.1" value="${w?.value ?? ""}"></label>
      <label>Yağ oranı (%)<input type="number" id="c-bf" inputmode="decimal" step="0.1" value="${bf?.value ?? ""}" placeholder="bilmiyorsan boş"></label>
      <span></span>
    </div>
    ${w || bf ? `<p class="hint">Kilo${bf ? " ve yağ oranı" : ""} son ölçümünden geldi (${fmtDate((w || bf).date)}). Burada değiştirirsen ölçümün değişmez.</p>` : ""}
    <div class="field-label">Aktivite</div>
    <div class="seg mode-seg" id="c-activity">${ACTIVITY.map(([id, l]) => `<button type="button" data-activity="${id}" class="${id === act ? "active" : ""}">${l}</button>`).join("")}</div>
    <p class="hint" id="c-act-hint"></p>
    ${avgSteps ? `<p class="hint">Son 14 gün ortalaman: <b>${avgSteps.toLocaleString("tr-TR")} adım/gün</b>.</p>` : ""}
    <div id="c-result"></div>`;
  computeCalc();
}
function computeCalc() {
  const pr = profile();
  const sex = $("#c-sex").value, age = num($("#c-age").value), h = num($("#c-height").value);
  const w = num($("#c-weight").value), bf = num($("#c-bf").value);
  const act = ACTIVITY.find((a) => a[0] === (pr.activity || "mod")) || ACTIVITY[1];
  $("#c-act-hint").textContent = `×${act[2]} · ${act[3]}`;
  const out = $("#c-result");
  if (!sex || !age || !h || !w) { out.innerHTML = `<p class="hint">Hesap için cinsiyet, yaş, boy ve kiloyu gir.</p>`; return; }
  const useKatch = bf != null && bf > 2 && bf < 60;
  const bmr = useKatch ? 370 + 21.6 * w * (1 - bf / 100) : 10 * w + 6.25 * h - 5 * age + (sex === "m" ? 5 : -161);
  const tdee = bmr * act[2];
  const r10 = (x) => Math.round(x / 10) * 10;
  const goals = [
    ["Cut", tdee * 0.8, 2.2, "yağ yakımı, ~%20 açık"],
    ["Koruma", tdee, 2.0, "kiloyu korur"],
    ["Bulk", tdee * 1.1, 2.0, "yavaş kas kazanımı, ~%10 fazla"],
  ];
  out.innerHTML = `<div class="calc-table">${goals.map(([name, kcal, pkg, note]) => {
      const k = r10(kcal), P = Math.round(w * pkg), F = Math.round(w * 0.8), C = Math.max(0, Math.round((k - P * 4 - F * 9) / 4));
      const chosen = pr.goal === name && pr.target_kcal === k;
      return `<div class="calc-row ${name === "Koruma" ? "main" : ""}"><div><b>${name}</b><span class="meta">${note}</span>
        <button type="button" class="goal-btn ${chosen ? "on" : ""}" data-goal="${name}" data-k="${k}" data-p="${P}" data-c="${C}" data-f="${F}">${chosen ? "✓ Hedefin" : "Hedef yap"}</button></div>
        <div class="calc-kcal"><b>${k.toLocaleString("tr-TR")}</b> kcal<span class="meta">P ${P} · K ${C} · Y ${F} g</span></div></div>`;
    }).join("")}</div>
    <p class="hint spaced">${useKatch ? "Katch-McArdle (yağ oranıyla)" : "Mifflin-St Jeor"} · bazal ${r10(bmr).toLocaleString("tr-TR")} kcal · günlük harcama ${r10(tdee).toLocaleString("tr-TR")} kcal.
    Tahmini değerler: 2–3 hafta kilo trendine bakıp gerekirse 100–200 kcal ayarla.</p>`;
}
let calcSaveTimer;
function onCalcInput(ev) {
  computeCalc();
  if (!["c-sex", "c-age", "c-height"].includes(ev.target.id)) return; // kilo/yağ oranı ölçümden gelir, profile yazılmaz
  clearTimeout(calcSaveTimer);
  calcSaveTimer = setTimeout(async () => {
    const age = num($("#c-age").value), height_cm = num($("#c-height").value);
    await save("profile", { ...profile(), id: "profile", sex: $("#c-sex").value || null, height_cm,
      birth_year: age ? new Date().getFullYear() - age : null });
  }, 700);
}

// notes save on their own, keeping the day's macros as they are
async function nutNoteAction(act, i, input) {
  const date = $("#n-date").value;
  const cur = nutRow(date);
  const lines = noteLines(cur?.notes);
  if (act === "note-add") {
    const v = input?.value.trim();
    if (!v) return input?.focus();
    input.value = "";
    lines.push(v);
  } else if (act === "note-edit") {
    const v = prompt("Notu düzenle (silmek için boş bırak):", lines[i]);
    if (v === null) return;
    if (v.trim()) lines[i] = v.trim(); else lines.splice(i, 1);
  } else if (act === "note-del") {
    if (!confirm(`"${lines[i]}" silinsin mi?`)) return;
    lines.splice(i, 1);
  } else return;
  const base = cur || Object.fromEntries(N_FIELDS.map((f) => [f, null]));
  const next = { ...base, id: "n-" + date, date, notes: lines.join("\n") };
  if (hasData(next)) await save("nutrition", next);
  else if (cur) await remove("nutrition", next.id); // last note removed and no numbers: drop the day
  renderNutrition();
  if (act === "note-add") $("#n-notes-box .note-input")?.focus();
}

// ---------- measurements ----------
// pair "Sol X" with "Sağ X" so left-side metrics sit in the left column
function metricGroups() {
  const metrics = [...cache.metrics].sort((a, b) => (a.sort_order ?? 999) - (b.sort_order ?? 999));
  const side = (m) => { const r = m.name.match(/^(sol|sağ)\s+(.+)$/i); return r ? { side: r[1].toLocaleLowerCase("tr"), rest: r[2].toLocaleLowerCase("tr") } : null; };
  const pairs = [], used = new Set();
  for (const m of metrics) {
    const sm = side(m);
    if (!sm || used.has(m.id)) continue;
    const other = metrics.find((o) => !used.has(o.id) && o.id !== m.id && side(o)?.rest === sm.rest && side(o).side !== sm.side);
    if (!other) continue;
    const [left, right] = sm.side === "sol" ? [m, other] : [other, m];
    used.add(left.id).add(right.id);
    const label = sm.rest.charAt(0).toLocaleUpperCase("tr") + sm.rest.slice(1);
    pairs.push({ left, right, label });
  }
  return { singles: metrics.filter((m) => !used.has(m.id)), pairs };
}

function renderMeasure() {
  const date = $("#m-date").value;
  if (typeof renderPhotos === "function") renderPhotos();
  $("#m-date-nav").innerHTML = dateNav("m");
  const lastVal = (mid) => {
    const prev = cache.measurements.filter((m) => m.metric_id === mid && m.date < date).sort((a, b) => b.date.localeCompare(a.date))[0];
    return prev ? `son: ${fmt(prev.value)}` : "";
  };
  const field = (m, label = m.name) => {
    const cur = cache.measurements.find((x) => x.id === `m-${date}-${m.id}`);
    const auto = m.id === NAVY.bf && cur?.source === "navy";
    return `<label>${esc(label)} (${esc(m.unit)})${auto ? ` <span class="tag">Navy</span>` : ""}
      <input type="number" inputmode="decimal" step="0.1" data-metric="${esc(m.id)}" value="${cur?.value ?? ""}" placeholder="${lastVal(m.id)}"></label>`;
  };
  const { singles, pairs } = metricGroups();
  const pr = profile();
  const navyHint = !pr.height_cm || !pr.sex
    ? `<p class="hint">Ayarlar → Profil'e boy ve cinsiyet girersen yağ oranı bel ve boyundan otomatik hesaplanır (Navy yöntemi).</p>`
    : `<p class="hint">Yağ oranını boş bırakırsan belden ve son boyun${pr.sex === "f" ? " ve kalça" : ""} ölçünden otomatik hesaplanır (Navy). Elle yazarsan senin değerin kalır.</p>`;
  $("#m-fields").innerHTML = navyHint +
    `<div class="grid-fields">${singles.map((m) => field(m)).join("")}</div>` +
    (pairs.length ? `<div class="pair-head"><span>Sol</span><span>Sağ</span></div>
      <div class="grid-fields">${pairs.map((pr) => field(pr.left) + field(pr.right)).join("")}</div>` : "");
}
// U.S. Navy body fat (metric form). Men: waist + neck; women also hips. Needs height and sex from the profile.
// Waist must be from that day; neck and hips barely change, so the latest value on or before the day is used.
const NAVY = { waist: "metric-waist", neck: "metric-neck", hips: "metric-hips", bf: "metric-body_fat" };
const profile = () => cache.profile.find((p) => p.id === "profile") || {};
function navyBodyFat(date) {
  const pr = profile();
  const h = pr.height_cm;
  if (!h || !pr.sex) return null;
  const v = (mid) => cache.measurements.find((m) => m.id === `m-${date}-${mid}`)?.value;
  const last = (mid) => cache.measurements.filter((m) => m.metric_id === mid && m.value != null && m.date <= date)
    .sort((a, b) => b.date.localeCompare(a.date))[0]?.value;
  const w = v(NAVY.waist), n = last(NAVY.neck), hp = last(NAVY.hips);
  if (!w || !n) return null;
  let bf;
  if (pr.sex === "m") {
    if (w <= n) return null;
    bf = 495 / (1.0324 - 0.19077 * Math.log10(w - n) + 0.15456 * Math.log10(h)) - 450;
  } else {
    if (!hp || w + hp <= n) return null;
    bf = 495 / (1.29579 - 0.35004 * Math.log10(w + hp - n) + 0.221 * Math.log10(h)) - 450;
  }
  return bf > 2 && bf < 70 ? Math.round(bf * 10) / 10 : null;
}
// keeps an automatic (source "navy") body fat in step with the tape; a value typed by hand is never overwritten
async function applyNavy(date) {
  const id = `m-${date}-${NAVY.bf}`;
  const cur = cache.measurements.find((m) => m.id === id);
  if (cur && cur.source !== "navy") return null;
  const bf = navyBodyFat(date);
  if (bf == null) { if (cur) await remove("measurements", id); return null; }
  if (cur?.value !== bf) await save("measurements", { id, date, metric_id: NAVY.bf, value: bf, source: "navy" });
  return bf;
}
// recomputes every waist day from `from` on: a new neck/hips value carries forward to the later days
async function refreshNavy(from = "") {
  const dates = [...new Set(cache.measurements.filter((m) => m.metric_id === NAVY.waist && m.date >= from).map((m) => m.date))];
  let n = 0;
  for (const d of dates) if ((await applyNavy(d)) != null) n++;
  return n;
}

async function saveMeasure() {
  const date = $("#m-date").value;
  const rows = [];
  for (const input of document.querySelectorAll("#m-fields input")) {
    const id = `m-${date}-${input.dataset.metric}`;
    const v = num(input.value);
    const existing = cache.measurements.find((x) => x.id === id);
    if (v != null && existing?.value !== v) rows.push({ id, date, metric_id: input.dataset.metric, value: v });
    else if (v == null && existing) rows.push({ ...existing, deleted: 1 });
  }
  const n = rows.length;
  await saveMany("measurements", rows);
  await refreshNavy(date);
  const bf = cache.measurements.find((m) => m.id === `m-${date}-${NAVY.bf}` && m.source === "navy")?.value ?? null;
  renderMeasure();
  toast((n ? `${n} ölçü kaydedildi` : "Değişiklik yok") + (bf != null ? ` · yağ oranı ${fmt(bf)}% (Navy)` : ""));
}
async function newMetric() {
  const name = prompt("Ölçü adı (ör. Sağ bilek):");
  if (!name || !name.trim()) return;
  const unit = prompt("Birim:", "cm") || "cm";
  const maxOrder = Math.max(0, ...cache.metrics.map((m) => m.sort_order ?? 0));
  await save("metrics", { id: uid(), name: name.trim(), unit: unit.trim(), sort_order: maxOrder + 1 });
  renderMeasure();
}

// ---------- progress ----------
const RANGES = [["30", "1 ay"], ["90", "3 ay"], ["180", "6 ay"], ["365", "1 yıl"], ["0", "Tümü"], ["custom", "Özel"]];
const rangeKey = () => localStorageGet("range") ?? "90";
// "" start means "since the first record"
function rangeStart() {
  const k = rangeKey();
  if (k === "custom") return localStorageGet("rangeFrom") || shiftDate(today(), -90);
  return Number(k) ? shiftDate(today(), -Number(k)) : "";
}
const rangeEnd = () => (rangeKey() === "custom" ? localStorageGet("rangeTo") || today() : today());
const inRange = (pts) => { const a = rangeStart(), b = rangeEnd(); return pts.filter((p) => p[0] >= a && p[0] <= b); };
const inRangeDate = (d) => d >= rangeStart() && d <= rangeEnd();

// ---------- charts ----------
// round axis steps (1, 2, 5 × 10ⁿ; 25 and 250 too), the finest one that gives at most five lines: 1.800 / 2.000 / 2.200, not 1.799,9
function niceTicks(lo, hi, steps = null) {
  const p = 10 ** Math.floor(Math.log10((hi - lo) / 5 || 1));
  const count = (s) => Math.floor(hi / s + 1e-6) - Math.ceil(lo / s - 1e-6) + 1;
  const list = steps || [1, 2, 2.5, 5, 10, 20].filter((m) => m !== 2.5 || p >= 10).map((m) => m * p);
  const step = list.find((s) => count(s) <= 5) || list[list.length - 1], out = [];
  for (let k = Math.ceil(lo / step - 1e-6); k <= hi / step + 1e-6; k++) out.push(Math.round(k * step * 1e6) / 1e6 || 0);
  return { ticks: out, step };
}
const numTR = (v, dec = 0) => Number(v).toLocaleString("tr-TR", { minimumFractionDigits: 0, maximumFractionDigits: dec });
// x labels: month starts for long ranges, Mondays for short ones; never more than five. The year is written when the range covers two of them
function timeTicks(t0, t1) {
  const days = (t1 - t0) / 86400000, out = [];
  const d = new Date(t0); d.setHours(12, 0, 0, 0);
  if (days > 45) {
    d.setDate(1); if (d.getTime() < t0) d.setMonth(d.getMonth() + 1);
    for (; d.getTime() <= t1; d.setMonth(d.getMonth() + 1)) out.push([d.getTime(), TR_MONTHS[d.getMonth()], d.getFullYear()]);
  } else {
    while (d.getDay() !== 1) d.setDate(d.getDate() + 1);
    for (; d.getTime() <= t1; d.setDate(d.getDate() + 7)) out.push([d.getTime(), `${d.getDate()} ${TR_MONTHS[d.getMonth()]}`, 0]);
  }
  const years = new Set(out.map((o) => o[2])).size > 1;
  const k = Math.ceil(out.length / (years ? 4 : 5)), kept = out.filter((_, i) => i % k === 0);
  return kept.map(([t, l, y], i) => [t, years && y !== kept[i - 1]?.[2] ? `${l} ’${String(y).slice(2)}` : l]);
}
// the smallest height an axis may cover, so that measuring noise (0,1 cm) does not look like a cliff
const MIN_SPAN = { kg: 3, cm: 2, "%": 3 };
// phases as a named strip above the plot
const phaseBands = () => cache.phases.map((p) => ({ from: p.start, to: p.end && p.end < today() ? p.end : today(), cls: p.kind, label: p.name })).sort((a, b) => a.from.localeCompare(b.from));
// series: [{points:[[date, value]], cls, label?, short?, kind: "line" | "points" | "bars", dots?, marks?, gap? (days that break the line), ends? (write the first and last value), best? (date to label)}]
// opts: h, unit, dec, from, to, bands, refs:[{v, label?}] (dashed line, named in the legend), minSpan, fmt, steps (tick steps), invert, idle (text before a tap), read(date), barDays, caption, empty
function lineChart(el, series, opts = {}) {
  const DAY = 86400000;
  const named = series.filter((s) => s.points.length);
  const all = named.flatMap((s) => s.points);
  if (!all.length) { el.innerHTML = `<div class="empty">${opts.empty || "Bu dönemde veri yok."}</div>`; return; }
  const unit = opts.unit || "";
  const dates = [...new Set(all.map((p) => p[0]))].sort();
  const dec = opts.dec ?? (Math.max(...all.map((p) => Math.abs(p[1]))) >= 100 ? 0 : 1);
  const val = opts.fmt || ((v) => `${numTR(v, dec)}${unit}`);
  if (dates.length === 1) {
    el.innerHTML = `<div class="empty">Tek kayıt var: ${fmtDate(dates[0])}. İkincisinden sonra grafik çizilir.</div>`;
    return;
  }
  const T0 = Date.parse(dates[0]), T1 = Date.parse(dates[dates.length - 1]), vs = all.map((p) => p[1]);
  const bars = named.find((s) => s.kind === "bars"), barDays = opts.barDays || 1;
  // the selected period sets the x axis, so a 1-year view really spans a year
  let t0 = Math.min(T0, Date.parse(opts.from || rangeStart() || dates[0])), t1 = Math.max(T1, Date.parse(opts.to || rangeEnd()));
  if (bars) { t0 = T0 - (barDays * DAY) / 2; t1 = Math.max(t1, T1 + (barDays * DAY) / 2); }

  // y axis: fits the data (bars start at zero), never narrower than minSpan
  let lo = Math.min(...vs), hi = Math.max(...vs);
  const grow = Math.max(0, (opts.minSpan || Math.abs(hi) * 0.04 || 1) - (hi - lo)) / 2;
  lo -= grow; hi += grow;
  const refs = [], far = [];
  for (const r of opts.refs || []) {
    const a = Math.min(lo, r.v), b = Math.max(hi, r.v);
    if (b - a <= 2.2 * (hi - lo) || bars) { lo = a; hi = b; refs.push(r); } else far.push(r); // a distant goal would flatten the data: named at the edge instead
  }
  const H = opts.h || 190, bands = (opts.bands || []).map((b) => ({ ...b, a: Math.max(t0, Date.parse(b.from)), z: Math.min(t1, Date.parse(b.to)) })).filter((b) => b.z > b.a);
  const T = bands.length ? 30 : 6, B = 24;
  const room = named.some((s) => s.ends) ? 17 : 8, pad = ((hi - lo) * room) / (H - T - B - 2 * room); // the written values need room above and below the line
  const v0 = bars ? 0 : lo - pad, v1 = hi + pad;
  const { ticks, step } = niceTicks(v0, v1, opts.steps);
  const tickDec = step >= 1 ? (step % 1 ? 1 : 0) : Math.ceil(-Math.log10(step) - 1e-9);
  const labels = ticks.map((v) => (opts.fmt ? opts.fmt(v) : numTR(v, tickDec)));

  // drawn 1:1 with the card, so text keeps its size on every screen
  const CH = 6.7, W = Math.max(300, Math.min(900, Math.round(el.clientWidth) || 354));
  const R = 8, L = 8 + Math.max(...labels.map((l) => l.length)) * CH;
  const x = (t) => L + ((t - t0) / (t1 - t0)) * (W - L - R);
  const y = (v) => { const k = (v - v0) / (v1 - v0); return T + (opts.invert ? k : 1 - k) * (H - T - B); };
  const n1 = (v) => v.toFixed(1);
  const text = (cls, tx, ty, anchor, s) => `<text class="${cls}" x="${n1(tx)}" y="${n1(ty)}" text-anchor="${anchor}">${esc(s)}</text>`;
  const about = named.filter((s) => s.kind !== "points").map((s) => `${s.label || ""} ${fmtDate(s.points[0][0])} ${val(s.points[0][1])}, ${fmtDate(s.points[s.points.length - 1][0])} ${val(s.points[s.points.length - 1][1])}`).join("; ");
  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(about)}">`;

  let used = -1;
  for (const b of bands) {
    const a = x(b.a), z = x(b.z), w = (b.label || "").length * CH;
    svg += `<rect class="phase ${b.cls}" x="${n1(a)}" y="18" width="${n1(Math.max(2, z - a - 1))}" height="4" rx="2"/>`;
    const right = a + w > W - R, s = right ? z - w : a; // the name sits over its strip and is dropped when it would touch the one before it
    if (b.label && s > used + 8) { svg += text("axis", right ? z : a, 12, right ? "end" : "start", b.label); used = s + w; }
  }
  ticks.forEach((v, i) => { svg += `<line class="grid${bars && v === 0 ? " base" : ""}" x1="${n1(L)}" x2="${W - R}" y1="${n1(y(v))}" y2="${n1(y(v))}"/>` + text("axis", L - 6, y(v) + 4, "end", labels[i]); });
  let xEnd = -9;
  for (const [t, l] of timeTicks(t0, t1)) {
    const xx = x(t), half = (l.length * CH) / 2, mid = Math.min(Math.max(xx, L + half - 4), W - half);
    if (mid - half < xEnd + 6) continue;
    xEnd = mid + half;
    svg += `<line class="tick" x1="${n1(xx)}" x2="${n1(xx)}" y1="${H - B}" y2="${H - B + 4}"/>` + text("axis", mid, H - 6, "middle", l);
  }

  const paths = []; // drawn lines in pixels, so labels can step out of their way
  let top = "";
  for (const s of named) {
    const xy = s.points.map((p) => [x(Date.parse(p[0])), y(p[1])]);
    if (s.kind === "bars") {
      const w = Math.max(1.5, Math.min(24, ((W - L - R) / ((t1 - t0) / DAY)) * barDays - 2)), r = Math.min(4, w / 2), y0 = y(0);
      s.points.forEach((p, i) => {
        const [cx, cy] = xy[i], h = Math.max(0, y0 - cy), rr = Math.min(r, h);
        svg += `<path class="bar${i === xy.length - 1 ? " now" : ""}" data-date="${p[0]}" d="M${n1(cx - w / 2)},${n1(y0)}V${n1(cy + rr)}Q${n1(cx - w / 2)},${n1(cy)} ${n1(cx - w / 2 + rr)},${n1(cy)}H${n1(cx + w / 2 - rr)}Q${n1(cx + w / 2)},${n1(cy)} ${n1(cx + w / 2)},${n1(cy + rr)}V${n1(y0)}Z"/>`;
      });
      continue;
    }
    if (s.kind === "points") {
      svg += xy.map(([a, b]) => `<circle class="pt" cx="${n1(a)}" cy="${n1(b)}" r="2.2"/>`).join("");
      if (s.ends) top += `<circle class="dot l1" cx="${n1(xy[xy.length - 1][0])}" cy="${n1(xy[xy.length - 1][1])}" r="4.5"/>`;
      continue;
    }
    // a long gap (no records) breaks the line instead of drawing a straight bridge across it
    let d = "";
    s.points.forEach((p, i) => {
      const jump = i === 0 || (s.gap && Date.parse(p[0]) - Date.parse(s.points[i - 1][0]) > s.gap * DAY);
      d += `${jump ? "M" : "L"}${n1(xy[i][0])},${n1(xy[i][1])}`;
    });
    svg += `<path class="ln ${s.cls}" d="${d}"/>`;
    paths.push(xy);
    // dots only while there is room for them; otherwise they turn the line into a caterpillar
    const roomy = (xy[xy.length - 1][0] - xy[0][0]) / Math.max(1, xy.length - 1) >= 9;
    xy.forEach(([a, b], i) => {
      const m = s.marks?.has(s.points[i][0]) || s.points[i][0] === s.best, end = s.ends && i === xy.length - 1;
      if ((s.dots && roomy) || m || end) top += `<circle class="dot ${s.cls}" cx="${n1(a)}" cy="${n1(b)}" r="${m || end ? 4.5 : 3}"/>`;
    });
  }
  const boxes = [];
  const free = (b) => boxes.every((o) => b[2] < o[0] || b[0] > o[2] || b[3] < o[1] || b[1] > o[3]) && refs.every((q) => y(q.v) < b[1] || y(q.v) > b[3]);
  for (const r of refs) {
    const ry = y(r.v);
    svg += `<line class="ref" x1="${n1(L)}" x2="${W - R}" y1="${n1(ry)}" y2="${n1(ry)}"/>`;
  }
  for (const r of far) { const up = (r.v > hi) !== !!opts.invert; top += text("lbl ref-t", L + 4, up ? T + 2 : H - B - 6, "start", `${r.label} ${up ? "↑" : "↓"}`); }
  // values written on the chart: first, last and (if asked) the best one; each goes to the side where the line is not
  const write = (px, py, s, anchor, must, side) => {
    const w = s.length * 7.2, a = anchor === "start" ? px - 3 : anchor === "end" ? px + 3 - w : Math.min(Math.max(px - w / 2, L), W - R - w), z = a + w;
    const ys = [py];
    for (const xy of paths) xy.forEach(([qx, qy], i) => {
      if (qx >= a - 2 && qx <= z + 2) ys.push(qy);
      const o = xy[i - 1]; // the segment may cross the label between two points
      if (o) for (const e of [a, z]) if (o[0] < e && qx > e) ys.push(o[1] + ((qy - o[1]) * (e - o[0])) / (qx - o[0]));
    });
    const up = Math.min(...ys) - 9, down = Math.max(...ys) + 18, spots = (side ? [side > 0 ? up : down] : [up, down]).sort((p, q) => Math.abs(p - py) - Math.abs(q - py)).filter((v) => v - 10 >= (bands.length ? 24 : 0) && v <= H - B - 2);
    const at = spots.find((v) => free([a, v - 11, z, v + 2])) ?? (must ? spots[0] : null);
    if (at == null) return false;
    boxes.push([a, at - 11, z, at + 2]);
    top += text("lbl", a, at, "start", s);
    return true;
  };
  for (const s of named) {
    if (!s.ends) continue;
    const f = s.points[0], l = s.points[s.points.length - 1], at = (p) => [x(Date.parse(p[0])), y(p[1])];
    const b = s.best && s.points.find((p) => p[0] === s.best);
    const before = top, n = boxes.length;
    if (b && b !== f && b !== l) write(...at(b), val(b[1]), "middle", false);
    // with two lines the upper one is labelled above and the lower one below, so a value can never be read off the wrong line
    const o = named.find((q) => q !== s && q.ends), side = (p, q) => (!o ? 0 : (p[1] >= q[1]) !== !!opts.invert ? 1 : -1);
    const sideL = o && side(l, o.points[o.points.length - 1]);
    if (!write(...at(l), val(l[1]), "end", false, sideL) && !o) { top = before; boxes.length = n; write(...at(l), val(l[1]), "end", true); } // no room for both: the last value stays, the best one is in the rows below
    write(...at(f), val(f[1]), "start", false, o && side(f, o.points[0]));
  }
  svg += top + `<line class="cross" x1="0" x2="0" y1="${T}" y2="${H - B}" visibility="hidden"/><g class="cross-dots"></g>` +
    `<rect class="hit" x="${n1(L)}" y="0" width="${n1(W - L - R)}" height="${H}"/></svg>`;
  const legend = named.filter((s) => s.label);
  let foot = "";
  const lines = refs.filter((r) => r.label).map((r) => `<span><i class="sw avg"></i>${esc(r.label)}</span>`).join("");
  if (legend.length > 1 || lines) foot += `<div class="legend">${(legend.length > 1 ? legend : []).map((s) => `<span><i class="sw ${s.cls}${s.kind === "points" ? " pt" : ""}"></i>${esc(s.label)}</span>`).join("")}${lines}</div>`;
  if (opts.caption) foot += `<p class="hint">${opts.caption}</p>`;
  el.innerHTML = `<p class="chart-read" aria-live="polite"></p>` + svg + foot;

  // reading line above the chart: a short summary, or the day under the finger
  const read = el.querySelector(".chart-read"), svgEl = el.querySelector("svg");
  const show = (date) => {
    if (opts.read) { read.innerHTML = opts.read(date); return; }
    const parts = named.map((s) => { const p = s.points.find((q) => q[0] === date); return p ? `${s.short ?? s.label ?? ""} <b>${val(p[1])}</b>` : ""; }).filter(Boolean);
    read.innerHTML = `<span>${dayLabel(date)}</span> ${parts.join(" · ")}`;
  };
  const rest = () => { if (opts.idle) read.innerHTML = opts.idle; else show(dates[dates.length - 1]); };
  rest();
  const cross = svgEl.querySelector(".cross"), dotsG = svgEl.querySelector(".cross-dots");
  const pick = (ev) => {
    const r = svgEl.getBoundingClientRect(), px = ((ev.clientX - r.left) / r.width) * W;
    const tt = t0 + ((px - L) / (W - L - R)) * (t1 - t0);
    let best = null;
    for (const dd of dates) if (best == null || Math.abs(Date.parse(dd) - tt) < Math.abs(Date.parse(best) - tt)) best = dd;
    if (bars) { svgEl.classList.add("picking"); svgEl.querySelectorAll(".bar").forEach((b) => b.classList.toggle("on", b.dataset.date === best)); }
    else {
      const bx = n1(x(Date.parse(best)));
      cross.setAttribute("x1", bx); cross.setAttribute("x2", bx); cross.setAttribute("visibility", "visible");
      dotsG.innerHTML = named.map((s) => { const p = s.points.find((q) => q[0] === best); return p ? `<circle class="dot hl ${s.kind === "points" ? "day" : s.cls}" cx="${bx}" cy="${n1(y(p[1]))}" r="5"/>` : ""; }).join("");
    }
    show(best);
  };
  const hit = svgEl.querySelector(".hit");
  hit.addEventListener("pointerdown", (ev) => { hit.setPointerCapture?.(ev.pointerId); pick(ev); });
  hit.addEventListener("pointermove", (ev) => { if (ev.buttons || ev.pointerType === "mouse") pick(ev); });
  svgEl.addEventListener("pointerleave", (ev) => { if (ev.pointerType !== "mouse") return; // on a phone the reading stays until the next tap
    cross.setAttribute("visibility", "hidden"); dotsG.innerHTML = ""; svgEl.classList.remove("picking"); rest(); });
}

// trailing 7-day average for each point
const movingAvg = (pts) => pts.map(([d]) => {
  const t = Date.parse(d);
  const win = pts.filter(([d2]) => { const t2 = Date.parse(d2); return t2 <= t && t2 > t - 7 * 86400000; });
  return [d, win.reduce((a, p) => a + p[1], 0) / win.length];
});
// calendar weeks (Mon–Sun): [[the week's Thursday, average, days with a record]]
function weeklyAvg(pts) {
  const by = {};
  for (const [d, v] of pts) { const mon = shiftDate(d, -((new Date(d + "T12:00").getDay() + 6) % 7)); (by[mon] ||= []).push(v); }
  return Object.keys(by).sort().map((m) => [shiftDate(m, 3), by[m].reduce((a, v) => a + v, 0) / by[m].length, by[m].length]);
}
const weekLabel = (thu) => (shiftDate(thu, 3) >= today() ? "Bu hafta" : `${fmtDate(shiftDate(thu, -3))} – ${fmtDate(shiftDate(thu, 3))}`);
const spanDays = (pts) => (Date.parse(rangeEnd()) - Date.parse(rangeStart() || pts[0]?.[0] || rangeEnd())) / 86400000;
const change = (pts) => {
  if (pts.length < 2) return "";
  const d = Math.round((pts[pts.length - 1][1] - pts[0][1]) * 10) / 10;
  return `${d > 0 ? "+" : ""}${fmt(d)}`;
};

function renderProgress() {
  $("#p-range").innerHTML = RANGES.map(([v, l]) => `<button type="button" data-range="${v}" class="${rangeKey() === v ? "active" : ""}">${l}</button>`).join("");
  const custom = rangeKey() === "custom";
  $("#p-range-custom").classList.toggle("hidden", !custom);
  if (custom) { $("#p-from").value = rangeStart(); $("#p-to").value = rangeEnd(); $("#p-from").max = $("#p-to").max = today(); }
  card("#p-hero", renderHero);
  card("#p-cal", renderCalendar);
  if (typeof renderWeek === "function") { card("#p-week", renderWeek); card("#p-goals", renderGoals); card("#p-phases", renderPhases); card("#p-lift", renderLift); }
  card("#p-summary", renderSummary);
  card("#p-body", renderBodyComp);
  card("#p-badges", renderBadges);
  card("#p-metric-chart", renderMetricCharts); // toggle chips, one small chart per selected metric (units and scales differ)
  card("#p-steps-chart", renderStepsChart);
  card("#p-sleep-chart", renderSleepChart);
  card("#p-kcal-chart", renderKcalChart);
}
// one failing card must not blank the ones below it
function card(sel, render) {
  try { render(); } catch (e) {
    console.error(sel, e);
    $(sel).innerHTML = `<p class="hint">Bu kart açılamadı: ${esc(e.message)}</p>`;
  }
}
// one value per day over the selected period; long periods are read week by week
function renderDaily(el, field, { unit, dec = 0, weekly, bars, minSpan, refs, bands, empty }) {
  const all = cache.nutrition.filter((n) => n[field] != null).sort((a, b) => a.date.localeCompare(b.date)).map((n) => [n.date, n[field]]);
  const pts = inRange(all);
  if (!pts.length) { el.innerHTML = `<div class="empty">${all.length ? "Bu dönemde veri yok." : empty}</div>`; return; }
  const avg = Number((pts.reduce((a, p) => a + p[1], 0) / pts.length).toFixed(dec)), byWeek = spanDays(pts) > weekly;
  const head = `<div class="mini-head"><span>${bars ? `<i class="sw avg"></i>` : ""}Günde ortalama</span><span><b>${numTR(avg, dec)} ${unit}</b> <em>${pts.length} gün</em></span></div>`;
  el.innerHTML = head + `<div class="chart"></div>`;
  const wk = weeklyAvg(pts), info = Object.fromEntries(wk.map((w) => [w[0], w]));
  const kind = bars ? "bars" : "line";
  const series = byWeek ? [{ points: wk, cls: "l1", kind, dots: true, gap: 14, ends: !bars, label: "Haftalık ortalama" }]
    : bars ? [{ points: pts, cls: "l1", kind, label: "Günlük", short: "" }]
    : [{ points: pts, cls: "l2", kind: "points", label: "Günlük", short: "" }, { points: inRange(movingAvg(all)), cls: "l1", label: "7 günlük ortalama", short: "7 gün ort.", gap: 7, ends: true }];
  lineChart(el.querySelector(".chart"), series, { dec: byWeek ? dec : dec && 2, unit: ` ${unit}`, minSpan, bands, barDays: byWeek ? 7 : 1,
    refs: refs || [{ v: avg }],
    read: byWeek ? (d) => `<span>${weekLabel(d)}</span> günde <b>${numTR(info[d][1], dec)} ${unit}</b> (${info[d][2]} gün)` : null,
    caption: byWeek ? `Her ${bars ? "sütun" : "nokta"} bir haftanın günlük ortalaması.` : "" });
}
function renderStepsChart() {
  renderDaily($("#p-steps-chart"), "steps", { unit: "adım", weekly: 45, bars: true, empty: "Henüz adım girilmemiş. Günlük sekmesinden girebilirsin." });
}
function renderSleepChart() {
  renderDaily($("#p-sleep-chart"), "sleep_h", { unit: "sa", dec: 1, weekly: 45, bars: true, empty: "Henüz uyku girilmemiş. Günlük sekmesinden girebilirsin." });
}
function renderKcalChart() {
  const goal = profile().target_kcal;
  renderDaily($("#p-kcal-chart"), "kcal", { unit: "kcal", weekly: 120, minSpan: 600, bands: phaseBands(), refs: goal ? [{ v: goal, label: `Bugünkü hedef ${numTR(goal)}` }] : [], empty: "Henüz kalori girilmemiş. Günlük sekmesinden girebilirsin." });
}

const LEAN = "calc-lean";
function metricItems() {
  const has = new Set(cache.measurements.filter((m) => m.value != null).map((m) => m.metric_id));
  const g = metricGroups();
  const singles = g.singles.filter((m) => has.has(m.id)).map((m) => ({ key: m.id, label: m.name, unit: m.unit, ids: [m.id] }));
  // lean mass is not measured but calculated, so it has no row in metrics; it sits right after body fat
  if (bodyCompSeries().lean.length) singles.splice(singles.findIndex((i) => i.key === "metric-body_fat") + 1 || singles.length, 0,
    { key: LEAN, label: "Yağsız kütle", unit: "kg", ids: [LEAN], note: "Kilo ve yağ oranından hesaplanır. Tek ölçüm oynaktır, eğilime bak." });
  return [
    ...singles,
    ...g.pairs.filter((pr) => has.has(pr.left.id) || has.has(pr.right.id))
      .map((pr) => ({ key: `pair:${pr.left.id}|${pr.right.id}`, label: pr.label, unit: pr.left.unit, ids: [pr.left.id, pr.right.id], pair: true })),
  ];
}
function metricSelection(items) {
  let sel;
  try { sel = JSON.parse(localStorageGet("metricSel") || "null"); } catch { sel = null; }
  if (sel === "all") return items.map((i) => i.key);
  sel = (sel || []).filter((k) => items.some((i) => i.key === k));
  if (!sel.length && items.length) {
    // nothing chosen yet: start with the most recently measured metric
    const latest = [...cache.measurements].filter((m) => m.value != null).sort((a, b) => b.date.localeCompare(a.date) || b.updated_at - a.updated_at)[0];
    const it = items.find((i) => i.ids.includes(latest?.metric_id)) || items[0];
    sel = [it.key];
  }
  return sel;
}
function renderMetricCharts() {
  const items = metricItems();
  const sel = metricSelection(items);
  const all = items.length && sel.length === items.length;
  $("#p-metric-chips").innerHTML = items.length
    ? `<button type="button" class="chip all ${all ? "on" : ""}" data-chip="__all" aria-pressed="${all}">Hepsi</button>` +
      items.map((i) => { const on = sel.includes(i.key); return `<button type="button" class="chip ${on ? "on" : ""}" data-chip="${esc(i.key)}" aria-pressed="${on}">${esc(i.label)}</button>`; }).join("")
    : "";
  const el = $("#p-metric-chart");
  if (!items.length) { el.innerHTML = `<div class="empty">Henüz ölçü girilmemiş. Ölçüler sekmesinden ilk ölçünü gir.</div>`; return; }
  const [mFrom, mTo] = crDates();
  const every = (mid) => mid === LEAN ? bodyCompSeries().lean : cache.measurements.filter((m) => m.metric_id === mid && m.value != null).sort((a, b) => a.date.localeCompare(b.date)).map((m) => [m.date, m.value]);
  const cut = (pts) => pts.filter((p) => p[0] >= mFrom && p[0] <= mTo);
  const chosen = items.filter((i) => sel.includes(i.key));
  // each metric gets its own small chart and its own scale: kilo and bel never share an axis
  el.innerHTML = chosen.map((_, n) => `<div class="mini" id="p-mini-${n}"></div>`).join("");
  chosen.forEach((it, n) => {
    const box = $(`#p-mini-${n}`), unit = it.unit ? ` ${it.unit}`.replace(" %", "%") : "", weight = it.ids[0] === "metric-weight";
    const last = (p) => (p.length ? `<b>${numTR(p[p.length - 1][1], 1)}${unit}</b>` : "–");
    const diff = (p) => { if (p.length < 2) return ""; const d = Math.round((p[p.length - 1][1] - p[0][1]) * 10) / 10; return ` <em>${signTR(d)}${unit === "%" ? " puan" : unit}</em>`; };
    const pts = it.ids.map((id) => cut(every(id)));
    const goal = cache.goals.find((g) => g.kind === "metric" && g.metric_id === it.ids[0] && g.target != null);
    let series, head, idle = "";
    if (it.pair) {
      series = [{ points: pts[0], cls: "p1", short: "Sol", dots: true, ends: true }, { points: pts[1], cls: "p2", short: "Sağ", dots: true, ends: true }];
      head = pts.map((p, i) => `<i class="sw p${i + 1}"></i>${i ? "Sağ" : "Sol"} ${last(p)}`).join(" ");
    } else {
      head = last(pts[0]) + diff(pts[0]);
      if (pts[0].length > 1) idle = `${fmtDate(pts[0][0][0])} – ${fmtDate(pts[0][pts[0].length - 1][0])} · ${pts[0].length} ölçüm`;
      // daily weight swings with water and food, so the line is the average and the scale readings are dots
      series = weight ? weightSeries(every(it.ids[0]), cut) : [{ points: pts[0], cls: "l1", short: "", label: it.label, dots: true, ends: true }];
    }
    box.innerHTML = `<div class="mini-head"><span>${esc(it.label)}</span><span>${head}</span></div><div class="chart"></div>`;
    lineChart(box.querySelector(".chart"), series, { h: weight || it.key === LEAN ? 200 : 160, unit, dec: 1, idle, minSpan: MIN_SPAN[it.unit], bands: weight || it.key === LEAN ? phaseBands() : null, caption: it.note,
      refs: goal ? [{ v: goal.target, label: `Hedef ${numTR(goal.target, 1)}${unit}` }] : [] });
  });
}
const signTR = (d) => (d > 0 ? "+" : d < 0 ? "−" : "±") + numTR(Math.abs(d), 1);
const weightSeries = (all, cut) => [{ points: cut(movingAvg(all)), cls: "l1", label: "7 günlük ortalama", short: "7 gün ort." }, { points: cut(all), cls: "l2", kind: "points", label: "Tartı", short: "Tartı", ends: true }];
function toggleMetricChip(key) {
  const items = metricItems();
  let sel = metricSelection(items);
  if (key === "__all") sel = sel.length === items.length ? [sel[0]] : "all";
  else if (sel.includes(key)) sel = sel.length > 1 ? sel.filter((k) => k !== key) : sel; // keep at least one
  else sel = [...sel, key];
  localStorageSet("metricSel", JSON.stringify(Array.isArray(sel) && sel.length === items.length ? "all" : sel));
  renderMetricCharts();
}

// ---------- coaching: suggestions, records, next exercise ----------
const suggestionsOn = () => profile().suggest !== 0;
const incrementFor = (ex) => (/dumbbell|\bdb\b|kettlebell/i.test(ex?.name || "") ? 2.5 : 5); // barbell, machine & cable 5; dumbbell & kettlebell 2.5
// every session of an exercise, oldest first
const sessionsAsc = (exId) => memoized("asc:" + exId, () => {
  const by = setIndex()[exId] || {};
  return Object.keys(by).sort().map((date) => {
    const sets = by[date];
    return { date, sets, top: Math.max(0, ...sets.map((x) => x.weight_kg || 0)), vol: sets.reduce((t, x) => t + (x.weight_kg || 0) * (x.reps || 0), 0),
      best: Math.max(0, ...sets.map((x) => e1rm(x.weight_kg, x.reps, x.rir) || 0)) };
  });
});
// double progression: all target sets at the top of the range → add weight; below the range → hold; 3 falling sessions → fatigue
function suggestion(exId, it, beforeDate) {
  if (!it?.rep_max || !it.rep_min) return null;
  const hist = sessionsAsc(exId).filter((x) => x.date < beforeDate);
  if (!hist.length) return null;
  const last = hist[hist.length - 1];
  const n = it.target_sets || last.sets.length;
  const work = last.sets.slice(0, n);
  const w = Math.max(0, ...work.map((x) => x.weight_kg || 0));
  if (!w) return null;
  const inc = incrementFor(cache.exercises.find((e) => e.id === exId));
  const b = hist.map((x) => x.best), k = b.length;
  if (k >= 4 && b[k - 1] < b[k - 2] && b[k - 2] < b[k - 3] && b[k - 3] < b[k - 4]) {
    return { kind: "warn", kg: w, reps: it.rep_min, text: "Son 3 seansta performans üst üste düştü. Uyku, beslenme ve toparlanmaya bak; gerekirse bir hafta yükü azalt (deload)." };
  }
  if (work.length >= n && work.every((x) => x.reps >= it.rep_max && (x.weight_kg || 0) >= w)) {
    return { kind: "up", kg: w + inc, reps: it.rep_min, text: `Öneri: ${fmt(w + inc)} kg × ${it.rep_min}. Geçen sefer ${n} sette ${it.rep_max} tekrara ulaştın (+${fmt(inc)} kg).` };
  }
  if (work.some((x) => x.reps < it.rep_min)) {
    return { kind: "hold", kg: w, reps: it.rep_min, text: `Öneri: ${fmt(w)} kg'da kal, bütün setlerde ${it.rep_min} tekrara ulaşmayı hedefle.` };
  }
  const reps = Math.min(it.rep_max, (work[0]?.reps || it.rep_min) + 1);
  return { kind: "reps", kg: w, reps, text: `Öneri: ${fmt(w)} kg, geçen seferden bir tekrar fazlası (hedef ${it.rep_max} tekrar).` };
}
// set id → description for sets that beat everything before them (heaviest weight, or more reps at that weight or heavier)
const personalRecords = () => memoized("records", () => {
  const wmap = workoutById();
  const byEx = {};
  for (const s of cache.sets) { const w = wmap[s.workout_id]; if (w && s.reps) (byEx[s.exercise_id] ||= []).push({ ...s, date: w.date }); }
  const out = new Map();
  for (const list of Object.values(byEx)) {
    list.sort((a, b) => a.date.localeCompare(b.date) || (a.created_at || 0) - (b.created_at || 0) || a.set_no - b.set_no);
    const firstDate = list[0].date;
    const seen = []; // [kg, reps]
    for (const s of list) {
      const kg = s.weight_kg || 0;
      if (s.date !== firstDate) { // the very first session sets the baseline, it is not a record
        const maxKg = Math.max(0, ...seen.map((x) => x[0]));
        const bestRepsHere = Math.max(0, ...seen.filter((x) => x[0] >= kg).map((x) => x[1]));
        if (kg > maxKg) out.set(s.id, `${fmt(kg)} kg (en ağır)`);
        else if (s.reps > bestRepsHere) out.set(s.id, `${fmt(kg)} kg × ${s.reps} (en çok tekrar)`);
      }
      seen.push([kg, s.reps]);
    }
  }
  return out;
});
// after the target sets are done, point to the next unfinished exercise of the day
function nextCard(it, doneCount) {
  if (!W.dayId || !it?.target_sets || doneCount < it.target_sets || W.editingSetId) return "";
  const items = dayItems(W.dayId);
  const idx = items.findIndex((x) => x.id === it.id);
  const unfinished = (x) => setsFor(x.exercise_id, W.date).length < (x.target_sets || 1);
  const next = items.slice(idx + 1).find(unfinished) || items.slice(0, idx).find(unfinished);
  const exName = (id) => esc(cache.exercises.find((e) => e.id === id)?.name || "");
  return `<div class="card next-card"><div><b>Hedef setler tamam ✓</b>
    <span class="meta">${next ? "Sıradaki hareket" : "Günün bütün hareketleri tamam 🎉"}</span></div>
    ${next ? `<button type="button" class="next-btn" data-act="open-ex" data-id="${esc(next.exercise_id)}">${exName(next.exercise_id)} ›</button>` : ""}</div>`;
}

// ---------- İlerleme: calendar of the last two months ----------
// state of a date: null (no training), "done" (every program exercise reached its target sets) or "part"
// ---------- program history ----------
// A program item counts for a date only while it was in the program: from when it was added (or, for older rows
// without created_at, the first time the exercise was logged) until it was removed (soft delete keeps the time).
const localDate = (ms) => { const d = new Date(ms); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const firstLoggedDates = () => memoized("first", () => {
  const first = {};
  for (const [ex, byDate] of Object.entries(setIndex())) first[ex] = Object.keys(byDate).sort()[0];
  return first;
});
function planItemsOn(dayId, date, first = firstLoggedDates()) {
  if (!dayId) return [];
  return (cache.dayItemsAll || []).filter((it) => {
    if (it.day_id !== dayId) return false;
    const from = it.created_at ? localDate(it.created_at) : first[it.exercise_id] || (it.updated_at > 1e12 ? localDate(it.updated_at) : null);
    if (from && date < from) return false;
    if (it.deleted) return it.updated_at > 1e12 && date < localDate(it.updated_at);
    return true;
  });
}

function dayStatus(date) {
  const w = workoutById()[workoutId(date)], logged = setsOn(date);
  if (!w || !logged.length) return null;
  const items = planItemsOn(w.day_id, date);
  const missing = items.filter((it) => setsFor(it.exercise_id, date).length < (it.target_sets || 1));
  const done = logged.length;
  const target = items.reduce((a, it) => a + (it.target_sets || 0), 0);
  return { state: missing.length ? "part" : "done", dayName: cache.days.find((d) => d.id === w.day_id)?.name || "", done, target,
    missing: missing.map((it) => cache.exercises.find((e) => e.id === it.exercise_id)?.name).filter(Boolean) };
}
function monthGrid(y, m) {
  const first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
  const lead = (first.getDay() + 6) % 7; // weeks start on Monday
  const iso = (d) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  let cells = "";
  for (let i = 0; i < lead; i++) cells += `<span></span>`;
  for (let d = 1; d <= days; d++) {
    const ds = iso(d), st = ds <= today() ? dayStatus(ds) : null;
    cells += `<button type="button" class="cal-d ${st ? st.state : ""} ${ds === today() ? "today" : ""} ${ds > today() ? "future" : ""}" data-cal="${ds}">${d}</button>`;
  }
  const months = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  return `<div class="cal-m"><b>${months[m]}${String(y) !== today().slice(0, 4) ? ` ${y}` : ""}</b><div class="cal-g">${["P", "S", "Ç", "P", "C", "C", "P"].map((x) => `<i>${x}</i>`).join("")}${cells}</div></div>`;
}
let calBack = 0; // how many months the calendar is moved back from today
function renderCalendar() {
  const [y, m] = today().split("-").map(Number);
  const at = (back) => { const d = new Date(y, m - 1 - back, 1); return [d.getFullYear(), d.getMonth()]; };
  const [fy, fm] = (Object.keys(setsByDate()).sort()[0] || today()).split("-").map(Number);
  const maxBack = Math.max(0, (y - fy) * 12 + (m - fm) - 1); // stop when the first logged month is on screen
  calBack = Math.max(0, Math.min(calBack, maxBack));
  $("#p-cal").innerHTML = `<div class="date-nav cal-nav"><button type="button" class="step" data-cal-move="2" aria-label="Önceki aylar" ${calBack >= maxBack ? "disabled" : ""}>‹</button>
      ${calBack ? `<button type="button" class="step today-btn" data-cal-move="0">Bugüne dön</button>` : ""}
      <button type="button" class="step" data-cal-move="-2" aria-label="Sonraki aylar" ${calBack ? "" : "disabled"}>›</button></div>
    <div class="cal">${monthGrid(...at(calBack + 1))}${monthGrid(...at(calBack))}</div>
    <div class="cal-legend"><span><i class="done"></i>tamamlandı</span><span><i class="part"></i>eksik kaldı</span></div>
    <p class="hint cal-info" id="p-cal-info">Bir güne dokun, o günün özetini gör.</p>`;
}
function onCalendarClick(ev) {
  const move = ev.target.closest("[data-cal-move]");
  if (move) { const k = Number(move.dataset.calMove); calBack = k ? calBack + k : 0; return renderCalendar(); }
  const b = ev.target.closest("[data-cal]");
  if (!b) return;
  document.querySelectorAll(".cal-d.sel").forEach((x) => x.classList.remove("sel"));
  b.classList.add("sel");
  const d = b.dataset.cal, st = dayStatus(d);
  $("#p-cal-info").textContent = !st ? `${weekday(d)}, ${fmtDate(d)} · antrenman yok`
    : `${weekday(d)}, ${fmtDate(d)}${st.dayName ? " · " + st.dayName : ""} · ${st.done}${st.target ? "/" + st.target : ""} set` +
      (st.missing.length ? ` · eksik: ${st.missing.join(", ")}` : " · tamamlandı ✓");
}

// ---------- İlerleme: summary for the chosen period ----------
function workoutDatesInRange() {
  const wmap = workoutById();
  const dates = new Map(); // date → day_id
  for (const s of cache.sets) { const w = wmap[s.workout_id]; if (w && inRangeDate(w.date)) dates.set(w.date, w.day_id); }
  return dates;
}
const SUM_OPEN = { v: false }; // muscle-group list folded by default, remembered while the app is open
function renderSummary() {
  const dates = workoutDatesInRange();
  const box = $("#p-summary");
  if (!dates.size) { $("#p-summary-title").textContent = "Özet"; box.innerHTML = `<p class="hint">Bu dönemde antrenman kaydı yok.</p>`; return; }
  const first = [...dates.keys()].sort()[0];
  // preset ranges start at the first session (no empty lead-in); a custom range keeps the dates you picked
  const from = rangeKey() === "custom" || rangeStart() > first ? rangeStart() : first, to = rangeEnd();
  const days = Math.round((Date.parse(to) - Date.parse(from)) / 86400000) + 1;
  const weeks = days / 7;
  $("#p-summary-title").textContent = `Özet · ${fmtDate(from)} – ${fmtDate(to)}`;
  const wmap = workoutById(), exMap = exerciseById(), firstEver = firstLoggedDates();
  const lastEver = {};
  for (const s of cache.sets) { const d = wmap[s.workout_id]?.date; if (d && (!lastEver[s.exercise_id] || d > lastEver[s.exercise_id])) lastEver[s.exercise_id] = d; }
  const inProgram = new Set(cache.day_exercises.filter((it) => cache.days.some((d) => d.id === it.day_id)).map((it) => it.exercise_id));
  const done = {}, planned = {};
  const detail = {}; // group → exercise → { done, target, dates }
  const row = (g, ex) => ((detail[g] ||= {})[ex] ||= { done: 0, target: 0, dates: {} });
  let sets = 0, vol = 0;
  for (const s of cache.sets) {
    const w = wmap[s.workout_id];
    if (!w || !dates.has(w.date)) continue;
    const g = exMap[s.exercise_id]?.muscle_group || "Diğer";
    done[g] = (done[g] || 0) + 1; sets++; vol += (s.weight_kg || 0) * (s.reps || 0);
    const r = row(g, s.exercise_id); r.done++; r.dates[w.date] = (r.dates[w.date] || 0) + 1;
  }
  // target sets: only the exercises that were in the program on each trained day
  for (const [date, dayId] of dates) {
    for (const it of planItemsOn(dayId, date, firstEver)) {
      const g = exMap[it.exercise_id]?.muscle_group || "Diğer";
      planned[g] = (planned[g] || 0) + (it.target_sets || 0);
      const r = row(g, it.exercise_id); r.target += it.target_sets || 0; (r.planDates ||= []).push(date);
    }
  }
  const perWeek = (n) => (weeks >= 1 ? Math.round((n / weeks) * 10) / 10 : n);
  const breakdown = (g) => Object.entries(detail[g] || {}).sort((a, b) => b[1].done - a[1].done).map(([ex, r]) => {
    const name = esc(exMap[ex]?.name || "?");
    const sessions = Object.keys(r.dates).length;
    const notes = [];
    if (firstEver[ex] && firstEver[ex] >= from) notes.push(`yeni · ilk kez ${fmtDate(firstEver[ex])}`);
    if (lastEver[ex] && !inProgram.has(ex) && Date.parse(to) - Date.parse(lastEver[ex]) > 14 * 86400000) notes.push(`bırakıldı · son ${fmtDate(lastEver[ex])}`);
    else if (!r.target && r.done) notes.push("programın dışında");
    const missed = (r.planDates || []).filter((d) => !r.dates[d]).length;
    if (missed) notes.push(`${missed} gün atlandı`);
    const info = [sessions ? `${sessions} gün, ${r.done} set` : "hiç yapılmadı", ...notes].join(" · ");
    return `<div class="bd-row"><span><b>${name}</b><small>${info}</small></span><span>${r.target ? `${r.done} / ${r.target}` : r.done}</span></div>`;
  }).join("");
  const prs = [...personalRecords().keys()].filter((id) => dates.has(wmap[setById()[id]?.workout_id]?.date)).length;
  const order = (g) => MUSCLE_GROUPS.indexOf(g) + 1 || 99;
  const groups = [...new Set([...Object.keys(done), ...Object.keys(planned)])].sort((a, b) => order(a) - order(b));
  const nut = cache.nutrition.filter((n) => inRangeDate(n.date));
  const avg = (f, k = 1) => { const v = nut.filter((n) => n[f] != null).map((n) => n[f]); return v.length ? Math.round((v.reduce((a, b) => a + b, 0) / v.length) * k) / k : null; };
  const kcal = avg("kcal"), prot = avg("protein_g"), steps = avg("steps"), slept = avg("sleep_h", 10);
  const ton = vol / 1000;
  const food = [kcal && `${kcal.toLocaleString("tr-TR")} kcal`, prot && `${prot} g protein`, steps && `${steps.toLocaleString("tr-TR")} adım`, slept && `${numTR(slept, 1)} sa uyku`].filter(Boolean);
  box.innerHTML = `
    <div class="stats">
      <div><b>${dates.size}</b><span>antrenman</span></div>
      <div><b>${sets}</b><span>set</span></div>
      <div><b>${prs}</b><span>rekor</span></div>
      <div><b>${ton >= 10 ? Math.round(ton) : fmt(Math.round(ton * 10) / 10)}</b><span>ton</span></div>
    </div>
    <p class="sum-line">${days} günlük dönem.${weeks >= 2 ? ` Haftada ortalama <b>${fmt(dates.size / weeks)}</b> antrenman.` : ""}</p>
    <details class="sum-groups" ${SUM_OPEN.v ? "open" : ""}><summary><b>Kas grubu başına set</b><span>${groups.length} kas grubu</span></summary>
    <p class="hint">Sağda: haftada ortalama kaç set yaptığın. Çubuk: programdaki hedefin ne kadarını yaptığın; her gün o günkü
      programına göre sayılır, sonradan eklenen ya da çıkarılan hareket eski günleri değiştirmez. Satıra dokun, hareketleri gör.</p>
    ${groups.map((g) => {
      const d = done[g] || 0, pl = planned[g] || 0;
      const pct = pl ? Math.round((d / pl) * 100) : null;
      const bar = pl ? `<span class="bar"><i class="${pct >= 80 ? "ok" : pct >= 50 ? "low" : "over"}" style-w="${Math.min(100, pct)}"></i></span>` : `<span class="bar-note">hedef yok</span>`;
      return `<details class="bd"><summary class="bar-row"><span class="bar-label">${esc(g)}<small>toplam ${d} set</small></span>${bar}<span class="bar-val">${fmt(perWeek(d)).replace(".", ",")}/hf<small>${pl ? `hedef %${pct}` : "&nbsp;"}</small></span></summary>${breakdown(g)}</details>`;
    }).join("")}</details>
    ${food.length ? `<p class="sum-line spaced">Günlük ortalama: ${food.join(" · ")}.</p>` : ""}`;
  box.querySelector(".sum-groups")?.addEventListener("toggle", (e) => { SUM_OPEN.v = e.target.open; });
  // widths via CSSOM so the strict CSP (no inline styles) holds
  box.querySelectorAll("[style-w]").forEach((el) => { el.style.width = el.getAttribute("style-w") + "%"; });
}

// ---------- İlerleme: body composition ----------
// pairs each weight with a body fat reading from the same day (or up to 3 days away)
function bodyCompSeries() {
  const ser = (mid) => cache.measurements.filter((m) => m.metric_id === mid && m.value != null).sort((a, b) => a.date.localeCompare(b.date)).map((m) => [m.date, m.value]);
  const weight = ser("metric-weight"), bf = ser("metric-body_fat");
  const near = (d) => {
    let best = null;
    for (const [bd, v] of bf) { const gap = Math.abs(Date.parse(bd) - Date.parse(d)) / 86400000; if (gap <= 3 && (!best || gap < best[0])) best = [gap, v]; }
    return best?.[1];
  };
  const lean = [], fat = [];
  for (const [d, w] of weight) { const b = near(d); if (b != null) { lean.push([d, Math.round(w * (1 - b / 100) * 10) / 10]); fat.push([d, Math.round(w * b / 100 * 10) / 10]); } }
  return { weight, bf, lean, fat };
}
// least squares slope in units per day
function slopePerDay(pts) {
  if (pts.length < 2) return null;
  const xs = pts.map((p) => Date.parse(p[0]) / 86400000), ys = pts.map((p) => p[1]);
  const mx = xs.reduce((a, b) => a + b) / xs.length, my = ys.reduce((a, b) => a + b) / ys.length;
  const den = xs.reduce((a, x) => a + (x - mx) ** 2, 0);
  return den ? xs.reduce((a, x, i) => a + (x - mx) * (ys[i] - my), 0) / den : null;
}
function crDates() { return [rangeStart() || "0000-00-00", rangeEnd()]; } // every card follows the range at the top
// İlerleme opens with weight and body fat over the last 3 months, on the band
function renderHero() {
  const box = $("#p-hero");
  const { weight, bf } = bodyCompSeries();
  const from = shiftDate(today(), -90);
  const w = weight.filter(([d]) => d >= from), b = bf.filter(([d]) => d >= from);
  if (!weight.length) { box.innerHTML = `<p class="hint">Kilonu Ölçüler sekmesinden girdikçe burada son 3 ayın eğrisi çıkar.</p>`; return; }
  const last = (pts) => pts[pts.length - 1][1];
  const delta = (pts) => (pts.length > 1 ? Math.round((last(pts) - pts[0][1]) * 10) / 10 : null);
  const sign = (x) => (x > 0 ? "+" : x < 0 ? "−" : "±") + fmt(Math.abs(x)).replace(".", ",");
  const dec1 = (x) => fmt(Math.round(x * 10) / 10).replace(".", ",");
  const kpi = (label, pts, unit, cls) => {
    const d = delta(pts);
    return `<div><span>${label}</span><b>${dec1(last(pts))}${unit}</b>${d != null ? `<em class="${cls(d)}">${sign(d)}${unit.trim() === "%" ? " puan" : unit}</em>` : ""}</div>`;
  };
  const allW = w.length ? w : weight.slice(-1);
  box.innerHTML = `<div class="wk-title"><b>Son 3 ay</b></div>
    <div class="hero-kpis">${kpi("Kilo", allW, " kg", () => "")}${b.length ? kpi("Yağ oranı", b, "%", (d) => (d < 0 ? "good" : d > 0 ? "bad" : "")) : ""}</div><div class="chart"></div>`;
  if (w.length > 1) lineChart(box.querySelector(".chart"), weightSeries(weight, (pts) => pts.filter(([d]) => d >= from)), { h: 180, unit: " kg", dec: 1, from, to: today(), minSpan: MIN_SPAN.kg,
    idle: `Kilo · ${w.length} ölçüm` });
}

function renderBodyComp() {
  const box = $("#p-body");
  const all = bodyCompSeries();
  const [from, to] = crDates();
  const inRange = (pts) => pts.filter((p) => p[0] >= from && p[0] <= to);
  const inRangeDate = (d) => d >= from && d <= to;
  const w = inRange(all.weight), bf = inRange(all.bf), lean = inRange(all.lean), fat = inRange(all.fat);
  if (w.length < 2) { box.innerHTML = `<p class="hint">Bu dönemde en az 2 kilo ölçümü gerekiyor. Yağ oranı da girersen yağsız kütle ve yağ kütlesi hesaplanır.</p>`; return; }
  const d = (pts) => (pts.length > 1 ? Math.round((pts[pts.length - 1][1] - pts[0][1]) * 10) / 10 : null);
  const sign = (x) => (x > 0 ? "+" : "") + fmt(x);
  const lastW = w[w.length - 1][0];
  // good: -1 falling is good, 1 rising is good, 0 depends on the phase (body weight)
  const tone = (x, good) => (!x || !good ? "" : Math.sign(x) === good ? "good" : "bad");
  const tile = (label, pts, unit, good) => pts.length ? `<div><span>${label}${pts[pts.length - 1][0] !== lastW ? ` · ${fmtDate(pts[pts.length - 1][0])}` : ""}</span><b>${fmt(pts[pts.length - 1][1])}${unit}</b><em class="${tone(d(pts), good)}">${d(pts) == null ? "–" : sign(d(pts)) + (unit === "%" ? " puan" : unit)}</em></div>` : "";
  // a weight logged without a body fat value (no tape, or no height/sex in the profile) cannot be split into lean and fat
  const lastSplit = lean.length ? lean[lean.length - 1][0] : null;
  const pr = profile();
  const staleNote = lastSplit && lastSplit < lastW
    ? `<p class="note">Son kilo <b>${fmtDate(lastW)}</b> tarihli, ama o gün yağ oranı yok. Yağ oranı, yağsız kütle ve yağ kütlesi en son <b>${fmtDate(lastSplit)}</b> ölçümünden. ${!pr.height_cm || !pr.sex ? "Ayarlar → Profil'e boy ve cinsiyet girersen" : "O gün bel de girersen (boyun son ölçümden alınır)"} yağ oranı otomatik hesaplanır.</p>` : "";
  const slope = slopePerDay(w); // kg/day
  const weekly = slope * 7;
  const nut = cache.nutrition.filter((n) => n.kcal != null && inRangeDate(n.date));
  const avgK = nut.length ? Math.round(nut.reduce((a, n) => a + n.kcal, 0) / nut.length) : null;
  const span = (Date.parse(w[w.length - 1][0]) - Date.parse(w[0][0])) / 86400000;
  const lines = [];
  lines.push(`Kilo haftada ${weekly > 0 ? "+" : ""}${fmt(weekly, 2)} kg değişiyor (${sign(Math.round((weekly / w[0][1]) * 1000) / 10)}%).`);
  if (avgK && nut.length >= 7 && span >= 14) {
    const maint = Math.round((avgK - slope * 7700) / 10) * 10; // ~7700 kcal per kg of body weight
    lines.push(Math.abs(weekly) < 0.1
      ? `Kilon sabit: bu dönemin ortalaması <b>${avgK.toLocaleString("tr-TR")} kcal</b> koruma kalorine çok yakın.`
      : `Ortalama ${avgK.toLocaleString("tr-TR")} kcal ile bu hız, tahmini koruma kalorin: <b>${maint.toLocaleString("tr-TR")} kcal</b>.`);
  } else if (avgK) {
    lines.push(`Ortalama ${avgK.toLocaleString("tr-TR")} kcal (${nut.length} gün). Koruma kalorisi tahmini için en az 14 günlük süre ve 7 gün kalori kaydı gerekiyor.`);
  } else lines.push("Bu dönemde kalori kaydı yok; kalori girersen koruma kalorin hesaplanır.");
  const dl = d(lean), df = d(fat);
  if (dl != null && df != null) {
    if (df < -0.3 && dl > 0.3) lines.push("Rekompozisyon: yağ kütlesi azalırken yağsız kütle artıyor.");
    else if (df < -0.3 && dl >= -0.5) lines.push("Temiz cut: yağ kütlesi azalıyor, yağsız kütle korunuyor.");
    else if (df < 0 && dl < -0.5) lines.push("Yağsız kütle de düşüyor: protein alımını ve antrenman yoğunluğunu kontrol et.");
    else if (dl > 0.3 && df <= dl) lines.push("Temiz bulk: artışın çoğu yağsız kütle.");
    else if (df > 0.3 && df > dl) lines.push("Bulk: artışın çoğu yağ; kalori fazlasını biraz azaltmayı düşün.");
    else lines.push("Vücut kompozisyonu bu dönemde yatay.");
  }
  // what the body is made of at the start and at the end of the period
  const comp = lean.length > 1 ? [["İlk", lean[0], fat[0]], ["Son", lean[lean.length - 1], fat[fat.length - 1]]] : [];
  const maxW = Math.max(...comp.map(([, l, f]) => l[1] + f[1]));
  const compHtml = comp.length ? `<div class="comp">${comp.map(([label, l, f]) => {
    const total = Math.round((l[1] + f[1]) * 10) / 10;
    return `<div class="comp-row"><span class="comp-lbl">${label}<small>${fmtDate(l[0])}</small></span>
      <span class="comp-track"><span class="comp-bar" style-w="${Math.round((total / maxW) * 100)}"><i class="lean" style-w="${Math.round((l[1] / total) * 100)}">${fmt(l[1])}</i><i class="fat" style-w="${Math.round((f[1] / total) * 100)}">${fmt(f[1])}</i></span></span>
      <b class="comp-total">${fmt(total)} kg</b></div>`;
  }).join("")}<div class="legend"><span><i class="sw lean"></i>Yağsız kütle (kas, kemik, su…)</span><span><i class="sw fat"></i>Yağ kütlesi</span></div></div>` : "";
  box.innerHTML = `<div class="tiles">${tile("Kilo", w, " kg", 0)}${tile("Yağ oranı", bf, "%", -1)}${tile("Yağsız kütle", lean, " kg", 1)}${tile("Yağ kütlesi", fat, " kg", -1)}</div>
    <p class="hint">Küçük sayılar dönemin başından bu yana değişim.</p>${staleNote}
    ${compHtml}
    <p class="hint spaced">${lines.join(" ")}</p>
    ${bf.length ? `<p class="hint">Yağ oranı mezura ile tahmin edildiği için tek tek ölçümler oynaktır; eğilime bak.</p>` : ""}`;
  box.querySelectorAll("[style-w]").forEach((el) => { el.style.width = el.getAttribute("style-w") + "%"; });
}

// ---------- İlerleme: badges ----------
function consecutiveRun(values, pred, need) {
  // index of the first element that completes `need` consecutive pred(prev, cur) steps, or -1
  let run = 0;
  for (let i = 1; i < values.length; i++) { run = pred(values[i - 1], values[i]) ? run + 1 : 0; if (run >= need) return i; }
  return -1;
}
function groupProgressBadge(groups, metric, need = 3) {
  // earliest session where some exercise of these groups rose `need` times in a row
  let best = null, bestRun = 0;
  for (const ex of cache.exercises.filter((e) => groups.includes(e.muscle_group))) {
    const ss = sessionsAsc(ex.id);
    if (ss.length < 2) continue;
    const i = consecutiveRun(ss, (a, b) => metric(b) > metric(a), need);
    if (i >= 0 && (!best || ss[i].date < best)) best = ss[i].date;
    let run = 0; for (let k = 1; k < ss.length; k++) { run = metric(ss[k]) > metric(ss[k - 1]) ? run + 1 : 0; bestRun = Math.max(bestRun, run); }
  }
  return { date: best, progress: `${Math.min(bestRun, need)}/${need}` };
}
function weekKey(ds) { const d = new Date(ds + "T12:00:00"); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.toISOString().slice(0, 10); }
function computeBadges() {
  const wmap = workoutById(), exMap = exerciseById();
  const workoutDates = [...new Set(cache.sets.map((s) => wmap[s.workout_id]?.date).filter(Boolean))].sort();
  const nth = (n) => ({ date: workoutDates[n - 1] || null, progress: `${Math.min(workoutDates.length, n)}/${n}` });
  // a program day done in full: every exercise that was in the program that day reached its target sets
  const first = firstLoggedDates();
  const complete = workoutDates.filter((d) => {
    const items = planItemsOn(wmap[workoutId(d)]?.day_id, d, first);
    return items.length && items.every((it) => setsFor(it.exercise_id, d).length >= (it.target_sets || 1));
  });
  // weeks with at least 3 sessions, 4 in a row
  const perWeek = {}; for (const d of workoutDates) perWeek[weekKey(d)] = (perWeek[weekKey(d)] || 0) + 1;
  const weeks = Object.keys(perWeek).sort();
  let clock = null, run = 0, bestRun = 0;
  for (let i = 0; i < weeks.length; i++) {
    const consecutive = i > 0 && (Date.parse(weeks[i]) - Date.parse(weeks[i - 1])) === 7 * 86400000;
    run = perWeek[weeks[i]] >= 3 ? (consecutive && run ? run + 1 : 1) : 0;
    bestRun = Math.max(bestRun, run);
    if (run >= 4 && !clock) clock = weeks[i];
  }
  // biceps: same top weight, more volume, three weeks in a row
  let special = null, specialRun = 0;
  for (const ex of cache.exercises.filter((e) => e.muscle_group === "Biceps")) {
    const byWeek = {};
    for (const s of sessionsAsc(ex.id)) { const k = weekKey(s.date); const cur = byWeek[k] ||= { top: 0, vol: 0, date: s.date }; cur.top = Math.max(cur.top, s.top); cur.vol += s.vol; cur.date = s.date; }
    const ws = Object.keys(byWeek).sort();
    let r = 0;
    for (let i = 1; i < ws.length; i++) {
      const a = byWeek[ws[i - 1]], b = byWeek[ws[i]];
      r = (Date.parse(ws[i]) - Date.parse(ws[i - 1]) === 7 * 86400000 && b.top === a.top && b.vol > a.vol) ? r + 1 : 0;
      specialRun = Math.max(specialRun, r);
      if (r >= 3 && (!special || b.date < special)) special = b.date;
    }
  }
  // legs every week for 8 weeks
  const legWeeks = new Set(cache.sets.filter((s) => ["Quadriceps", "Hamstring"].includes(exMap[s.exercise_id]?.muscle_group) && wmap[s.workout_id]).map((s) => weekKey(wmap[s.workout_id].date)));
  const lw = [...legWeeks].sort(); let legRun = 0, legBest = 0, legDate = null;
  for (let i = 0; i < lw.length; i++) { legRun = i && Date.parse(lw[i]) - Date.parse(lw[i - 1]) === 7 * 86400000 ? legRun + 1 : 1; legBest = Math.max(legBest, legRun); if (legRun >= 8 && !legDate) legDate = lw[i]; }
  // 10+ sets for every big muscle group in one week
  const bigGroups = ["Göğüs", "Sırt", "Omuz", "Quadriceps", "Hamstring"];
  const wg = {};
  for (const s of cache.sets) { const w = wmap[s.workout_id]; const g = exMap[s.exercise_id]?.muscle_group; if (w && bigGroups.includes(g)) { const k = weekKey(w.date); (wg[k] ||= {})[g] = (wg[k][g] || 0) + 1; } }
  const olympia = Object.keys(wg).sort().find((k) => bigGroups.every((g) => (wg[k][g] || 0) >= 10)) || null;
  const olympiaBest = Math.max(0, ...Object.values(wg).map((m) => bigGroups.filter((g) => (m[g] || 0) >= 10).length));
  // records
  const prDates = [...personalRecords().keys()].map((id) => wmap[setById()[id]?.workout_id]?.date).filter(Boolean).sort();
  // steps: 10k a day, 7 days in a row
  const stepDays = cache.nutrition.filter((n) => (n.steps || 0) >= 10000).map((n) => n.date).sort();
  let sRun = 0, sBest = 0, walker = null;
  for (let i = 0; i < stepDays.length; i++) { sRun = i && shiftDate(stepDays[i - 1], 1) === stepDays[i] ? sRun + 1 : 1; sBest = Math.max(sBest, sRun); if (sRun >= 7 && !walker) walker = stepDays[i]; }
  // protein target hit 7 days in a row
  const tp = profile().target_protein;
  const protDays = tp ? cache.nutrition.filter((n) => (n.protein_g || 0) >= tp * 0.95).map((n) => n.date).sort() : [];
  let pRun = 0, pBest = 0, protein = null;
  for (let i = 0; i < protDays.length; i++) { pRun = i && shiftDate(protDays[i - 1], 1) === protDays[i] ? pRun + 1 : 1; pBest = Math.max(pBest, pRun); if (pRun >= 7 && !protein) protein = protDays[i]; }

  const top = (s) => s.top, vol = (s) => s.vol, topOrVol = (s) => s.top * 100000 + s.vol;
  // per-session totals
  const sess = {};
  for (const s of cache.sets) { const w = wmap[s.workout_id]; if (w) { const x = sess[w.date] ||= { vol: 0, ex: new Set(), first: Infinity, last: 0 }; x.vol += (s.weight_kg || 0) * (s.reps || 0); x.ex.add(s.exercise_id); if (s.created_at > 1e12) { x.first = Math.min(x.first, s.created_at); x.last = Math.max(x.last, s.created_at); } } }
  const sessDates = Object.keys(sess).sort();
  const firstWhere = (f) => sessDates.find((d) => f(sess[d], d)) || null;
  const hourOf = (ms) => new Date(ms).getHours();
  let tons = 0, tonsDate = { 100: null, 1000: null };
  for (const d of sessDates) { tons += sess[d].vol / 1000; for (const k of [100, 1000]) if (!tonsDate[k] && tons >= k) tonsDate[k] = d; }
  // comeback after 14+ days
  const comeback = sessDates.find((d, i) => i && (Date.parse(d) - Date.parse(sessDates[i - 1])) / 86400000 >= 14) || null;
  // Saturday and Sunday of the same week
  const weekend = sessDates.find((d) => new Date(d + "T12:00:00").getDay() === 0 && sess[shiftDate(d, -1)]) || null;
  // most sessions of one exercise, distinct exercises tried
  const exCount = {}; const exFirst = {};
  for (const d of sessDates) for (const e of sess[d].ex) { exCount[e] = (exCount[e] || 0) + 1; if (exCount[e] === 20 && !exFirst.loyal) exFirst.loyal = d; }
  let distinct = new Set(), explorer = null;
  for (const d of sessDates) { for (const e of sess[d].ex) distinct.add(e); if (!explorer && distinct.size >= 30) explorer = d; }
  // records in one session
  const prByDate = {}; for (const d of prDates) prByDate[d] = (prByDate[d] || 0) + 1;
  const yeah = Object.keys(prByDate).sort().find((d) => prByDate[d] >= 3) || null;
  // 20+ reps in one quad set
  const platz = cache.sets.filter((s) => (s.reps || 0) >= 20 && exMap[s.exercise_id]?.muscle_group === "Quadriceps" && wmap[s.workout_id]).map((s) => wmap[s.workout_id].date).sort()[0] || null;
  // bench press with at least body weight
  const bw = latestMeasure("metric-weight")?.value;
  const benchIds = cache.exercises.filter((e) => /bench press/i.test(e.name) && !/dumbbell|\bdb\b|close|incline|decline|smith|machine/i.test(e.name)).map((e) => e.id);
  const bodyBench = bw ? cache.sets.filter((s) => benchIds.includes(s.exercise_id) && (s.weight_kg || 0) >= bw && wmap[s.workout_id]).map((s) => wmap[s.workout_id].date).sort()[0] || null : null;
  const benchBest = Math.max(0, ...cache.sets.filter((s) => benchIds.includes(s.exercise_id)).map((s) => s.weight_kg || 0));
  // nutrition logging streak and a very generous day
  const kcalDays = cache.nutrition.filter((n) => n.kcal != null).map((n) => n.date).sort();
  const tk = profile().target_kcal;
  const cheat = tk ? cache.nutrition.filter((n) => n.kcal != null && n.kcal >= tk * 1.3).map((n) => n.date).sort()[0] || null : null;
  const longest = Math.max(0, ...sessDates.map((d) => (sess[d].last - sess[d].first) / 60000));
  // strength clubs: heaviest set of the main lifts, found by name
  const idsWhere = (re, not) => cache.exercises.filter((e) => re.test(e.name) && !(not && not.test(e.name))).map((e) => e.id);
  const liftIds = {
    bench: benchIds,
    squat: idsWhere(/\bsquat\b/i, /hack|split|goblet|pendulum|belt|sissy|smith|v-squat|jump|front|box|pistol|dumbbell|overhead|zercher|safety/i),
    dead: idsWhere(/deadlift/i, /romanian|stiff|single|dumbbell|rack|deficit|snatch/i),
    pull: idsWhere(/pull-?up|chin-?up/i, /assisted|band|machine|kipping/i),
    dip: idsWhere(/\bdips?\b/i, /bench|machine|assisted/i),
  };
  const firstSet = (ids, ok) => cache.sets.filter((s) => ids.includes(s.exercise_id) && wmap[s.workout_id] && ok(s)).map((s) => wmap[s.workout_id].date).sort()[0] || null;
  const bestOf = (ids, f) => Math.max(0, ...cache.sets.filter((s) => ids.includes(s.exercise_id)).map(f));
  const heavy = (s) => s.weight_kg || 0, reps = (s) => s.reps || 0;
  const club = (e, n, d, ids, kg) => ({ e, n, d, date: firstSet(ids, (s) => heavy(s) >= kg), progress: `${fmt(bestOf(ids, heavy))}/${kg} kg` });
  const ratio = (e, n, d, ids, x) => bw
    ? { e, n, d: `${d} (${fmt(Math.round(bw * x))} kg).`, date: firstSet(ids, (s) => heavy(s) >= bw * x), progress: `${fmt(bestOf(ids, heavy))}/${fmt(Math.round(bw * x))} kg` }
    : { e, n, d: `${d} (önce kilonu gir).`, date: null, progress: "–" };
  const repsIn = (e, n, d, ids, r) => ({ e, n, d, date: firstSet(ids, (s) => reps(s) >= r), progress: `${bestOf(ids, reps)}/${r}` });
  // longest run of weight increases on any exercise
  let ladderBest = 0; const ladder = {};
  for (const ex of cache.exercises) {
    const ss = sessionsAsc(ex.id); let r = 0;
    for (let i = 1; i < ss.length; i++) { r = ss[i].top > ss[i - 1].top ? r + 1 : 0; ladderBest = Math.max(ladderBest, r); for (const k of [3, 5, 10]) if (r >= k && (!ladder[k] || ss[i].date < ladder[k])) ladder[k] = ss[i].date; }
  }
  return [
    { e: "🥚", n: "İlk Adım", d: "İlk antrenmanını kaydet.", ...nth(1) },
    { e: "🔥", n: "Isındık", d: "10 antrenman.", ...nth(10) },
    { e: "🧱", n: "Demirbaş", d: "50 antrenman.", ...nth(50) },
    { e: "💯", n: "Yüzler Kulübü", d: "100 antrenman.", ...nth(100) },
    { e: "✅", n: "Eksiksiz", d: "Bir antrenman gününün bütün hareketlerinde hedef setleri tamamla.", date: complete[0] || null, progress: `${Math.min(complete.length, 1)}/1` },
    { e: "🎯", n: "Mükemmeliyetçi", d: "10 antrenmanı eksiksiz tamamla.", date: complete[9] || null, progress: `${Math.min(complete.length, 10)}/10` },
    { e: "⏰", n: "Saat Gibi", d: "4 hafta üst üste haftada en az 3 antrenman.", date: clock, progress: `${Math.min(bestRun, 4)}/4` },
    { e: "📈", n: "Merdiven", d: "Herhangi bir harekette 3 antrenman üst üste ağırlık artır.", date: ladder[3] || null, progress: `${Math.min(ladderBest, 3)}/3` },
    { e: "🪜", n: "Yürüyen Merdiven", d: "Bir harekette 5 antrenman üst üste ağırlık artır.", date: ladder[5] || null, progress: `${Math.min(ladderBest, 5)}/5` },
    { e: "🚀", n: "Asansör", d: "Bir harekette 10 antrenman üst üste ağırlık artır.", date: ladder[10] || null, progress: `${Math.min(ladderBest, 10)}/10` },
    club("🏋️", "100 kg Bench Kulübü", "Bench press'te 100 kg kaldır.", liftIds.bench, 100),
    club("🦍", "140 kg Squat Kulübü", "Squat'ta 140 kg kaldır.", liftIds.squat, 140),
    club("🐂", "180 kg Deadlift Kulübü", "Deadlift'te 180 kg kaldır.", liftIds.dead, 180),
    ratio("🦵", "Bir Buçuk Kat", "Squat'ta vücut ağırlığının 1,5 katı", liftIds.squat, 1.5),
    ratio("🏗️", "İki Kat", "Deadlift'te vücut ağırlığının 2 katı", liftIds.dead, 2),
    repsIn("🧗", "Barfiks 10", "Tek sette 10 barfiks (pull-up ya da chin-up).", liftIds.pull, 10),
    repsIn("🐒", "Barfiks 20", "Tek sette 20 barfiks. Artık maymunsun.", liftIds.pull, 20),
    repsIn("🤸", "Dips 20", "Tek sette 20 dips.", liftIds.dip, 20),
    { e: "🦵", n: "Quad Canavarı", d: "Bir quad hareketinde 3 antrenman üst üste hacim ya da ağırlık artır.", ...groupProgressBadge(["Quadriceps"], topOrVol) },
    { e: "💪", n: "Kol Mimarı", d: "Bir biceps hareketinde aynı ağırlıkla 3 hafta üst üste hacim artır.", date: special, progress: `${Math.min(specialRun, 3)}/3` },
    { e: "🦅", n: "Kanat Açtı", d: "Bir sırt hareketinde 3 antrenman üst üste hacim artır.", ...groupProgressBadge(["Sırt"], vol) },
    { e: "🛡️", n: "Zırh Göğüs", d: "Bir göğüs hareketinde 3 antrenman üst üste ağırlık artır.", ...groupProgressBadge(["Göğüs"], top) },
    { e: "🥥", n: "Gülle Omuzlar", d: "Bir omuz hareketinde 3 antrenman üst üste hacim artır.", ...groupProgressBadge(["Omuz"], vol) },
    { e: "🦿", n: "Bacak Günü Kaçmaz", d: "8 hafta üst üste her hafta bacak çalış.", date: legDate, progress: `${Math.min(legBest, 8)}/8` },
    { e: "🏆", n: "Rekor Avcısı", d: "10 kişisel rekor kır.", date: prDates[9] || null, progress: `${Math.min(prDates.length, 10)}/10` },
    { e: "👑", n: "Salonun Kralı", d: "Bir haftada göğüs, sırt, omuz, quad ve hamstring'in her birinde 10+ set.", date: olympia, progress: `${olympiaBest}/5` },
    { e: "🚶", n: "Yürüyen Adam", d: "7 gün üst üste 10.000 adım.", date: walker, progress: `${Math.min(sBest, 7)}/7` },
    { e: "🐦", n: "Erkenci Kuş", d: "Saat 08:00'den önce antrenman yap.", date: firstWhere((x) => x.first < Infinity && hourOf(x.first) < 8), progress: "0/1" },
    { e: "🦉", n: "Gece Kuşu", d: "Saat 22:00'den sonra antrenman yap.", date: firstWhere((x) => x.last && hourOf(x.last) >= 22), progress: "0/1" },
    { e: "🗓️", n: "Hafta Sonu Savaşçısı", d: "Aynı hafta sonu hem cumartesi hem pazar antrenman yap.", date: weekend, progress: "0/1" },
    { e: "🔁", n: "Geri Döndüm", d: "14 günden uzun bir aradan sonra salona dön.", date: comeback, progress: "0/1" },
    { e: "🚛", n: "Ton Kaldıran", d: "Tek antrenmanda 10 ton hacim.", date: firstWhere((x) => x.vol >= 10000), progress: `${Math.min(10, Math.floor(Math.max(0, ...Object.values(sess).map((x) => x.vol)) / 1000))}/10 ton` },
    { e: "🏗️", n: "Vinç", d: "Toplamda 100 ton kaldır.", date: tonsDate[100], progress: `${Math.min(100, Math.floor(tons))}/100 ton` },
    { e: "🚢", n: "Tanker", d: "Toplamda 1.000 ton kaldır.", date: tonsDate[1000], progress: `${Math.min(1000, Math.floor(tons))}/1000 ton` },
    { e: "⏳", n: "Maraton", d: "Tek antrenman 2 saatten uzun sürsün (ilk setten son sete).", date: firstWhere((x) => x.last - x.first >= 7200000), progress: `${Math.min(120, Math.round(longest))}/120 dk` },
    { e: "🌧️", n: "Rekor Yağmuru", d: "Tek antrenmanda 3 rekor kır.", date: yeah, progress: `${Math.min(3, Math.max(0, ...Object.values(prByDate)))}/3` },
    { e: "🔥", n: "Yirmilik Bacak", d: "Bir quad hareketinde tek sette 20+ tekrar.", date: platz, progress: "0/1" },
    { e: "⚖️", n: "Kendi Ağırlığın", d: bw ? `Bench press'te vücut ağırlığın kadar kaldır (${fmt(bw)} kg).` : "Bench press'te vücut ağırlığın kadar kaldır (önce kilonu gir).", date: bodyBench, progress: bw ? `${fmt(benchBest)}/${fmt(bw)} kg` : "–" },
    { e: "💍", n: "Sadakat", d: "Aynı hareketi 20 seans çalış.", date: exFirst.loyal || null, progress: `${Math.min(20, Math.max(0, ...Object.values(exCount)))}/20` },
    { e: "🧪", n: "Deneyci", d: "30 farklı hareket dene.", date: explorer, progress: `${Math.min(30, distinct.size)}/30` },
    { e: "📒", n: "Günlükçü", d: "30 gün kalori kaydı gir.", date: kcalDays[29] || null, progress: `${Math.min(30, kcalDays.length)}/30` },
    { e: "🍕", n: "Cheat Day", d: tk ? "Kalori hedefinin %30 üstüne çık. Bir kereden bir şey olmaz." : "Kalori hedefi seçince açılır: hedefin %30 üstüne çık.", date: cheat, progress: "0/1" },
    ...extraBadges(sess, sessDates, wmap, exMap),
    ...(typeof cardioBadges === "function" ? cardioBadges() : []),
    { e: "🥩", n: "Protein Canavarı", d: tp ? `7 gün üst üste protein hedefine (${tp} g) ulaş.` : "Kalori hesaplayıcıdan bir hedef seçince açılır: 7 gün üst üste protein hedefi.", date: protein, progress: `${Math.min(pBest, 7)}/7` },
  ];
}
function extraBadges(sess, sessDates, wmap, exMap) {
  const dow = (d) => new Date(d + "T12:00:00").getDay();
  // chest on four Mondays in a row
  const chestMondays = [...new Set(cache.sets.filter((s) => exMap[s.exercise_id]?.muscle_group === "Göğüs" && wmap[s.workout_id] && dow(wmap[s.workout_id].date) === 1).map((s) => wmap[s.workout_id].date))].sort();
  let cm = 0, cmBest = 0, chestDay = null;
  for (let i = 0; i < chestMondays.length; i++) { cm = i && shiftDate(chestMondays[i - 1], 7) === chestMondays[i] ? cm + 1 : 1; cmBest = Math.max(cmBest, cm); if (cm >= 4 && !chestDay) chestDay = chestMondays[i]; }
  // 12 sessions in one calendar month
  const months = {}; for (const d of sessDates) (months[d.slice(0, 7)] ||= []).push(d);
  const bestMonth = Math.max(0, ...Object.values(months).map((l) => l.length));
  const athlete = Object.keys(months).sort().map((m) => months[m]).find((l) => l.length >= 12)?.[11] || null;
  // five or more muscle groups in one session
  const groupsIn = (d) => new Set(setsOn(d).map((s) => exMap[s.exercise_id]?.muscle_group).filter((g) => g && g !== "Diğer")).size;
  const fullBody = sessDates.find((d) => groupsIn(d) >= 5) || null;
  // measurements and body fat
  const measureDays = [...new Set(cache.measurements.filter((m) => m.value != null).map((m) => m.date))].sort();
  const bfDate = (lim) => cache.measurements.filter((m) => m.metric_id === "metric-body_fat" && m.value != null && m.value < lim).map((m) => m.date).sort()[0] || null;
  const bfNow = latestMeasure("metric-body_fat")?.value;
  // sets taken to failure (RIR 0)
  const failure = cache.sets.filter((s) => s.rir === 0 && wmap[s.workout_id]).map((s) => wmap[s.workout_id].date).sort();
  // dates
  const onDay = (mmdd, span = 0) => sessDates.find((d) => { const md = d.slice(5); return span ? md >= mmdd && md <= span : md === mmdd; }) || null;
  const firstS = sessDates[0], lastS = sessDates[sessDates.length - 1];
  const tenure = firstS ? (Date.parse(lastS) - Date.parse(firstS)) / 86400000 : 0;
  const after = (days) => (firstS && tenure >= days ? sessDates.find((d) => (Date.parse(d) - Date.parse(firstS)) / 86400000 >= days) : null);
  // body weight and lean mass change
  const w = cache.measurements.filter((m) => m.metric_id === "metric-weight" && m.value != null).sort((a, b) => a.date.localeCompare(b.date));
  let peak = -Infinity, down5 = null;
  for (const m of w) { peak = Math.max(peak, m.value); if (!down5 && peak - m.value >= 5) down5 = m.date; }
  const lean = bodyCompSeries().lean;
  const leanGain = lean.length > 1 ? lean.find((p) => p[1] - lean[0][1] >= 3)?.[0] || null : null;
  const leanNow = lean.length > 1 ? Math.round((lean[lean.length - 1][1] - lean[0][1]) * 10) / 10 : 0;
  return [
    { e: "🍗", n: "Pazartesi Göğüs Günü", d: "4 pazartesi üst üste göğüs çalış. Salonların yazılı olmayan kuralı.", date: chestDay, progress: `${Math.min(cmBest, 4)}/4` },
    { e: "🥇", n: "Ayın Sporcusu", d: "Bir takvim ayında 12 antrenman.", date: athlete, progress: `${Math.min(bestMonth, 12)}/12` },
    { e: "🧩", n: "Tam Vücut", d: "Tek antrenmanda 5 farklı kas grubu çalış.", date: fullBody, progress: `${Math.min(5, Math.max(0, ...sessDates.map(groupsIn)))}/5` },
    { e: "💀", n: "Sona Kadar", d: "RIR 0 ile 50 set, yani tükenişe kadar.", date: failure[49] || null, progress: `${Math.min(failure.length, 50)}/50` },
    { e: "📏", n: "Mezura Ustası", d: "10 farklı günde ölçüm gir.", date: measureDays[9] || null, progress: `${Math.min(measureDays.length, 10)}/10` },
    { e: "✂️", n: "15 Altı", d: "Yağ oranın %15'in altına insin.", date: bfDate(15), progress: bfNow != null ? `%${fmt(bfNow)}` : "–" },
    { e: "🔪", n: "Tek Haneli", d: "Yağ oranın %10'un altına insin.", date: bfDate(10), progress: bfNow != null ? `%${fmt(bfNow)}` : "–" },
    { e: "🪶", n: "5 Kilo Gitti", d: "En yüksek kilondan 5 kg aşağı in.", date: down5, progress: w.length ? `${fmt(Math.max(0, Math.round((peak - w[w.length - 1].value) * 10) / 10))}/5 kg` : "–" },
    { e: "🧱", n: "Kas Kazanımı", d: "Yağsız kütlen ilk ölçümüne göre 3 kg artsın (kilo + yağ oranından).", date: leanGain, progress: `${fmt(Math.max(0, leanNow))}/3 kg` },
    { e: "🎆", n: "Yeni Yıl, Yeni Ben", d: "Yılın ilk haftasında (1–7 Ocak) antrenman yap.", date: onDay("01-01", "01-07"), progress: "0/1" },
    { e: "🇹🇷", n: "Cumhuriyet Kası", d: "29 Ekim'de antrenman yap.", date: onDay("10-29"), progress: "0/1" },
    { e: "🌗", n: "Yarım Yıl", d: "İlk antrenmanından 6 ay sonra hâlâ salondasın.", date: after(182), progress: `${Math.min(182, Math.round(tenure))}/182 gün` },
    { e: "🎂", n: "Bir Yıl Oldu", d: "İlk antrenmanından 1 yıl sonra hâlâ salondasın.", date: after(365), progress: `${Math.min(365, Math.round(tenure))}/365 gün` },
  ];
}

// ---------- tiered medals and level ----------
const TIERS = [[50, "🥉", "Bronz"], [100, "🥈", "Gümüş"], [250, "🥇", "Altın"], [500, "💎", "Elmas"], [1000, "👑", "Efsane"]];
const MEDAL_NAMES = ["Bronz", "Gümüş", "Altın", "Elmas", "Efsane"], MEDAL_EMOJI = ["🥉", "🥈", "🥇", "💎", "👑"];
// families with their own thresholds; value → { cur, next }
function tierState(value, steps) {
  const i = steps.filter((t) => value >= t).length;
  return { value, level: i, cur: i ? [steps[i - 1], MEDAL_EMOJI[i - 1], MEDAL_NAMES[i - 1]] : null, next: i < steps.length ? [steps[i], MEDAL_EMOJI[i], MEDAL_NAMES[i]] : null };
}
function trainingTotals() {
  const wmap = workoutById();
  const sess = {};
  let reps = 0, kg = 0;
  for (const s of cache.sets) {
    const w = wmap[s.workout_id]; if (!w) continue;
    reps += s.reps || 0; kg += (s.weight_kg || 0) * (s.reps || 0);
    const x = sess[w.date] ||= { first: Infinity, last: 0 };
    if (s.created_at > 1e12) { x.first = Math.min(x.first, s.created_at); x.last = Math.max(x.last, s.created_at); }
  }
  const hours = Object.values(sess).reduce((a, x) => a + (x.last > x.first ? x.last - x.first : 0), 0) / 3600000;
  // weeks in a row with at least 2 sessions
  const per = {}; for (const d of Object.keys(sess)) per[weekKey(d)] = (per[weekKey(d)] || 0) + 1;
  const wk = Object.keys(per).filter((k) => per[k] >= 2).sort();
  let run = 0, best = 0;
  for (let i = 0; i < wk.length; i++) { run = i && Date.parse(wk[i]) - Date.parse(wk[i - 1]) === 7 * 86400000 ? run + 1 : 1; best = Math.max(best, run); }
  // best bench + squat + deadlift
  const best1 = (re, not) => Math.max(0, ...cache.exercises.filter((e) => re.test(e.name) && !not.test(e.name)).flatMap((e) => sessionsAsc(e.id).map((x) => x.top)));
  const big3 = best1(/bench press/i, /dumbbell|\bdb\b|close|incline|decline|smith|machine/i) +
    best1(/\bsquat\b/i, /hack|split|goblet|pendulum|belt|sissy|smith|v-squat|jump|front|box|pistol|dumbbell|overhead|zercher|safety/i) +
    best1(/deadlift/i, /romanian|stiff|single|dumbbell|rack|deficit|snatch/i);
  return { tons: kg / 1000, reps, hours, streak: best, big3 };
}
function medalFamilies() {
  const t = trainingTotals();
  return [
    { title: "Kas grubu setleri", note: "50 / 100 / 250 / 500 / 1000 set", rows: setMilestones().map((m) => ({ label: m.g, st: tierState(m.n, [50, 100, 250, 500, 1000]), unit: "set", date: m.date })) },
    { title: "Toplamlar", note: "Kariyer boyunca", rows: [
      { label: "Hacim", st: tierState(Math.floor(t.tons), [50, 100, 250, 500, 1000]), unit: "ton" },
      { label: "Tekrar", st: tierState(t.reps, [1000, 5000, 10000, 25000, 50000]), unit: "tekrar" },
      { label: "Salon saati", st: tierState(Math.floor(t.hours), [10, 25, 50, 100, 250]), unit: "saat" },
      { label: "Haftalık seri", st: tierState(t.streak, [4, 8, 12, 26, 52]), unit: "hafta", hint: "üst üste en az 2 antrenmanlı hafta" },
      { label: "Big 3", st: tierState(t.big3, [250, 300, 400, 500, 600]), unit: "kg", hint: "bench + squat + deadlift en iyileri" },
    ] },
  ];
}
const LEVEL_TITLES = [[1, "Çaylak"], [3, "Salon Tanıdığı"], [5, "Demir Çırağı"], [7, "Müdavim"], [9, "Demirci"], [11, "Pump Avcısı"], [13, "Kanatlı"], [15, "Heykel"], [17, "Titan"], [19, "Olimpos"], [20, "Efsane"]];
const levelNeed = (n) => 50 * n * (n - 1); // XP needed to reach level n (1 → 0, 2 → 100, 3 → 300 …)
function levelOf(xp) {
  let n = 1; while (n < 20 && xp >= levelNeed(n + 1)) n++;
  const title = [...LEVEL_TITLES].reverse().find(([l]) => n >= l)[1];
  return { n, title, next: n < 20 ? levelNeed(n + 1) : null, base: levelNeed(n) };
}
// one row per muscle group: current medal, date it was reached and how far the next one is
function setMilestones() {
  const wmap = workoutById(), exMap = exerciseById();
  const byGroup = {};
  for (const s of cache.sets) { const w = wmap[s.workout_id]; const g = exMap[s.exercise_id]?.muscle_group; if (w && g && g !== "Diğer") (byGroup[g] ||= []).push(w.date); }
  return MUSCLE_GROUPS.filter((g) => g !== "Diğer").map((g) => {
    const dates = (byGroup[g] || []).sort(), n = dates.length;
    const reached = TIERS.filter(([t]) => n >= t);
    const cur = reached[reached.length - 1], next = TIERS.find(([t]) => n < t);
    return { g, n, cur, next, date: cur ? dates[cur[0] - 1] : null };
  });
}
let badgeCache = [];
function renderBadges() {
  const list = computeBadges();
  const got = list.filter((b) => b.date);
  const fams = medalFamilies();
  const medals = fams.reduce((a, f) => a + f.rows.reduce((x, r) => x + r.st.level, 0), 0);
  // XP: every set 1, every record 10, every badge 50, every medal step 25
  const xp = cache.sets.length + personalRecords().size * 10 + got.length * 50 + medals * 25;
  const lv = levelOf(xp);
  $("#p-badges-count").textContent = `Seviye ${lv.n} · ${got.length}/${list.length} rozet · ${medals} madalya`;
  const ordered = [...got.sort((a, b) => b.date.localeCompare(a.date)), ...list.filter((b) => !b.date)];
  badgeCache = ordered.map((b) => ({ ...b, info: `${b.e} ${b.n}: ${b.d}${b.date ? ` Kazanıldı: ${fmtDate(b.date)}.` : ` Durum: ${b.progress}.`}` }));
  const famTiles = fams.map((f) => f.rows.map((r) => {
    const st = r.st, val = st.value.toLocaleString("tr-TR");
    badgeCache.push({ e: st.cur ? st.cur[1] : "🔒", n: r.label, date: st.cur ? (r.date || "x") : null, progress: st.next ? `${val}/${st.next[0].toLocaleString("tr-TR")}` : val,
      info: `${r.label}: ${val} ${r.unit}${r.hint ? ` (${r.hint})` : ""}.${st.cur ? ` ${st.cur[2]} madalya.` : ""} ${st.next ? `Sıradaki ${st.next[2]} ${st.next[1]}: ${st.next[0].toLocaleString("tr-TR")} ${r.unit}.` : "Bütün madalyalar tamam."}` });
    return badgeCache.length - 1;
  }));
  const tile = (i) => { const b = badgeCache[i]; const sub = b.date && b.date !== "x" ? fmtDate(b.date) : b.progress;
    return `<button type="button" class="btile ${b.date ? "on" : ""}" data-badge="${i}"><span class="bt-e">${b.e}</span><b>${esc(b.n)}</b><span>${esc(sub)}</span></button>`; };
  const pct = lv.next ? Math.round(((xp - lv.base) / (lv.next - lv.base)) * 100) : 100;
  $("#p-badges").innerHTML = `
    <div class="level"><div><b>Seviye ${lv.n} · ${lv.title}</b><span>${xp.toLocaleString("tr-TR")} XP${lv.next ? ` · sonraki seviye ${lv.next.toLocaleString("tr-TR")} XP` : " · en yüksek seviye"}</span></div>
      <span class="bar"><i class="ok" style-w="${pct}"></i></span>
      <small>Her set 1, her rekor 10, her rozet 50, her madalya 25 XP.</small></div>
    <p class="hint badge-info" id="p-badge-info">Bir rozete dokun, nasıl kazanıldığını gör.</p>
    <div class="bgrid">${ordered.map((_, i) => tile(i)).join("")}</div>
    ${fams.map((f, k) => `<div class="field-label badge-sub">${f.title} · ${f.note}</div><div class="bgrid">${famTiles[k].map(tile).join("")}</div>`).join("")}`;
  $("#p-badges").querySelectorAll("[style-w]").forEach((el) => { el.style.width = el.getAttribute("style-w") + "%"; });
}

// ---------- settings ----------
function renderProfile() {
  const pr = profile();
  $("#s-height").value = pr.height_cm ?? "";
  $("#s-age").value = ageOf(pr) ?? "";
  $("#s-sex").value = pr.sex || "";
}
async function saveProfile() {
  const height_cm = num($("#s-height").value), sex = $("#s-sex").value || null;
  if (height_cm != null && (height_cm < 120 || height_cm > 230)) return toast("Boyu cm olarak gir, ör. 178");
  const age = num($("#s-age").value);
  await save("profile", { ...profile(), id: "profile", height_cm, sex, birth_year: age ? new Date().getFullYear() - age : null });
  // fill in body fat for every past date that has the needed tape measurements
  const n = await refreshNavy();
  renderMeasure();
  toast(n ? `Profil kaydedildi · ${n} tarih için yağ oranı hesaplandı` : "Profil kaydedildi");
}

let exGroup = null;
function renderSettings() {
  renderVersion();
  renderProfile();
  $("#s-suggest").checked = suggestionsOn();
  renderExerciseList();
}
function renderExerciseList() {
  const groups = MUSCLE_GROUPS.filter((g) => cache.exercises.some((e) => e.muscle_group === g))
    .concat([...new Set(cache.exercises.map((e) => e.muscle_group).filter((g) => g && !MUSCLE_GROUPS.includes(g)))]);
  if (exGroup && !groups.includes(exGroup)) exGroup = null;
  $("#s-ex-groups").innerHTML = []
    .concat(groups.map((g) => `<button type="button" class="chip ${exGroup === g ? "on all" : ""}" data-group="${esc(g)}">${esc(g)}</button>`)).join("");
  const q = $("#s-ex-q").value;
  if (!q.trim() && !exGroup) { // 700+ exercises: show nothing until the list is narrowed
    $("#s-ex-count").textContent = `${cache.exercises.length} hareket`;
    $("#s-exercises").innerHTML = `<p class="hint">Bir bölge seç ya da ara.</p>`;
    return;
  }
  const list = searchExercises(q, { group: exGroup });
  const wmap = workoutById();
  const count = {};
  for (const s of cache.sets) { const w = wmap[s.workout_id]; if (w) (count[s.exercise_id] ||= new Set()).add(w.date); }
  $("#s-ex-count").textContent = `${list.length} / ${cache.exercises.length} hareket`;
  $("#s-exercises").innerHTML = (list.length ? "" : `<p class="hint">Eşleşen hareket yok.${q.trim() ? " Yukarıdan “Yeni hareket” ile ekleyebilirsin." : ""}</p>`) + list.map((e) =>
    `<div class="list-row"><button type="button" class="link-btn" data-open-ex="${esc(e.id)}">${esc(e.name)} <span class="meta">· ${esc(e.muscle_group || "")}${count[e.id] ? ` · ${count[e.id].size} seans` : ""}</span></button>
     <span><button class="icon-btn" data-edit-ex="${esc(e.id)}" aria-label="Düzenle">✎</button></span></div>`).join("");
}
async function editExercise(id) {
  const e = cache.exercises.find((x) => x.id === id);
  if (!e) return;
  const name = prompt("Hareket adı (silmek için boş bırak):", e.name);
  if (name === null) return;
  if (!name.trim()) {
    if (cache.sets.some((s) => s.exercise_id === id)) return toast("Bu hareketin kayıtlı setleri var, silinemez");
    await remove("exercises", id);
  } else {
    const g = prompt("Kas grubu:", e.muscle_group || "Diğer");
    await save("exercises", { ...e, name: name.trim(), muscle_group: (g || e.muscle_group || "Diğer").trim() });
  }
  renderExerciseList();
  renderWorkout();
}

// ---------- where the app runs: Safari tab vs home screen app (separate storage on iOS) ----------
const isStandalone = () => navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
// ---------- theme: per-device look, so it lives in localStorage ----------
const THEMES = [["ocean", "Okyanus", "#1F4FB0"], ["rose", "Gül kurusu", "#7C3A57"], ["forest", "Orman", "#11604A"], ["graphite", "Grafit", "#1F2937"]]; // color = left end of the band
function applyTheme(name) {
  if (name === "sunset") name = "rose"; // renamed theme
  const t = THEMES.find((x) => x[0] === name) || THEMES[0];
  document.documentElement.dataset.theme = t[0];
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t[2]);
  $("#s-themes").innerHTML = THEMES.map(([id, label]) =>
    `<button type="button" class="theme-btn ${id === t[0] ? "on" : ""}" data-theme-pick="${id}" aria-pressed="${id === t[0]}"><span class="sw-hero sw-${id}"></span><span>${label}</span></button>`).join("");
}

// light / dark: follow the phone, or keep one (boot.js applies it before the first paint)
function renderScheme() {
  const cur = localStorageGet("scheme") || "auto";
  $("#s-scheme").innerHTML = [["auto", "Otomatik"], ["light", "Açık"], ["dark", "Koyu"]].map(([v, l]) =>
    `<button type="button" data-scheme-pick="${v}" class="${cur === v ? "active" : ""}" aria-pressed="${cur === v}">${l}</button>`).join("");
}

function renderMode() {
  const tab = isIOS() && !isStandalone();
  $("#mode-banner").classList.toggle("hidden", !tab);
  $("#s-mode").innerHTML = isStandalone()
    ? `<p class="ok-text">✓ Ana ekran uygulaması olarak çalışıyor. Veri bu uygulamanın kendi hafızasında, kalıcı.</p>
       <p class="hint">Ana ekrandaki ikonu silersen buradaki veri de silinir. Silmeden önce export al.</p>`
    : `<p class="warn-text">Safari sekmesinde çalışıyor.</p>
       <p class="hint">Buradaki veri ana ekran uygulamasıyla paylaşılmaz ve Safari 7 gün açılmayan sitelerin verisini silebilir.</p>
       <ol class="steps">
         <li>Önce buradaki veriyi al: <b>Dışa aktar</b> → <b>Dosyalar'a Kaydet</b>.</li>
         <li>Safari'de <b>Paylaş</b> butonuna bas. Görünmüyorsa adres çubuğundaki <b>•••</b> menüsünden Paylaş'ı seç.</li>
         <li><b>Ana Ekrana Ekle</b>'yi seç. "Web Uygulaması Olarak Aç" seçeneği varsa açık kalsın. <b>Ekle</b>'ye bas.</li>
         <li>Ana ekrandaki ikonu aç: Ayarlar → <b>Yedekten geri yükle</b> → 1. adımda kaydettiğin dosyayı seç.</li>
         <li>Bundan sonra hep ikondan aç, bu Safari sekmesini kullanma.</li>
       </ol>`;
}

// ---------- version ----------
// the code running now is APP_VERSION; the service worker knows the newest version it has downloaded
function workerVersion() {
  const sw = navigator.serviceWorker?.controller;
  if (!sw) return Promise.resolve(null);
  return new Promise((resolve) => {
    const ch = new MessageChannel();
    const timer = setTimeout(() => resolve(null), 1500);
    ch.port1.onmessage = (e) => { clearTimeout(timer); resolve(e.data); };
    sw.postMessage({ type: "version" }, [ch.port2]);
  });
}
async function renderVersion() {
  const el = $("#s-version");
  if (!el) return;
  const list = (label, items, cls) => (items?.length ? `<div class="cl-group ${cls}"><b>${label}</b><ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : "");
  const entry = (c) => list("Eklendi", c.added, "add") + list("Değişti", c.changed, "chg") + list("Düzeltildi", c.fixed, "chg") + list("Kaldırıldı", c.removed, "rem");
  const cur = CHANGELOG.find((c) => c.v === APP_VERSION);
  const older = CHANGELOG.filter((c) => c.v < APP_VERSION);
  el.innerHTML = `<div class="ver-head">Sürüm <b>v${APP_VERSION}</b><span id="s-version-new"></span></div>
    ${cur ? `<div class="changelog"><div class="hint">Bu sürümde (${fmtDate(cur.date)})</div>${entry(cur)}
      ${older.length ? `<details><summary>Önceki sürümler</summary>${older.map((c) => `<div class="cl-old"><div class="hint">v${c.v} · ${fmtDate(c.date)}</div>${entry(c)}</div>`).join("")}</details>` : ""}</div>` : ""}`;
  const v = await workerVersion();
  if (v && v > APP_VERSION) $("#s-version-new").innerHTML = ` · <span class="ver-new">v${v} indirildi, uygulamayı kapatıp aç</span>`;
}

// ---------- misc ----------
function localStorageGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
function localStorageSet(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } }

function renderAll() {
  renderWorkout();
  renderNutrition();
  renderMeasure();
  if ($("#view-progress").classList.contains("active")) renderProgress();
  if ($("#view-settings").classList.contains("active")) renderSettings();
}

async function main() {
  db = await openDb();
  if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
  await seed();
  await seedLibrary();
  await loadCache();
  await ensurePrograms();
  await refreshNavy(); // waist days logged before neck carried forward get their body fat
  for (const id of ["#n-date", "#m-date"]) $(id).value = today();
  document.addEventListener("click", onDateNavClick);
  document.addEventListener("change", onDateNavChange);
  document.addEventListener("focusout", onDateNavBlur);
  try {
    const r = JSON.parse(localStorageGet("route") || "null"); // reopen where the app was left (iOS may kill it mid-workout)
    if (r) Object.assign(W, { screen: r.screen || "days", dayId: r.dayId, exId: r.exId });
  } catch { /* ignore */ }

  document.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => showView(b.dataset.view)));
  const wr = $("#w-root");
  wr.addEventListener("click", onWorkoutClick);
  wr.addEventListener("keydown", onWorkoutKey);
  wr.addEventListener("change", async (ev) => {
    if (ev.target.id === "w-past-date") { if (ev.target.value) openPast(ev.target.value); return; }
    if (ev.target.id !== "w-day-prog") return;
    const d = cache.days.find((x) => x.id === W.dayId);
    if (d) { await save("days", { ...d, program_id: ev.target.value }); toast("Gün taşındı"); }
  });
  // remember which older programs are unfolded across re-renders
  wr.addEventListener("toggle", (ev) => {
    const id = ev.target.dataset?.prog;
    if (!id) return;
    W.progOpen = W.progOpen || new Set();
    ev.target.open ? W.progOpen.add(id) : W.progOpen.delete(id);
  }, true);
  wr.addEventListener("input", (ev) => {
    if (ev.target.id !== "w-add-q") return;
    W.addQuery = ev.target.value;
    W.addExId = null;
    renderAddResults();
  });
  $("#back-btn").addEventListener("click", goBack);
  $("#rest-minus").addEventListener("click", () => {
    if (!rest.end || rest.done) return;
    rest.end = Math.max(Date.now(), rest.end - 30000); // under 30 s left: ends the rest now
    localStorageSet("rest", JSON.stringify(rest));
    tickRest();
  });
  $("#rest-plus").addEventListener("click", () => { if (rest.end) { rest.end = Math.max(rest.end, Date.now()) + 30000; rest.total = Math.max(rest.total || 0, rest.end - Date.now()); rest.done = false; localStorageSet("rest", JSON.stringify(rest)); requestWake(); tickRest(); } });
  $("#rest-skip").addEventListener("click", stopRest);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") return;
    if (openedOn !== today()) {
      openedOn = today(); W.date = today(); W.editingSetId = null;
      for (const id of ["#n-date", "#m-date"]) $(id).value = today();
      renderAll();
    } // midnight passed while the app was in background
    if (rest.end) { requestWake(); tickRest(); }
  });
  $("#n-save").addEventListener("click", saveNutrition);
  $("#view-nutrition").addEventListener("click", (ev) => { const b = ev.target.closest("[data-nt]"); if (b) onGoalEdit(b.dataset.nt); });
  for (const f of N_FIELDS) $("#n-" + f).addEventListener("input", renderTargets);
  renderTip();
  $("#n-tip").addEventListener("click", (ev) => { if (ev.target.id === "n-tip-next") { tipShift++; renderTip(); } });
  $("#n-notes-box").addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-act^='note-']");
    if (el) nutNoteAction(el.dataset.act, Number(el.dataset.i), $("#n-notes-box .note-input"));
  });
  $("#n-notes-box").addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" && ev.target.classList.contains("note-input")) { ev.preventDefault(); nutNoteAction("note-add", 0, ev.target); }
  });
  $("#n-calc-box").addEventListener("toggle", () => { if ($("#n-calc-box").open) renderCalc(); });
  $("#n-calc").addEventListener("input", onCalcInput);
  $("#n-calc").addEventListener("change", onCalcInput);
  $("#n-calc").addEventListener("click", async (ev) => {
    const g = ev.target.closest("[data-goal]");
    if (g) {
      const d = g.dataset;
      await save("profile", { ...profile(), id: "profile", goal: d.goal, target_kcal: +d.k, target_protein: +d.p, target_carb: +d.c, target_fat: +d.f });
      computeCalc();
      renderTargets();
      return toast(`Günlük hedef: ${d.goal} · ${Number(d.k).toLocaleString("tr-TR")} kcal, ${d.p} g protein`);
    }
    const b = ev.target.closest("[data-activity]");
    if (!b) return;
    await save("profile", { ...profile(), id: "profile", activity: b.dataset.activity });
    document.querySelectorAll("#c-activity button").forEach((x) => x.classList.toggle("active", x === b));
    computeCalc();
  });
  $("#n-list").addEventListener("click", (ev) => {
    const r = ev.target.closest("[data-nut-date]");
    if (!r) return;
    $("#n-date").value = r.dataset.nutDate;
    renderNutrition();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  $("#m-save").addEventListener("click", saveMeasure);
  $("#m-new").addEventListener("click", newMetric);
  $("#p-range").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-range]");
    if (b) { localStorageSet("range", b.dataset.range); renderProgress(); }
  });
  $("#p-metric-chips").addEventListener("click", (ev) => {
    const c = ev.target.closest("[data-chip]");
    if (c) toggleMetricChip(c.dataset.chip);
  });
  $("#s-export").addEventListener("click", exportFile);
  $("#s-profile-save").addEventListener("click", saveProfile);
  $("#s-suggest").addEventListener("change", async (ev) => {
    await save("profile", { ...profile(), id: "profile", suggest: ev.target.checked ? 1 : 0 });
    toast(ev.target.checked ? "Öneriler açık" : "Öneriler kapalı");
  });
  const setCustom = () => {
    const a = $("#p-from").value, b = $("#p-to").value;
    if (!a || !b) return;
    localStorageSet("rangeFrom", a <= b ? a : b);
    localStorageSet("rangeTo", a <= b ? b : a);
    renderProgress();
  };
  $("#p-from").addEventListener("change", setCustom);
  $("#p-cal").addEventListener("click", onCalendarClick);
  $("#p-badges").addEventListener("click", (ev) => {
    const t = ev.target.closest("[data-badge]");
    if (!t) return;
    document.querySelectorAll(".btile.sel").forEach((x) => x.classList.remove("sel"));
    t.classList.add("sel");
    $("#p-badge-info").textContent = badgeCache[+t.dataset.badge]?.info || "";
  });
  $("#p-to").addEventListener("change", setCustom);
  $("#s-restore").addEventListener("change", (e) => { if (e.target.files[0]) restoreFile(e.target.files[0]); e.target.value = ""; });
  $("#sync-badge").addEventListener("click", () => showView("settings"));
  $("#mode-banner").addEventListener("click", () => showView("settings"));
  $("#s-ex-q").addEventListener("input", renderExerciseList);
  $("#s-ex-groups").addEventListener("click", (ev) => {
    const g = ev.target.closest("[data-group]");
    if (g) { exGroup = exGroup === g.dataset.group ? null : g.dataset.group || null; renderExerciseList(); } // tap again to clear
  });
  $("#s-ex-new").addEventListener("click", async () => {
    const ex = await newExercise($("#s-ex-q").value.trim());
    if (ex) { $("#s-ex-q").value = ex.name; renderExerciseList(); toast(`${ex.name} eklendi`); }
  });
  $("#s-exercises").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-edit-ex]");
    if (b) return editExercise(b.dataset.editEx);
    const o = ev.target.closest("[data-open-ex]");
    if (o) { showView("workout"); go("exercise", { exId: o.dataset.openEx, dayId: null }); }
  });

  applyTheme(localStorageGet("theme"));
  renderScheme();
  $("#s-scheme").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-scheme-pick]");
    if (!b) return;
    localStorageSet("scheme", b.dataset.schemePick);
    if (typeof applyScheme === "function") applyScheme(b.dataset.schemePick);
    renderScheme();
  });
  $("#s-themes").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-theme-pick]");
    if (b) { localStorageSet("theme", b.dataset.themePick); applyTheme(b.dataset.themePick); }
  });
  renderMode();
  renderAll();
  restoreRest();
  updateBadge();

  if ("serviceWorker" in navigator) {
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", async () => {
      if (!hadController) return;
      const v = await workerVersion();
      toast(v && v !== APP_VERSION ? `Yeni sürüm yüklendi: v${v}. Şu an açık olan v${APP_VERSION}. Uygulamayı kapatıp aç.` : "Yeni sürüm yüklendi, uygulamayı kapatıp aç");
      renderVersion();
    });
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

// a failed write must never look like a successful one
window.addEventListener("unhandledrejection", (ev) => toast(`Kaydedilemedi: ${ev.reason?.message || "bilinmeyen hata"}. Uygulamayı kapatıp aç.`));
main().catch((e) => { $("#w-root").innerHTML = `<p class="hint empty-state">Veriler açılamadı: ${esc(e.message)}. Uygulamayı kapatıp tekrar aç; verilerin silinmedi.</p>`; });
