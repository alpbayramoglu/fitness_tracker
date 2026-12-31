#!/usr/bin/env python3
"""Fitness Log verisini salt okunur analiz eder. Hiçbir dosyaya ya da veritabanına yazmaz
(tek istisna: `program-yaz`, istenen yere yeni bir içe aktarma dosyası oluşturur).

Kaynak: --kaynak ile verilen dosya (.db ya da .json); verilmezse ~/fitness-tracker/fitness.db ile
~/Downloads içindeki fitness-export-*.json / fitness-backup-*.json dosyalarından en güncel olanı.
Bütün dönemler bugüne göre değil, verinin bittiği güne göre hesaplanır.

Komutlar (çıktı JSON):
  kaynak                      veri nereden okunuyor, ne kadar güncel
  hepsi [--gun 28]            değerlendirme için gereken her şey tek çıktıda
  ozet [--gun 28]             sıklık, kas grubu başına haftalık set (dolaylı dahil), seans süresi, hareketlerin durumu
  hareket AD [--son 12]       tek hareketin seans seans geçmişi, seanstaki sırası, programı ve notları
  beslenme [--gun 28]         kalori/protein, kilo eğilimi ve hata payı, tahmini koruma kalorisi, kompozisyon
  donem                       cut/bulk dönemleri: başı-sonu, hız, hedef hıza uyum, güç değişimi; hedefler
  program                     güncel programın günleri, tur başına ve fiilen yapılan haftalık set, süre
  yorgunluk [--gun 56]        hafta hafta yük ve performans, deload işaretleri, ağır squat/deadlift sonrası fark
  notlar [--gun 28]           notlar, o günün setleri ve nottan sonra ne olduğu
  program-yaz SPEC [--cikti] [--dene]  program tanımını denetler ve içe aktarma dosyası üretir (--dene: sadece denetler)

Dönem seçimi: --gun N ya da --baslangic YYYY-MM-DD [--bitis YYYY-MM-DD]
"""
import argparse
import difflib
import glob
import json
import os
import re
import sqlite3
import statistics
import sys
import time
import unicodedata
import uuid
from datetime import date, datetime, timedelta

HERE = os.path.dirname(os.path.realpath(__file__))
DB_DEFAULT = os.path.expanduser("~/fitness-tracker/fitness.db")
DOWNLOADS = os.path.expanduser("~/Downloads")
TABLES = ["exercises", "workouts", "sets", "nutrition", "metrics", "measurements",
          "days", "day_exercises", "exercise_notes", "profile", "programs", "phases", "goals", "cardio"]
GROUPS = ["Göğüs", "Sırt", "Omuz", "Biceps", "Triceps", "Ön kol", "Quadriceps", "Hamstring", "Kalça", "Baldır", "Karın", "Tüm vücut"]
HEAVY = re.compile(r"\bsquat\b|deadlift", re.I)
NOT_HEAVY = re.compile(r"hack|split|goblet|pendulum|belt|sissy|smith|v-squat|jump|pistol|romanian|stiff|single|"
                       r"dumbbell|\bdb\b|rack|leg press", re.I)
# same rule as the app (insights.js liftMode): these lifts carry the body weight too
BW_LIFT = re.compile(r"\b(pull-?ups?|chin-?ups?|muscle-?ups?|dips?)\b", re.I)
NOT_BW = re.compile(r"assisted|machine|band|bench", re.I)
DROPPED_DAYS = 21  # not trained for this long before the data ends: left the rotation
GAP_DAYS = 28      # a break this long starts a new comparison
UP, DOWN = 1.0, -2.5  # percent; one repetition is worth about 2.5% of an estimated 1RM


def is_heavy(name):
    return bool(HEAVY.search(name or "") and not NOT_HEAVY.search(name or ""))


# ---------- loading ----------

def read_payload(path):
    with open(path, encoding="utf-8") as f:
        payload = json.load(f)
    if not isinstance(payload, dict) or payload.get("format") != "fitness-export":
        return None
    return payload


def stamp_of(path):
    """When the data in this file was last updated (ISO), or None when it holds no training data."""
    try:
        if path.endswith(".db"):
            with sqlite3.connect(f"file:{path}?mode=ro", uri=True) as c:
                if not c.execute("SELECT COUNT(*) FROM sets").fetchone()[0]:
                    return None
                return c.execute("SELECT MAX(at) FROM imports").fetchone()[0] or ""
        p = read_payload(path)
        if not p or not p.get("tables", {}).get("sets"):
            return None  # e.g. a program file written by program-yaz
        return datetime.fromtimestamp((p.get("exported_at") or 0) / 1000).isoformat(timespec="seconds")
    except (sqlite3.Error, ValueError, OSError):
        return None


def candidates():
    files = glob.glob(os.path.join(DOWNLOADS, "fitness-export-*.json")) + glob.glob(os.path.join(DOWNLOADS, "fitness-backup-*.json"))
    files = sorted(files, key=os.path.getmtime, reverse=True)[:6]
    if os.path.exists(DB_DEFAULT):
        files.append(DB_DEFAULT)
    found = [(s, f) for f in files for s in [stamp_of(f)] if s is not None]
    return sorted(found, reverse=True)


def set_ids(path):
    if path.endswith(".db"):
        with sqlite3.connect(f"file:{path}?mode=ro", uri=True) as c:
            return {r[0] for r in c.execute("SELECT id FROM sets")}
    return {s["id"] for s in read_payload(path)["tables"]["sets"]}


def find_source(path=None):
    """Returns (path, note). The most recently updated source wins, not the first one that exists."""
    if path:
        return os.path.expanduser(path), None
    found = candidates()
    if not found:
        return (DB_DEFAULT if os.path.exists(DB_DEFAULT) else None), None
    note = None
    if len(found) > 1:
        a, b = set_ids(found[0][1]), set_ids(found[1][1])
        if a and b and len(a & b) < 0.05 * min(len(a), len(b)):
            note = (f"En güncel dosya ({os.path.basename(found[0][1])}) ile bir önceki kaynak ({os.path.basename(found[1][1])}) "
                    "neredeyse hiç ortak set içermiyor; başka birinin dosyası olabilir. Kimin verisi olduğunu sor.")
    return found[0][1], note


def load(path):
    """Returns ({table: [rows without deleted]}, meta). Deleted days, programs and plan rows stay under "_all" for history."""
    raw = {t: [] for t in TABLES}
    meta = {"kaynak": path}
    if path.endswith(".db"):
        conn = sqlite3.connect(f"file:{path}?mode=ro", uri=True)  # read-only
        conn.row_factory = sqlite3.Row
        have = {r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type='table'")}
        for t in TABLES:
            if t in have:
                raw[t] = [dict(r) for r in conn.execute(f"SELECT * FROM {t}")]
        if "imports" in have:
            meta["son_guncelleme"] = conn.execute("SELECT MAX(at) FROM imports").fetchone()[0]
        conn.close()
    else:
        payload = read_payload(path)
        if not payload:
            sys.exit("Bu dosya bir Fitness Log export dosyası değil.")
        for t in TABLES:
            raw[t] = payload.get("tables", {}).get(t, [])
        if payload.get("exported_at"):
            meta["son_guncelleme"] = datetime.fromtimestamp(payload["exported_at"] / 1000).isoformat(timespec="seconds")
    data = {t: [r for r in rows if not r.get("deleted")] for t, rows in raw.items()}
    data["_all"] = {t: raw[t] for t in ("days", "programs", "day_exercises")}
    return data, meta


# ---------- helpers ----------

def e1rm(kg, reps, rir):
    if not kg or not reps:
        return 0.0
    return kg * (1 + (reps + (rir or 0)) / 30)


def D_(ds):
    return date.fromisoformat(ds[:10])


def gap(a, b):
    return (D_(b) - D_(a)).days


def shift(ds, n):
    return (D_(ds) + timedelta(days=n)).isoformat()


def week_key(ds):
    d = D_(ds)
    return (d - timedelta(days=d.weekday())).isoformat()


def ms_date(ms):
    """Local date of a millisecond stamp; small numbers are placeholders of seeded rows, not dates."""
    return datetime.fromtimestamp(ms / 1000).date().isoformat() if ms and ms > 1e12 else None


def fold(s):
    s = unicodedata.normalize("NFD", str(s or "").lower())
    return "".join(c for c in s if not unicodedata.combining(c)).replace("ı", "i")


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", fold(s)).strip("-")


def num(x):
    return f"{x:g}" if isinstance(x, (int, float)) else str(x)


def set_txt(x):
    return f'{num(x.get("weight_kg") or 0)}x{x["reps"]}' + (f'@{num(x["rir"])}' if x.get("rir") is not None else "")


def lines(t):
    return [x.strip() for x in str(t or "").split("\n") if x.strip()]


def pct(a, b):
    return round((b / a - 1) * 100, 1) if a else None


def trend(points):
    """Least squares over [(date, value)]: weekly change, its standard error, and the fitted value at the last point."""
    if len(points) < 2 or points[0][0] == points[-1][0]:
        return None
    xs, ys = [D_(d).toordinal() for d, _ in points], [v for _, v in points]
    mx, my = statistics.mean(xs), statistics.mean(ys)
    sxx = sum((x - mx) ** 2 for x in xs)
    slope = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sxx
    se = None
    if len(points) > 2:
        se = (sum((y - my - slope * (x - mx)) ** 2 for x, y in zip(xs, ys)) / (len(points) - 2) / sxx) ** 0.5
    return {"hafta": slope * 7, "hata": se * 7 if se is not None else None, "simdi": my + slope * (xs[-1] - mx), "gun": xs[-1] - xs[0]}


# A compound set also works other muscles; those count as half a set there ("fractional" counting, see rehber.md [Pelland 2025]).
# Which lifts count for which muscle is our own simplification.
def indirect(group, name):
    n = name or ""
    has = lambda p: re.search(p, n, re.I)
    if group == "Göğüs" and has(r"press|push-?up|\bdips?\b") and not has(r"fly|pec deck|crossover|pullover"):
        return ["Triceps", "Omuz"]
    if group == "Omuz" and has(r"press") and not has(r"raise|rear|fly"):
        return ["Triceps"]
    if group == "Sırt":
        if has(r"deadlift"):
            return ["Kalça", "Hamstring"]
        if has(r"\brows?\b|pull-?ups?|chin-?ups?|pull-?downs?") and not has(r"pullover|straight|stiff-arm|face pull"):
            return ["Biceps"]
    if group == "Quadriceps" and has(r"squat|press|lunge|step-?up|split"):
        return ["Kalça"]
    if group == "Hamstring" and has(r"deadlift|\brdl\b|good morning"):
        return ["Kalça"]
    if group == "Triceps" and has(r"close-?grip.*(bench|press)|\bdips?\b|jm press"):
        return ["Göğüs"]
    return []


# the app's 15 starter exercises (ids from app.js SEED_EXERCISES)
STARTERS = {"bench": ("Bench Press", "Göğüs"), "incline_db": ("Incline Dumbbell Press", "Göğüs"), "squat": ("Squat", "Quadriceps"),
            "deadlift": ("Deadlift", "Sırt"), "rdl": ("Romanian Deadlift", "Hamstring"), "leg_press": ("Leg Press", "Quadriceps"),
            "ohp": ("Overhead Press", "Omuz"), "lateral": ("Lateral Raise", "Omuz"), "pullup": ("Pull-up", "Sırt"),
            "row": ("Barbell Row", "Sırt"), "lat_pd": ("Lat Pulldown", "Sırt"), "curl": ("Biceps Curl", "Biceps"),
            "triceps_pd": ("Triceps Pushdown", "Triceps"), "leg_curl": ("Leg Curl", "Hamstring"), "calf_raise": ("Calf Raise", "Baldır")}


class Data:
    def __init__(self, data, meta=None):
        self.d = data
        self.meta = meta or {}
        self.library = library_index()
        # names for ids the file itself does not carry: starters and the built-in library
        self.ex = {f"ex-{k}": {"id": f"ex-{k}", "name": n, "muscle_group": g} for k, (n, g) in STARTERS.items()}
        self.ex.update({i: {"id": i, "name": n, "muscle_group": g} for i, g, n in self.library.values()})
        self.ex.update({e["id"]: e for e in data["exercises"]})
        self.wo = {w["id"]: w for w in data["workouts"]}
        self.day_all = {d["id"]: d for d in data["_all"]["days"]}
        self.prog_all = {p["id"]: p for p in data["_all"]["programs"]}
        self.weights = self.series("metric-weight")
        self.sets, self._by_ex, self._sess = [], {}, {}
        for s in data["sets"]:
            w = self.wo.get(s["workout_id"])
            if w and s.get("reps"):
                e = self.ex.get(s["exercise_id"]) or {}
                self.sets.append(dict(s, date=w["date"], day_id=w.get("day_id"), group=e.get("muscle_group") or "Diğer", name=e.get("name") or "?"))
        self.sets.sort(key=lambda s: (s["date"], s.get("created_at") or 0, s.get("set_no") or 0))
        self.order = {}  # (date, exercise) -> place in that day's session
        seen = {}
        for s in self.sets:
            self._by_ex.setdefault(s["exercise_id"], []).append(s)
            day = seen.setdefault(s["date"], [])
            if s["exercise_id"] not in day:
                day.append(s["exercise_id"])
                self.order[(s["date"], s["exercise_id"])] = len(day)
        self.dates = sorted(seen)
        self.day_ex = {d: set(ids) for d, ids in seen.items()}
        # everything is measured back from the day the data ends, so an old export is not read as weeks of missed training
        today = date.today().isoformat()
        stamp = (self.meta.get("son_guncelleme") or "")[:10]
        last = max([x["date"] for t in ("nutrition", "measurements") for x in data[t] if x["date"] <= today] + self.dates[-1:] or [today])
        self.end = min(today, max(stamp, last)) if stamp else min(today, last)

    def series(self, metric):
        return sorted((m["date"], m["value"]) for m in self.d["measurements"] if m["metric_id"] == metric and m.get("value") is not None)

    def on(self, series, ds):
        """Value on a date: the last one on or before it, else the first ever."""
        v = series[0][1] if series else None
        for d, x in series:
            if d > ds:
                break
            v = x
        return v

    def mode(self, ex_id):
        name = (self.ex.get(ex_id) or {}).get("name") or ""
        if BW_LIFT.search(name) and not NOT_BW.search(name) and self.weights:
            return "vücut ağırlığı dahil"
        return "kg" if any(s.get("weight_kg") for s in self._by_ex.get(ex_id, [])) else "tekrar"

    def program_of(self, day_id):
        day = self.day_all.get(day_id) or {}
        return day.get("program_id") or None

    def program_name(self, pid):
        return (self.prog_all.get(pid) or {}).get("name") or "programsız"

    def sessions(self, ex_id):
        """Every session of an exercise, oldest first. Score: estimated 1RM with RIR (plus body weight for pull-ups/dips) or reps."""
        if ex_id in self._sess:
            return self._sess[ex_id]
        mode, by = self.mode(ex_id), {}
        for s in self._by_ex.get(ex_id, []):
            by.setdefault(s["date"], []).append(s)
        out = []
        for d in sorted(by):
            bw = self.on(self.weights, d) if mode.startswith("vücut") else 0
            score = lambda x: (x["reps"] + (x.get("rir") or 0)) if mode == "tekrar" else e1rm((x.get("weight_kg") or 0) + bw, x["reps"], x.get("rir"))
            best = max(by[d], key=score)
            out.append({"tarih": d, "skor": round(score(best), 1), "en_iyi": set_txt(best), "setler": [set_txt(x) for x in by[d]], "skorlar": [score(x) for x in by[d]],
                        "sira": self.order[(d, ex_id)], "program": self.program_of(by[d][0].get("day_id")), "day_id": by[d][0].get("day_id")})
        self._sess[ex_id] = out
        return out

    def day_items(self, day_id):
        return sorted([i for i in self.d["day_exercises"] if i["day_id"] == day_id], key=lambda i: i.get("sort_order") or 0)

    def plan_on(self, day_id, ds):
        """The plan of a day as it was on that date (same rule as the app's planItemsOn)."""
        out = []
        for it in self.d["_all"]["day_exercises"]:
            if it["day_id"] != day_id:
                continue
            first = self._by_ex.get(it["exercise_id"])
            start = ms_date(it.get("created_at")) or (first[0]["date"] if first else ms_date(it.get("updated_at")))
            if start and ds < start:
                continue
            if it.get("deleted") and not (ms_date(it.get("updated_at")) and ds < ms_date(it["updated_at"])):
                continue
            out.append(it)
        return out

    def minutes(self, ds):
        """First set to last set, without breaks over 30 minutes (interrupted, or typed in later). None when it cannot be measured."""
        t = sorted(s["created_at"] for s in self.sets if s["date"] == ds and s.get("created_at"))
        m = sum(g for g in ((b - a) / 60000 for a, b in zip(t, t[1:])) if g <= 30) if len(t) >= 5 else 0
        return round(m) if 10 <= m <= 240 else None

    def current_program(self):
        """The program trained last (or created last), like the app's list."""
        last = {}
        for s in self.sets:
            p = self.program_of(s.get("day_id"))
            if p:
                last[p] = s["date"]
        progs = sorted(self.d["programs"], key=lambda p: max(ms_date(p.get("created_at")) or "", last.get(p["id"], "")), reverse=True)
        return progs[0] if progs else None


class Window:
    def __init__(self, D, days, start=None, end=None):
        self.until = min(end, D.end) if end else D.end
        self.since = start or shift(self.until, -(days - 1))
        if self.since > self.until:
            sys.exit("Başlangıç tarihi bitişten (ya da verinin son gününden) sonra.")
        self.days = gap(self.since, self.until) + 1
        # someone who started inside the window is not charged for the weeks before the first workout
        first = D.dates[0] if D.dates else self.since
        self.weeks = max(1.0, (gap(max(self.since, min(first, self.until)), self.until) + 1) / 7)

    def has(self, ds):
        return self.since <= ds <= self.until

    def before(self, D):
        """The window of the same length right before this one, or None when there is no training that far back."""
        end = shift(self.since, -1)
        start = shift(end, -(self.days - 1))
        return Window(D, self.days, start, end) if D.dates and D.dates[0] <= start else None

    def info(self):
        return {"baslangic": self.since, "bitis": self.until, "gun": self.days}


def volume(D, win):
    """Weekly sets per muscle group: direct, with indirect halves, and days per week."""
    direct, extra, days = {}, {}, {}
    for s in D.sets:
        if not win.has(s["date"]):
            continue
        direct[s["group"]] = direct.get(s["group"], 0) + 1
        days.setdefault(s["group"], set()).add(s["date"])
        for g in indirect(s["group"], s["name"]):
            extra[g] = extra.get(g, 0) + 0.5
    r = lambda x: round(x / win.weeks, 1)
    return {g: {"set": r(direct.get(g, 0)), "dolayli_dahil": r(direct.get(g, 0) + extra.get(g, 0)), "gun": r(len(days.get(g, ())))}
            for g in set(direct) | set(extra)}


# ---------- progress of one exercise ----------

def new_context(D, hist, i):
    """Why session i cannot be compared with the one before it: a really different program, or a long break. None when it can."""
    a, b = hist[i - 1], hist[i]
    if gap(a["tarih"], b["tarih"]) > GAP_DAYS:
        return f'{gap(a["tarih"], b["tarih"])} gün ara'
    if a["program"] == b["program"]:
        return None
    # a renamed or copied program keeps the same exercises around this one; that is not a new start
    now = D.day_ex[b["tarih"]]
    for h in hist[max(0, i - 6):i]:
        old = D.day_ex[h["tarih"]]
        if gap(h["tarih"], b["tarih"]) <= GAP_DAYS and len(now & old) / len(now | old) >= 0.6:
            return None
    return f'program değişti: {D.program_name(a["program"])} → {D.program_name(b["program"])}'


def progress(D, ex_id, until):
    """Compares the last sessions with as many before them, only inside the same program and without a long break between."""
    hist = [h for h in D.sessions(ex_id) if h["tarih"] <= until]
    if not hist:
        return None
    if gap(hist[-1]["tarih"], until) > DROPPED_DAYS:
        return {"durum": "bırakıldı"}
    start, why = 0, None
    for i in range(len(hist) - 1, 0, -1):
        why = new_context(D, hist, i)
        if why:
            start = i
            break
    pool, out = hist[start:], {}
    if why:
        out["yeni_baslangic"] = f'{pool[0]["tarih"]} {why}'
        a, b = statistics.median(h["sira"] for h in hist[max(0, start - 3):start]), statistics.median(h["sira"] for h in pool[-3:])
        if abs(a - b) >= 2:
            out["sira_degisti"] = f"seansta {num(a)}. → {num(b)}. sıra"
    if len(pool) < 4:
        return {"durum": "erken", "kiyas_seansi": len(pool), **out}
    n = 3 if len(pool) >= 6 else 2
    recent, before = pool[-n:], pool[-2 * n:-n]
    best = pct(max(h["skor"] for h in before), max(h["skor"] for h in recent))
    # the same number of sets on both sides: an added or dropped set must not move the average
    k = min(len(h["skorlar"]) for h in recent + before)
    mean = lambda hs: statistics.mean(statistics.mean(h["skorlar"][:k]) for h in hs)
    avg = pct(mean(before), mean(recent))
    if best is None:
        return {"durum": "belirsiz", **out}
    s = [h["skor"] for h in pool]
    streak = s[-1] < s[-2] < s[-3] < s[-4]
    # a best set from three sessions ago can hide a real drop, so the average of the sets and a losing streak count too
    if best <= DOWN or streak or (best < UP and avg <= 2 * DOWN):
        state = "düşüyor"
    else:
        state = "yükseliyor" if best >= UP or (best > -UP and avg >= 1.5) else "yerinde"
    out = {"durum": state, "en_iyi_set_yuzde": best, "ortalama_set_yuzde": avg, "kiyas_seansi": n, **out}
    if streak:
        out["ust_uste_3_dusus"] = True
    stood = len(s) - 1 - max(range(len(s)), key=lambda i: (s[i], -i))
    if state == "yerinde" and stood >= 4:
        out["durum"], out["en_iyiden_beri_seans"] = "plato", stood
    return out


def note_rows(D, ex_id, win):
    return [(n["date"], l) for n in sorted(D.d["exercise_notes"], key=lambda n: n["date"])
            if n["exercise_id"] == ex_id and win.has(n["date"]) for l in lines(n.get("notes"))]


# ---------- commands ----------

def cmd_kaynak(D, meta):
    upd = meta.get("son_guncelleme")
    age = (date.today() - D_(upd)).days if upd else None
    warn = [w for w in [
        meta.get("kisi_uyarisi"),
        "Arşivde antrenman kaydı yok: telefondan export alıp Mac'e yükle ya da --kaynak ile dosya ver." if not D.sets else None,
        f"Veri {age} gün önce güncellenmiş. Dönemler {D.end} tarihinden geriye sayıldı; telefondan yeni export almak iyi olur."
        if D.sets and age is not None and age > 3 else None,
        "Uygulamanın hareket kütüphanesi (library.js) bulunamadı: bazı hareket adları '?' görünebilir ve program-yaz bilinen hareketleri "
        "'yeni' sayar. Skill klasörünü kopyalamak yerine repoyu klonlayıp klasöre symlink ver." if not D.library else None] if w]
    prof = (D.d["profile"] or [{}])[0]
    return {**{k: v for k, v in meta.items() if k != "kisi_uyarisi"}, "guncellikten_bu_yana_gun": age, "verinin_son_gunu": D.end,
            "antrenman_gunu": len(D.dates), "ilk_antrenman": D.dates[0] if D.dates else None, "son_antrenman": D.dates[-1] if D.dates else None,
            "set": len(D.sets), "olcum": len(D.d["measurements"]), "beslenme_gunu": len(D.d["nutrition"]),
            "profil": {k: prof.get(k) for k in ("sex", "birth_year", "height_cm") if prof.get(k)}, "uyari": " ".join(warn) or None}


def cmd_ozet(D, win):
    ps = [s for s in D.sets if win.has(s["date"])]
    dates = sorted({s["date"] for s in ps})
    prev = win.before(D)
    now, old = volume(D, win), volume(D, prev) if prev else {}
    muscles = [{"grup": g, **v, "onceki_donem_set": old.get(g, {}).get("set", 0) if prev else None}
               for g, v in sorted(now.items(), key=lambda x: -x[1]["set"])]
    exercises = []
    for ex_id in {s["exercise_id"] for s in ps}:
        inside = [h for h in D.sessions(ex_id) if win.has(h["tarih"])]
        row = {"hareket": D.ex.get(ex_id, {}).get("name") or "?", "grup": D.ex.get(ex_id, {}).get("muscle_group"), "seans": len(inside),
               "ilk": f'{inside[0]["tarih"]}: {" ".join(inside[0]["setler"])}', "son": f'{inside[-1]["tarih"]}: {" ".join(inside[-1]["setler"])}',
               **progress(D, ex_id, win.until)}
        if D.mode(ex_id) != "kg":
            row["olcu"] = D.mode(ex_id)
        notes = note_rows(D, ex_id, win)
        if notes:
            row["notlar"] = [f"{d}: {l}" for d, l in notes[-3:]]
        exercises.append(row)
    exercises.sort(key=lambda x: (-x["seans"], x["hareket"]))
    change = {}
    for x in exercises:  # the same program change on every row says nothing new: name it once
        if "program değişti" in x.get("yeni_baslangic", ""):
            d, what = x["yeni_baslangic"].split(" ", 1)
            change[what] = min(change.get(what, d), d)
            x["yeni_baslangic"] = f"{d} program değişti"
    status = {}
    for x in exercises:
        status.setdefault(x["durum"], []).append(x["hareket"])
    # the plan of the trained days, as it was on those dates, against what was done
    planned, done, skipped = {}, {}, {}
    for d in dates:
        day_id = next((s["day_id"] for s in ps if s["date"] == d and s.get("day_id")), None)
        did = {s["exercise_id"] for s in ps if s["date"] == d}
        for it in D.plan_on(day_id, d) if day_id else []:
            e = D.ex.get(it["exercise_id"]) or {}
            planned[e.get("muscle_group") or "Diğer"] = planned.get(e.get("muscle_group") or "Diğer", 0) + (it.get("target_sets") or 0)
            if it["exercise_id"] not in did:
                skipped[e.get("name") or "?"] = skipped.get(e.get("name") or "?", 0) + 1
    for s in ps:
        done[s["group"]] = done.get(s["group"], 0) + 1
    rirs = [s["rir"] for s in ps if s.get("rir") is not None]
    mins = [m for m in (D.minutes(d) for d in dates) if m]
    cardio = {}
    for c in D.d["cardio"]:
        if win.has(c["date"]):
            k = cardio.setdefault(c.get("kind") or "?", {"seans": 0, "dakika": 0, "mesafe": 0})
            k["seans"] += 1
            k["dakika"] = round(k["dakika"] + (c.get("duration_s") or 0) / 60)
            k["mesafe"] = round(k["mesafe"] + (c.get("distance") or 0), 1)
    return {"donem": win.info(), "antrenman_gunu": len(dates), "haftada_antrenman": round(len(dates) / win.weeks, 1),
            "onceki_donem_haftada_antrenman": round(sum(1 for d in D.dates if prev.has(d)) / prev.weeks, 1) if prev else None,
            "son_antrenmandan_beri_gun": gap(D.dates[-1], D.end) if D.dates else None,
            "seans_suresi_dk": {"ortanca": round(statistics.median(mins)), "en_uzun": max(mins), "olculen_seans": len(mins),
                                "not": "ilk setten son sete; ısınma ve hazırlık hariç"} if mins else None,
            "toplam_set": len(ps), "seans_basina_set": round(len(ps) / len(dates), 1) if dates else 0,
            "kas_gruplari_haftalik": muscles,
            "kas_gruplari_not": "set = doğrudan çalışan set. dolayli_dahil = bileşik hareketlerin yardımcı kasa verdiği setler 0,5 sayılarak. gun = haftada kaç gün.",
            "plan_uyumu": {"planlanan": planned, "yapilan": done, "atlanan_hareketler": skipped},
            "rir_ortalama": round(statistics.mean(rirs), 2) if rirs else None,
            "rir0_orani_yuzde": round(sum(1 for r in rirs if r == 0) / len(rirs) * 100, 1) if rirs else None,
            "kardiyo": cardio, "program_degisimi": [f"{d} {w}" for w, d in change.items()] or None, "durum_ozeti": status,
            "durum_not": "Son 2-3 seans, aynı sayıda önceki seansla kıyaslanır; sadece aynı program içinde ve uzun ara yoksa. en_iyi_set_yuzde en iyi setin, "
                         "ortalama_set_yuzde bütün setlerin tahmini 1RM farkı; bir tekrar yaklaşık %2,5. plato = en az 4 seanstır yeni en iyi yok ve setler de artmıyor. "
                         "erken = kıyas için 4 seans dolmadı. Makine ve varyasyon değişimini betik bilemez, notlara ve profile bak.",
            "hareketler": exercises}


def cmd_hareket(D, query, last):
    q = fold(query)
    used = {i: D.ex.get(i, {}).get("name") or "?" for i in D._by_ex}
    hits = [i for i, n in used.items() if fold(n) == q] or [i for i, n in used.items() if all(w in fold(n) for w in q.split())]
    if not hits:
        near = difflib.get_close_matches(q, [fold(n) for n in used.values()], 5, 0.5)
        sys.exit(f'"{query}" kayıtlarda yok. Yakın adlar: ' + (", ".join(n for n in used.values() if fold(n) in near) or "yok"))
    if len(hits) > 1:
        rows = sorted(((D.sessions(i)[-1]["tarih"], len(D.sessions(i)), used[i]) for i in hits), reverse=True)
        return {"birden_fazla_hareket": [f"{n} ({c} seans, son {d})" for d, c, n in rows], "not": "Tam adıyla tekrar sor."}
    ex_id = hits[0]
    hist = D.sessions(ex_id)
    notes = {}
    for n in D.d["exercise_notes"]:
        if n["exercise_id"] == ex_id:
            notes.setdefault(n["date"], []).extend(lines(n.get("notes")))
    for w in D.d["workouts"]:
        if lines(w.get("notes")) and any(h["tarih"] == w["date"] for h in hist):
            notes.setdefault(w["date"], []).extend("(antrenman) " + l for l in lines(w["notes"]))
    rows = []
    for h in hist[-last:]:
        rows.append({"tarih": h["tarih"], "setler": " ".join(h["setler"]), "skor": h["skor"], "sira": h["sira"],
                     "gun": (D.day_all.get(h["day_id"]) or {}).get("name"), "program": D.program_name(h["program"]),
                     **({"not": notes[h["tarih"]]} if notes.get(h["tarih"]) else {})})
    best = max(hist, key=lambda h: h["skor"])
    swaps = [f'{D.ex.get(i["replaces"], {}).get("name") or "?"} yerine geldi' for i in D.d["_all"]["day_exercises"]
             if i.get("replaces") and i["exercise_id"] == ex_id]
    swaps += [f'yerine {D.ex.get(i["exercise_id"], {}).get("name") or "?"} geldi' for i in D.d["_all"]["day_exercises"] if i.get("replaces") == ex_id]
    return {"hareket": used[ex_id], "grup": D.ex.get(ex_id, {}).get("muscle_group"),
            "olcu": {"kg": "tahmini 1RM (kg, RIR dahil)", "tekrar": "tekrar + RIR"}.get(D.mode(ex_id), "tahmini 1RM (vücut ağırlığı ve RIR dahil)"),
            "tum_zamanlar_en_iyi": {"tarih": best["tarih"], "set": best["en_iyi"], "skor": best["skor"]},
            "ilk_kez": hist[0]["tarih"], "seans_toplam": len(hist), "durum": progress(D, ex_id, D.end), "muadil": sorted(set(swaps)) or None, "seanslar": rows}


def cmd_beslenme(D, win):
    # the export day is still running, so its calories and steps are not a full day
    partial = D.end if (D.meta.get("son_guncelleme") or "")[:10] == win.until else None
    nut = [n for n in D.d["nutrition"] if win.has(n["date"]) and n["date"] != partial]

    def avg(f, rows=nut):
        v = [n[f] for n in rows if n.get(f) is not None]
        return round(statistics.mean(v)) if v else None
    w = [(d, v) for d, v in D.weights if win.has(d)]
    t = trend(w)
    kcal_rows = [n for n in nut if n.get("kcal")]
    kcal, prot = avg("kcal"), avg("protein_g")
    # hours of the night before; complete on the export day too
    slept = [(n["date"], n["sleep_h"]) for n in D.d["nutrition"] if win.has(n["date"]) and n.get("sleep_h") is not None]
    sleep_wk = {}
    for d, h in slept:
        sleep_wk.setdefault(week_key(d), []).append(h)
    maint = band = None
    if kcal and t and len(w) >= 4 and t["gun"] >= 14 and len(kcal_rows) >= 7:
        maint = round((kcal - t["hafta"] * 1100) / 10) * 10  # 7700 kcal per kg, per day of the week
        band = round(t["hata"] * 1100 / 10) * 10 if t["hata"] is not None else None
    bf, waist = D.series("metric-body_fat"), D.series("metric-waist")
    kg, prof = D.weights[-1] if D.weights else None, (D.d["profile"] or [{}])[0]
    lean = round(D.on(D.weights, bf[-1][0]) * (1 - bf[-1][1] / 100), 1) if D.weights and bf else None
    edges = [{"tarih": p[k], "olay": f'{p["name"]} {"başladı" if k == "start" else "bitti"}'} for p in D.d["phases"] for k in ("start", "end")
             if p.get(k) and win.since < p[k] < win.until]
    weeks = {}
    for n in kcal_rows:
        weeks.setdefault(week_key(n["date"]), []).append(n)
    warn = [x for x in [
        "Kilo eğilimi ve koruma kalorisi için veri az (4 tartı ve 2 hafta gerekir). Daha uzun dönem ver ya da `donem` çıktısını kullan." if not t or len(w) < 4 or t["gun"] < 14 else None,
        f"{len(nut)} günün {len(kcal_rows)} tanesinde kalori var; ortalama eksik günleri yansıtmaz." if nut and len(kcal_rows) < 0.8 * len(nut) else None,
        "Dönem içinde cut/bulk geçişi var: kilo değişiminin bir kısmı su ve glikojen, koruma kalorisi tahmini sapar. Dönemi --baslangic/--bitis ile ayır." if edges else None] if x]
    if band and band > 200:
        warn.append(f"Koruma kalorisi tahmininin hata payı büyük (±{band} kcal); tek başına kalori kararı verme.")
    return {"donem": win.info(), "kalori_kayitli_gun": len(kcal_rows), "ortalama_kcal": kcal, "ortalama_protein_g": prot,
            "protein_g_kg": round(prot / kg[1], 2) if prot and kg else None, "protein_g_yagsiz_kg": round(prot / lean, 2) if prot and lean else None,
            "ortalama_adim": avg("steps"),
            "uyku": {"ortalama_saat": round(statistics.mean(h for _, h in slept), 1), "gun": len(slept), "alti_saatten_az_gun": sum(1 for _, h in slept if h < 6),
                     "hafta_hafta": [{"hafta": k, "gun": len(v), "saat": round(statistics.mean(v), 1)} for k, v in sorted(sleep_wk.items())]} if slept else None,
            "hafta_hafta": [{"hafta": k, "gun": len(v), "kcal": avg("kcal", v), "protein": avg("protein_g", v), "adim": avg("steps", v)} for k, v in sorted(weeks.items())],
            "kilo_son": {"tarih": kg[0], "kg": kg[1]} if kg else None,
            "bel_son": {"tarih": waist[-1][0], "cm": waist[-1][1]} if waist else None,
            "yag_orani_son": {"tarih": bf[-1][0], "yuzde": bf[-1][1]} if bf else None, "yagsiz_kutle_son": lean,
            "tarti_sayisi": len(w), "kilo_haftalik_degisim_kg": round(t["hafta"], 2) if t else None,
            "kilo_hata_payi_kg": round(t["hata"], 2) if t and t["hata"] is not None else None,
            "kilo_haftalik_degisim_yuzde": round(t["hafta"] / w[0][1] * 100, 2) if t else None,
            "tahmini_koruma_kcal": maint, "koruma_hata_payi_kcal": band, "donem_gecisi": edges or None, "uyari": warn or None,
            "hedef": {k: prof.get(k) for k in ["goal", "target_kcal", "target_protein", "target_carb", "target_fat"] if prof.get(k)}}


def cmd_donem(D):
    out = []
    ends = lambda s: {"ilk": s[0][1], "son": s[-1][1], "fark": round(s[-1][1] - s[0][1], 1)} if len(s) >= 2 else None
    for p in sorted(D.d["phases"], key=lambda p: p["start"]):
        if p["start"] > D.end:
            out.append({"ad": p["name"], "tur": p["kind"], "baslangic": p["start"], "bitis": p.get("end"), "not": "henüz başlamadı"})
            continue
        win = Window(D, 0, p["start"], min(p.get("end") or D.end, D.end))
        cut = lambda m: [(d, v) for d, v in D.series(m) if win.has(d)]
        w, bf = cut("metric-weight"), cut("metric-body_fat")
        lean = [(d, round(kg * (1 - b[1] / 100), 1)) for d, kg in w for b in [min(bf, key=lambda x: abs(gap(x[0], d)))] if abs(gap(b[0], d)) <= 3] if bf else []
        kc = [n["kcal"] for n in D.d["nutrition"] if n.get("kcal") and win.has(n["date"])]
        t = trend(w) if len(w) >= 4 else None
        t = t if t and t["gun"] >= 13 else None
        lifts = []
        for ex_id in {s["exercise_id"] for s in D.sets if win.has(s["date"])}:
            ss = [h for h in D.sessions(ex_id) if win.has(h["tarih"])]
            if len(ss) >= 4:
                lifts.append((len(ss), {"hareket": D.ex[ex_id]["name"], "seans": len(ss), "ilk": ss[0]["en_iyi"], "son": ss[-1]["en_iyi"],
                                        "degisim_yuzde": pct(ss[0]["skor"] + ss[1]["skor"], ss[-1]["skor"] + ss[-2]["skor"])}))
        rate = None
        lo, hi = p.get("rate_min"), p.get("rate_max")
        if (lo is not None or hi is not None) and p["kind"] != "maintain":
            lo, hi = sorted([lo if lo is not None else hi, hi if hi is not None else lo])
            sign = -1 if p["kind"] == "cut" else 1
            state = "henüz belli değil"
            if t:  # outside the band only when the measurement error cannot explain it (same rule as the app)
                v, se = t["hafta"] * sign, t["hata"] or 0
                state = "hedeften hızlı" if v - se > hi else "hedeften yavaş" if v + se < lo else "yolunda" if lo <= v <= hi or se <= 0.1 else "henüz net değil"
            rate = {"hedef_kg_hafta": [lo * sign, hi * sign], "durum": state}
        out.append({"ad": p["name"], "tur": p["kind"], "baslangic": p["start"], "bitis": p.get("end"), "suruyor": not p.get("end") or p["end"] >= D.end,
                    "hafta": round(win.days / 7, 1), "ortalama_kcal": round(statistics.mean(kc)) if kc else None, "kalori_kayitli_gun": len(kc),
                    "kilo": ends(w), "bel": ends(cut("metric-waist")), "yag_orani": ends(bf), "yagsiz_kutle": ends(lean),
                    "kilo_haftalik_kg": round(t["hafta"], 2) if t else None, "hata_payi": round(t["hata"], 2) if t and t["hata"] is not None else None,
                    "tahmini_koruma_kcal": round((statistics.mean(kc) - t["hafta"] * 1100) / 10) * 10 if t and len(kc) >= 14 else None,
                    "hedef_hiz": rate, "haftada_antrenman": round(sum(1 for d in D.dates if win.has(d)) / win.weeks, 1),
                    "guc": [x for _, x in sorted(lifts, key=lambda x: -x[0])[:6]]})
    goals = []
    names = {m["id"]: m for m in D.d["metrics"]}
    for g in D.d["goals"]:
        if g.get("kind") == "lift":
            hist = D.sessions(g.get("exercise_id"))
            goals.append({"hedef": f'{D.ex.get(g.get("exercise_id"), {}).get("name") or "?"} {num(g.get("target") or 0)} kg × {g.get("reps") or 1}',
                          "son_3_seansin_en_iyisi": max(hist[-3:], key=lambda h: h["skor"])["en_iyi"] if hist else None})
        else:
            s, m = D.series(g.get("metric_id")), names.get(g.get("metric_id")) or {}
            goals.append({"hedef": f'{m.get("name") or "?"} {num(g.get("target"))} {m.get("unit") or ""}'.strip(), "baslangic": g.get("start"),
                          "simdi": s[-1][1] if s else None, "olcum_tarihi": s[-1][0] if s else None})
    now = [x["ad"] for x in out if x.get("suruyor")]
    return {"guncel_donem": now[-1] if now else None, "donemler": out, "hedefler": goals,
            "uyari": None if now else "Uygulamada süren bir cut/bulk/koruma dönemi yok. Dönem ve hedef hız girilirse gidişat izlenebilir.",
            "not": "Dönem başındaki ve sonundaki ilk 1-2 haftanın kilo değişiminde su ve glikojen payı büyüktür. "
            "Güç değişimi ilk iki ve son iki seansın ortalamasıdır; makine ya da program değiştiyse karşılaştırma yanıltır."}


def plan_sets(D, items):
    """Direct sets, sets with indirect halves, and estimated minutes of a list of (exercise, sets, rest) rows."""
    direct, total, sec = {}, {}, 0
    for name, group, sets, rest in items:
        n = sets or 0
        direct[group] = direct.get(group, 0) + n
        total[group] = total.get(group, 0) + n
        for g in indirect(group, name):
            total[g] = total.get(g, 0) + n / 2
        sec += n * (40 + (rest if rest is not None else 90))
    return direct, total, round(sec / 60)


def cmd_program(D):
    prog = D.current_program()
    if not prog:
        return {"program": None, "not": "Kayıtlı program yok."}
    days = sorted([d for d in D.d["days"] if d.get("program_id") == prog["id"]], key=lambda d: d.get("sort_order") or 0)
    ids = {d["id"] for d in days}
    trained = {}
    for s in D.sets:
        if s.get("day_id") in ids:
            trained.setdefault(s["day_id"], set()).add(s["date"])
    first = min((min(v) for v in trained.values()), default=None)
    win = Window(D, 28, max(first, shift(D.end, -27)) if first else None)
    rows, cycle, cycle_all, actual, freq = [], {}, {}, {}, {}
    for day in days:
        did = sorted(x for x in trained.get(day["id"], ()) if win.has(x))
        per_week = len(did) / win.weeks
        items = [(D.ex.get(i["exercise_id"], {}).get("name") or "?", D.ex.get(i["exercise_id"], {}).get("muscle_group") or "Diğer", i.get("target_sets"), i.get("rest_sec"))
                 for i in D.day_items(day["id"])]
        direct, total, est = plan_sets(D, items)
        for g, n in total.items():
            cycle_all[g] = cycle_all.get(g, 0) + n
        for g, n in direct.items():
            cycle[g] = cycle.get(g, 0) + n
            actual[g] = actual.get(g, 0) + n * per_week
            freq[g] = freq.get(g, 0) + 1
        mins = [m for m in (D.minutes(x) for x in did) if m]
        rows.append({"gun": day["name"], "yapilma": len(did), "son": did[-1] if did else None, "plan_set": sum(direct.values()),
                     "sure_tahmini_dk": est, "sure_olculen_dk": round(statistics.median(mins)) if mins else None,
                     "hareketler": [f'{n} [{g}] {i.get("target_sets") or "?"}×{num(i.get("rep_min") or "?")}-{num(i.get("rep_max") or "?")}'
                                    f' RIR {num(i["target_rir"]) if i.get("target_rir") is not None else "?"} · {i.get("rest_sec") or "?"} sn'
                                    for (n, g, _, _), i in zip(items, D.day_items(day["id"]))]})
    top = max((r["yapilma"] for r in rows), default=0)
    n_other = [p["name"] for p in D.d["programs"] if p["id"] != prog["id"]]
    return {"program": prog["name"], "ilk_seans": first, "incelenen": win.info(), "gunler": rows,
            "sekilen_gunler": [r["gun"] for r in rows if top >= 2 and r["yapilma"] <= top / 2],
            "kas_gruplari": [{"grup": g, "tur_basina_set": cycle.get(g, 0), "dolayli_dahil": cycle_all.get(g, 0), "turda_gun": freq.get(g, 0),
                              "fiilen_haftalik_plan_seti": round(actual.get(g, 0), 1)} for g in sorted(cycle_all, key=lambda g: -cycle.get(g, 0))],
            "hic_calismayan_gruplar": [g for g in GROUPS[:-1] if not cycle_all.get(g)], "onceki_programlar": n_other,
            "not": "tur = programdaki her günün bir kez yapılması. fiilen = günlerin gerçekten yapılma sıklığıyla çarpılmış plan. "
                   "Süre tahmini set × (40 sn + dinlenme); ısınma hariç."}


def cmd_yorgunluk(D, win):
    """Week by week load and performance (score against the exercise's own median in the window), plus the effect of heavy squat/deadlift days."""
    heavy_ex = {s["exercise_id"] for s in D.sets if is_heavy(s["name"])}
    heavy_days = sorted({s["date"] for s in D.sets if win.has(s["date"]) and s["exercise_id"] in heavy_ex})
    rel, after, other, by_day = {}, [], [], {}
    for ex_id in D._by_ex:
        hist = [h for h in D.sessions(ex_id) if win.has(h["tarih"]) and h["skor"]]
        if len(hist) < 3:
            continue
        med = statistics.median(h["skor"] for h in hist)
        for h in hist:
            r = h["skor"] / med
            rel.setdefault(week_key(h["tarih"]), []).append(r)
            by_day.setdefault(h["tarih"], []).append(r)
            if ex_id not in heavy_ex:  # the heavy lifts themselves are not the outcome
                (after if any(0 < gap(x, h["tarih"]) <= 3 for x in heavy_days) else other).append(r)
    weeks = []
    k = week_key(win.since)
    while k <= win.until:
        ss = [s for s in D.sets if s["date"] >= max(k, win.since) and s["date"] <= min(shift(k, 6), win.until)]
        rirs = [s["rir"] for s in ss if s.get("rir") is not None]
        weeks.append({"hafta": k, "seans": len({s["date"] for s in ss}), "set": len(ss), "rir": round(statistics.mean(rirs), 1) if rirs else None,
                      "performans": round((statistics.median(rel[k]) - 1) * 100, 1) if rel.get(k) else None,
                      **({"eksik_hafta": True} if k < win.since or shift(k, 6) > win.until else {})})
        k = shift(k, 7)
    full = [w for w in weeks if not w.get("eksik_hafta")]
    usual = statistics.median(w["set"] for w in full) if full else 0
    per_week = {}
    for s in D.sets:
        per_week[week_key(s["date"])] = per_week.get(week_key(s["date"]), 0) + 1
    since_light, k = 0, shift(week_key(win.until), 0 if D_(win.until).weekday() == 6 else -7)  # last complete week
    while D.dates and k >= week_key(D.dates[0]) and per_week.get(k, 0) >= 0.6 * usual:
        since_light, k = since_light + 1, shift(k, -7)
    state = {i: (progress(D, i, win.until) or {}).get("durum") for i in D._by_ex}
    down = [D.ex.get(i, {}).get("name") or "?" for i, x in state.items() if x == "düşüyor"]
    up = sum(1 for x in state.values() if x == "yükseliyor")
    enough = len(after) >= 6 and len(other) >= 6
    # training days after a short night against the other training days; the split is the person's own median night
    night = {n["date"]: n["sleep_h"] for n in D.d["nutrition"] if n.get("sleep_h") is not None}
    days = [(night[d], statistics.median(v)) for d, v in by_day.items() if d in night]
    mid = statistics.median(h for h, _ in days) if days else None
    short, rest = [r for h, r in days if h < mid], [r for h, r in days if h >= mid]
    slept_ok = len(short) >= 6 and len(rest) >= 6
    return {"donem": win.info(), "hafta_hafta": weeks,
            "deload_isaretleri": {"dusen_hareketler": down, "yukselen_hareket_sayisi": up, "son_hafif_haftadan_beri_hafta": since_light,
                                  "normal_hafta_set": usual},
            "agir_squat_deadlift": {"gun_sayisi": len(heavy_days), "sonraki_3_gun_seans": len(after), "diger_seans": len(other),
                                    "goreli_performans_farki_yuzde": round((statistics.mean(after) / statistics.mean(other) - 1) * 100, 1) if enough else None,
                                    "not": None if enough else "Ağır squat/deadlift günü yok ya da karşılaştırma için veri az."},
            "uyku_ve_performans": {"uykusu_kayitli_antrenman_gunu": len(days), "sinir_saat": mid, "kisa_uyku_gun": len(short), "diger_gun": len(rest),
                                   "goreli_performans_farki_yuzde": round((statistics.mean(short) / statistics.mean(rest) - 1) * 100, 1) if slept_ok else None,
                                   "not": "Eşlik eden fark, neden-sonuç değil; birkaç yüzde rastlantı olabilir." if slept_ok else "Karşılaştırma için iki grupta da en az 6 antrenman günü gerekir."} if days else None,
            "yorum_icin_not": "performans: o haftaki hareketlerin, kendi dönem ortancalarına göre yüzde farkının ortancası (tek bir makine değişimi sonucu bozmaz). Hareket sırası, makine ya da program "
                              "değişimi de bu sayıyı oynatır. hafif hafta = normal set sayısının %60'ından azı (deload, tatil, hastalık)."}


# words that point to pain, injury or illness in free-text notes (Turkish and English); \b keeps "çağrı" and the like out
FLAG = re.compile(r"\b(ağrı|agri|acı(yor|dı|t|\b)|aci(yor|di|\b)|sakat|sızı|sizi|burkul|kramp|hassas|hasta|ateş|grip|nezle|incin|uyuş|kas çek|pain|injur|sore|strain)", re.I)
NO_FLAG = re.compile(r"ağrı(m|sı)?\s*(yok|geçti|kalmadı)|ağrısız|ağrımadı|agri yok|no pain|pain-?free", re.I)


def flagged(l):
    return bool(FLAG.search(l) and not NO_FLAG.search(l))


def cmd_notlar(D, win):
    day_name = {k: d["name"] for k, d in D.day_all.items()}
    out = []
    for w in D.d["workouts"]:
        if win.has(w["date"]) and lines(w.get("notes")):
            out.append({"tarih": w["date"], "tur": "antrenman", "gun": day_name.get(w.get("day_id")), "notlar": lines(w["notes"])})
    for n in D.d["exercise_notes"]:
        if win.has(n["date"]) and lines(n.get("notes")):
            row = {"tarih": n["date"], "tur": "hareket", "hareket": (D.ex.get(n["exercise_id"]) or {}).get("name"), "notlar": lines(n["notes"])}
            hist = D.sessions(n["exercise_id"])
            that = next((h for h in hist if h["tarih"] == n["date"]), None)
            later = [h for h in hist if h["tarih"] > n["date"]]
            row["o_gun"] = " ".join(that["setler"]) if that else "set yok"
            # an old note may be out of date: show what happened next
            row["sonrasi"] = {"seans": len(later), "son": f'{later[-1]["tarih"]}: {" ".join(later[-1]["setler"])}',
                              "o_gune_gore_yuzde": pct(that["skor"], later[-1]["skor"]) if that else None} if later else "bu hareket bir daha yapılmadı"
            out.append(row)
    for n in D.d["nutrition"]:
        if win.has(n["date"]) and lines(n.get("notes")):
            out.append({"tarih": n["date"], "tur": "beslenme", "notlar": lines(n["notes"]), "kcal": n.get("kcal"), "protein_g": n.get("protein_g")})
    out.sort(key=lambda x: (x["tarih"], x["tur"]))
    marks = [dict(x, notlar=[l for l in x["notlar"] if flagged(l)]) for x in out if any(flagged(l) for l in x["notlar"])]
    by_ex = {}
    for x in marks:
        if x["tur"] == "hareket":
            by_ex[x["hareket"]] = by_ex.get(x["hareket"], 0) + 1
    return {"donem": win.info(), "not_sayisi": sum(len(x["notlar"]) for x in out), "notlar": out,
            "dikkat": {"agri_sakatlik_hastalik": [f'{x["tarih"]} {x.get("hareket") or x.get("gun") or x["tur"]}: {" / ".join(x["notlar"])}' for x in marks],
                       "tekrarlayan_hareketler": {k: v for k, v in by_ex.items() if v >= 2}},
            "yorum_icin_not": "Bir notu öneriye çevirmeden önce 'sonrasi' alanına bak: hareket toparlandıysa not eskimiştir. "
                              "Düşük günde uyku/hastalık/makine notu varsa plato sayma. Aynı harekette tekrarlayan ağrıda alternatif öner, hekim/fizyoterapiste yönlendir."}


def cmd_hepsi(D, meta, win):
    long = Window(D, max(win.days, 56), None, win.until)
    return {"kaynak": cmd_kaynak(D, meta), "ozet": cmd_ozet(D, win), "beslenme": cmd_beslenme(D, win), "donem": cmd_donem(D),
            "program": cmd_program(D), "yorgunluk": cmd_yorgunluk(D, long), "notlar": cmd_notlar(D, win)}


def library_index():
    """name (folded) → (id, group) for the app's built-in library, matching the app's id scheme."""
    idx = {}
    path = os.path.join(HERE, "..", "..", "library.js")
    if not os.path.exists(path):
        return idx
    with open(path, encoding="utf-8") as f:
        src = f.read()
    m = re.search(r"const LIBRARY = (\{.*?\});", src, re.S)
    if m:
        lib = json.loads(re.sub(r",(\s*[\]}])", r"\1", m.group(1)))
        for g, names in lib.items():
            for n in names:
                idx[fold(n)] = ("ex-l-" + slug(n), g, n)
    m = re.search(r"const LIBRARY_EXTRA = (\[.*?\]);", src, re.S)
    if m:
        for n, g in json.loads(m.group(1)):
            idx.setdefault(fold(n), ("ex-l-" + slug(n), g, n))
    return idx


def check_spec(D, spec, known):
    """Weekly sets, frequency, session length and mistakes in a program spec, before anything is written."""
    n_days = len(spec["days"])
    scale = (spec.get("sessions_per_week") or n_days) / n_days
    direct, total, freq, days, warn, heavy = {}, {}, {}, [], [], []
    for i, day in enumerate(spec["days"]):
        items, names = [], []
        for ex in day["exercises"]:
            hit = known.get(fold(ex["name"]))
            group = hit["muscle_group"] if hit else ex.get("group")
            if group not in GROUPS:
                sys.exit(f'"{ex["name"]}" uygulamada yok; spec içinde "group" ver ({", ".join(GROUPS)}).')
            items.append((ex["name"], group, ex.get("sets"), ex.get("rest")))
            if fold(ex["name"]) in names:
                warn.append(f'{day["name"]}: {ex["name"]} iki kez yazılmış.')
            names.append(fold(ex["name"]))
            miss = [k for k in ("sets", "reps", "rir", "rest") if ex.get(k) is None]
            if miss:
                warn.append(f'{day["name"]}: {ex["name"]} için {", ".join(miss)} eksik.')
            if not hit:
                near = difflib.get_close_matches(fold(ex["name"]), list(known), 3, 0.7)
                warn.append(f'{ex["name"]} uygulamada yok, yeni hareket olarak eklenecek.' + (f' Yakın adlar: {", ".join(known[k]["name"] for k in near)}.' if near else ""))
            if is_heavy(ex["name"]):
                heavy.append((i, ex["name"]))
        a, b, mins = plan_sets(D, items)
        for g, n in a.items():
            direct[g] = direct.get(g, 0) + n
            freq[g] = freq.get(g, 0) + 1
        for g, n in b.items():
            total[g] = total.get(g, 0) + n
        days.append({"gun": day["name"], "set": sum(a.values()), "tahmini_dk": mins})
        if spec.get("max_minutes") and mins > spec["max_minutes"]:
            warn.append(f'{day["name"]} tahmini {mins} dk, sınır {spec["max_minutes"]} dk.')
    for (i, a), (j, b) in zip(heavy, heavy[1:]):
        if j - i <= 1:
            warn.append(f"{a} ve {b} {'aynı günde' if i == j else 'arka arkaya günlerde'}.")
    return {"gunler": days, "haftalik_set": [{"grup": g, "set": round(direct.get(g, 0) * scale, 1), "dolayli_dahil": round(total[g] * scale, 1),
                                              "haftada_gun": round(freq.get(g, 0) * scale, 1)} for g in sorted(total, key=lambda g: -direct.get(g, 0))],
            "calismayan_gruplar": [g for g in GROUPS[:-1] if not total.get(g)], "uyarilar": warn}


def cmd_program_yaz(D, spec_path, out_path, dry):
    with open(os.path.expanduser(spec_path), encoding="utf-8") as f:
        spec = json.load(f)
    if not spec.get("days") or not all(d.get("name") and d.get("exercises") for d in spec["days"]):
        sys.exit('Spec içinde en az bir gün, her günde "name" ve "exercises" olmalı.')
    now = int(time.time() * 1000)
    in_file = {e["id"] for e in D.d["exercises"]}
    known = {fold(e["name"]): e for e in D.ex.values()}  # file + starters + built-in library
    check = check_spec(D, spec, known)
    if dry:
        return {"dosya": None, "kontrol": check, "not": "Deneme: dosya yazılmadı."}
    tables = {t: [] for t in TABLES}
    report = []
    # the new days come as their own program, which becomes the current one on the phone
    prog_id = str(uuid.uuid4())
    tables["programs"].append({"id": prog_id, "name": spec.get("program") or f"Program {date.today():%d.%m.%Y}",
                               "created_at": now, "updated_at": now, "deleted": 0})
    for i, day in enumerate(spec["days"]):
        day_id = str(uuid.uuid4())
        tables["days"].append({"id": day_id, "name": day["name"], "sort_order": 100 + i, "program_id": prog_id, "updated_at": now, "deleted": 0})
        for k, ex in enumerate(day["exercises"]):
            key = fold(ex["name"])
            if key in known:
                ex_id = known[key]["id"]
                how = "mevcut" if ex_id in in_file else "kütüphane"  # every phone seeds the starters and the library
            else:
                ex_id = "ex-u-" + slug(ex["name"])
                if not any(e["id"] == ex_id for e in tables["exercises"]):
                    tables["exercises"].append({"id": ex_id, "name": ex["name"], "muscle_group": ex["group"], "updated_at": now, "deleted": 0})
                how = "yeni"
            reps = ex.get("reps") or [None, None]
            reps = reps if isinstance(reps, list) else [reps, reps]
            tables["day_exercises"].append({"id": str(uuid.uuid4()), "day_id": day_id, "exercise_id": ex_id, "sort_order": k,
                                            "target_sets": ex.get("sets"), "rep_min": reps[0], "rep_max": reps[-1],
                                            "target_rir": ex.get("rir"), "rest_sec": ex.get("rest"), "created_at": now, "updated_at": now, "deleted": 0})
            report.append(f'{day["name"]}: {ex["name"]} ({how})')
    out = {"format": "fitness-export", "version": 1, "exported_at": now, "source": "fitness-koc", "tables": tables}
    if out_path:
        out_path = os.path.expanduser(out_path)
    else:  # never overwrite the file of an earlier program
        base = os.path.join(DOWNLOADS, f"fitness-program-{date.today():%Y%m%d}")
        out_path, n = base + ".json", 2
        while os.path.exists(out_path):
            out_path, n = f"{base}-{n}.json", n + 1
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False)
    return {"dosya": out_path, "gun": len(spec["days"]), "hareketler": report, "kontrol": check,
            "yukleme": "Dosyayı telefona gönder (AirDrop), uygulamada Ayarlar → Yedekten geri yükle. Yeni program en üstte açılır; eski programın silinmez, Önceki programlar altına iner."}


def dump(o, ind=0):
    """JSON with short values on one line: the reader is a language model, so whitespace costs."""
    one = json.dumps(o, ensure_ascii=False, default=str)
    if len(one) <= 520 or not isinstance(o, (dict, list)):
        return one
    pad = " " * (ind + 1)
    if isinstance(o, dict):
        return "{\n" + ",\n".join(f"{pad}{json.dumps(str(k), ensure_ascii=False)}: {dump(v, ind + 1)}" for k, v in o.items()) + "\n" + " " * ind + "}"
    return "[\n" + ",\n".join(pad + dump(v, ind + 1) for v in o) + "\n" + " " * ind + "]"


def iso_day(s):
    try:
        return date.fromisoformat(s).isoformat()
    except ValueError:
        raise argparse.ArgumentTypeError(f"{s}: tarih YYYY-MM-DD biçiminde olmalı")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("komut", choices=["kaynak", "hepsi", "ozet", "hareket", "beslenme", "donem", "program", "yorgunluk", "notlar", "program-yaz"])
    ap.add_argument("arg", nargs="*", help="hareket adı ya da spec dosyası")
    ap.add_argument("--kaynak")
    ap.add_argument("--gun", type=int)
    ap.add_argument("--baslangic", type=iso_day)
    ap.add_argument("--bitis", type=iso_day)
    ap.add_argument("--son", type=int, default=12)
    ap.add_argument("--cikti")
    ap.add_argument("--dene", action="store_true")
    a = ap.parse_args()
    if a.gun is not None and a.gun < 1:
        ap.error("--gun en az 1 olmalı")
    src, note = find_source(a.kaynak)
    if not src or not os.path.exists(src):
        sys.exit("Veri bulunamadı. Telefondan export alıp ~/Downloads'a koy ya da --kaynak ile dosya ver.")
    data, meta = load(src)
    if note:
        meta["kisi_uyarisi"] = note
    D = Data(data, meta)
    win = lambda days: Window(D, a.gun or days, a.baslangic, a.bitis)
    if a.komut == "kaynak":
        out = cmd_kaynak(D, meta)
    elif a.komut == "hepsi":
        out = cmd_hepsi(D, meta, win(28))
    elif a.komut == "ozet":
        out = cmd_ozet(D, win(28))
    elif a.komut == "hareket":
        if not a.arg:
            sys.exit('Hareket adı gerekli: hareket "Leg Press"')
        out = cmd_hareket(D, " ".join(a.arg), a.son)
    elif a.komut == "beslenme":
        out = cmd_beslenme(D, win(28))
    elif a.komut == "donem":
        out = cmd_donem(D)
    elif a.komut == "program":
        out = cmd_program(D)
    elif a.komut == "yorgunluk":
        out = cmd_yorgunluk(D, win(56))
    elif a.komut == "notlar":
        out = cmd_notlar(D, win(28))
    else:
        if not a.arg:
            sys.exit("program-yaz için spec JSON dosyası gerekli.")
        out = cmd_program_yaz(D, a.arg[0], a.cikti, a.dene)
    print(dump(out))


if __name__ == "__main__":
    main()
