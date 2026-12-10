/* 4. DATA: each exercise is described with the same labels (m = muscle, p = part of the muscle, t = type, e = equipment).
      The app's "intelligence" is just filtering this list by those labels. */
/* PARTS lists the separate parts of each muscle. A muscle with an empty list is treated as one piece. */
const PARTS = {
  back:["Lats","Mid-back","Traps"],
  biceps:["Long head","Short head","Brachialis"],
  chest:["Upper","Middle","Lower"],
  shoulders:["Front","Side","Rear"],
  triceps:["Long head","Lateral head","Medial head"],
  quads:[], hamstrings:[], glutes:[],
  calves:["Gastrocnemius","Soleus"]
};
const partsOf = m => Array.isArray(PARTS[m]) ? PARTS[m] : [];
const EXERCISES = [
  /* Back */
  {n:"Lat pulldown",m:"back",p:"Lats",t:"compound",e:"machine"},
  {n:"Assisted pull-up machine",m:"back",p:"Lats",t:"compound",e:"machine"},
  {n:"Dumbbell pullover",m:"back",p:"Lats",t:"compound",e:"dumbbell"},
  {n:"One-arm dumbbell row",m:"back",p:"Lats",t:"compound",e:"dumbbell"},
  {n:"Seated cable row",m:"back",p:"Mid-back",t:"compound",e:"machine"},
  {n:"Chest-supported row",m:"back",p:"Mid-back",t:"compound",e:"machine"},
  {n:"Machine high row",m:"back",p:"Mid-back",t:"compound",e:"machine"},
  {n:"Chest-supported dumbbell row",m:"back",p:"Mid-back",t:"compound",e:"dumbbell"},
  {n:"Dumbbell shrug",m:"back",p:"Traps",t:"isolation",e:"dumbbell"},
  {n:"Machine shrug",m:"back",p:"Traps",t:"isolation",e:"machine"},
  {n:"Cable shrug",m:"back",p:"Traps",t:"isolation",e:"machine"},
  /* Biceps */
  {n:"Incline dumbbell curl",m:"biceps",p:"Long head",t:"isolation",e:"dumbbell"},
  {n:"Bayesian cable curl",m:"biceps",p:"Long head",t:"isolation",e:"machine"},
  {n:"Dumbbell drag curl",m:"biceps",p:"Long head",t:"isolation",e:"dumbbell"},
  {n:"Dumbbell curl",m:"biceps",p:"Short head",t:"isolation",e:"dumbbell"},
  {n:"Preacher curl machine",m:"biceps",p:"Short head",t:"isolation",e:"machine"},
  {n:"Concentration curl",m:"biceps",p:"Short head",t:"isolation",e:"dumbbell"},
  {n:"Wide-grip cable curl",m:"biceps",p:"Short head",t:"isolation",e:"machine"},
  {n:"Hammer curl",m:"biceps",p:"Brachialis",t:"isolation",e:"dumbbell"},
  {n:"Cross-body hammer curl",m:"biceps",p:"Brachialis",t:"isolation",e:"dumbbell"},
  {n:"Reverse dumbbell curl",m:"biceps",p:"Brachialis",t:"isolation",e:"dumbbell"},
  /* Chest */
  {n:"Incline dumbbell press",m:"chest",p:"Upper",t:"compound",e:"dumbbell"},
  {n:"Incline machine press",m:"chest",p:"Upper",t:"compound",e:"machine"},
  {n:"Low-to-high cable fly",m:"chest",p:"Upper",t:"isolation",e:"machine"},
  {n:"Machine chest press",m:"chest",p:"Middle",t:"compound",e:"machine"},
  {n:"Dumbbell bench press",m:"chest",p:"Middle",t:"compound",e:"dumbbell"},
  {n:"Pec deck",m:"chest",p:"Middle",t:"isolation",e:"machine"},
  {n:"Dumbbell fly",m:"chest",p:"Middle",t:"isolation",e:"dumbbell"},
  {n:"Decline dumbbell press",m:"chest",p:"Lower",t:"compound",e:"dumbbell"},
  {n:"Decline machine press",m:"chest",p:"Lower",t:"compound",e:"machine"},
  {n:"High-to-low cable fly",m:"chest",p:"Lower",t:"isolation",e:"machine"},
  /* Shoulders */
  {n:"Dumbbell shoulder press",m:"shoulders",p:"Front",t:"compound",e:"dumbbell"},
  {n:"Machine shoulder press",m:"shoulders",p:"Front",t:"compound",e:"machine"},
  {n:"Dumbbell front raise",m:"shoulders",p:"Front",t:"isolation",e:"dumbbell"},
  {n:"Lateral raise",m:"shoulders",p:"Side",t:"isolation",e:"dumbbell"},
  {n:"Machine lateral raise",m:"shoulders",p:"Side",t:"isolation",e:"machine"},
  {n:"Cable lateral raise",m:"shoulders",p:"Side",t:"isolation",e:"machine"},
  {n:"Machine rear delt fly",m:"shoulders",p:"Rear",t:"isolation",e:"machine"},
  {n:"Face pull",m:"shoulders",p:"Rear",t:"isolation",e:"machine"},
  {n:"Bent-over dumbbell rear fly",m:"shoulders",p:"Rear",t:"isolation",e:"dumbbell"},
  /* Triceps */
  {n:"Overhead dumbbell extension",m:"triceps",p:"Long head",t:"isolation",e:"dumbbell"},
  {n:"Overhead cable extension",m:"triceps",p:"Long head",t:"isolation",e:"machine"},
  {n:"Dumbbell skull crusher",m:"triceps",p:"Long head",t:"isolation",e:"dumbbell"},
  {n:"Cable pushdown",m:"triceps",p:"Lateral head",t:"isolation",e:"machine"},
  {n:"Rope pushdown",m:"triceps",p:"Lateral head",t:"isolation",e:"machine"},
  {n:"Machine dip",m:"triceps",p:"Lateral head",t:"compound",e:"machine"},
  {n:"Dumbbell kickback",m:"triceps",p:"Lateral head",t:"isolation",e:"dumbbell"},
  {n:"Reverse-grip cable pushdown",m:"triceps",p:"Medial head",t:"isolation",e:"machine"},
  {n:"Close-grip dumbbell press",m:"triceps",p:"Medial head",t:"compound",e:"dumbbell"},
  {n:"Seated machine triceps extension",m:"triceps",p:"Medial head",t:"isolation",e:"machine"},
  /* Legs (quads, hamstrings and glutes are treated as one piece each) */
  {n:"Leg press",m:"quads",t:"compound",e:"machine"},
  {n:"Goblet squat",m:"quads",t:"compound",e:"dumbbell"},
  {n:"Dumbbell lunge",m:"quads",t:"compound",e:"dumbbell"},
  {n:"Leg extension",m:"quads",t:"isolation",e:"machine"},
  {n:"Dumbbell Romanian deadlift",m:"hamstrings",t:"compound",e:"dumbbell"},
  {n:"Lying leg curl",m:"hamstrings",t:"isolation",e:"machine"},
  {n:"Seated leg curl",m:"hamstrings",t:"isolation",e:"machine"},
  {n:"Hip thrust",m:"glutes",t:"compound",e:"machine"},
  {n:"Dumbbell step-up",m:"glutes",t:"compound",e:"dumbbell"},
  {n:"Standing calf raise",m:"calves",p:"Gastrocnemius",t:"isolation",e:"machine"},
  {n:"Leg press calf raise",m:"calves",p:"Gastrocnemius",t:"isolation",e:"machine"},
  {n:"Single-leg dumbbell calf raise",m:"calves",p:"Gastrocnemius",t:"isolation",e:"dumbbell"},
  {n:"Seated calf raise",m:"calves",p:"Soleus",t:"isolation",e:"machine"},
  {n:"Seated dumbbell calf raise",m:"calves",p:"Soleus",t:"isolation",e:"dumbbell"}
];

/* 5. DAYS: a recipe is a list of "slots". Each slot says which muscle, which part of it (p), and optionally which type to fill. */
const DAYS = {
  pull:{label:"Pull",sub:"Back and biceps",color:"var(--pull)",slots:[
    {m:"back",p:"Lats"},{m:"back",p:"Mid-back"},{m:"back",p:"Traps"},
    {m:"biceps",p:"Long head"},{m:"biceps",p:"Short head"},{m:"biceps",p:"Brachialis"}]},
  push:{label:"Push",sub:"Chest, shoulders and triceps",color:"var(--push)",slots:[
    {m:"chest",p:"Upper"},{m:"chest",p:"Middle"},{m:"chest",p:"Lower"},
    {m:"shoulders",p:"Front"},{m:"shoulders",p:"Side"},{m:"shoulders",p:"Rear"},
    {m:"triceps",p:"Long head"},{m:"triceps",p:"Lateral head"},{m:"triceps",p:"Medial head"}]},
  legs:{label:"Legs",sub:"Quads, hamstrings, glutes and calves",color:"var(--legs)",slots:[
    {m:"quads",t:"compound"},{m:"quads",t:"isolation"},{m:"hamstrings"},{m:"glutes"},
    {m:"calves",p:"Gastrocnemius"},{m:"calves",p:"Soleus"}]},
  routine:{label:"My routine",sub:"Your saved exercises",color:"var(--ink)",slots:[]},
  history:{label:"History",sub:"Your last 10 workouts",color:"var(--ink)",slots:[]}
};

/* 6. LOGIC: find exercises that fit a slot and aren't already in the workout, then pick one at random */
function pick(slot, taken){
  const pool = EXERCISES.filter(x => x.m===slot.m && (!slot.p || x.p===slot.p) && (!slot.t || x.t===slot.t) && !taken.includes(x.n));
  return pool.length ? pool[Math.floor(Math.random()*pool.length)] : null;
}
function build(day){
  const chosen = [];
  DAYS[day].slots.forEach(s => { const x = pick(s, chosen.map(c=>c.n)); if(x) chosen.push(x); });
  return chosen;
}

/* 7. STORAGE: the browser can keep small amounts of data on this phone (localStorage).
      We keep one object, "store", with two parts: logs (past sessions per exercise) and links (demo URLs). */
const BASE_KEY = "gym-plan-v1";
let KEY = BASE_KEY;   // becomes "gym-plan-v1:<user id>" while someone is signed in
let storageOk = true;
function load(){
  try { const raw = localStorage.getItem(KEY); if(raw){ const d = JSON.parse(raw); return {logs:d.logs||{}, links:d.links||{}, custom:Array.isArray(d.custom)?d.custom:[], routine:Array.isArray(d.routine)?d.routine:[], history:cleanHistory(d.history)}; } }
  catch(e) { storageOk = false; }
  return {logs:{}, links:{}, custom:[], routine:[], history:[]};
}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(store)); } catch(e) { storageOk = false; } markDirty(); cloudSoon(); }
/* which day each muscle belongs to: this is how a new exercise finds its place in Push, Pull or Legs */
const MUSCLE_DAY = {back:"pull",biceps:"pull",chest:"push",shoulders:"push",triceps:"push",quads:"legs",hamstrings:"legs",glutes:"legs",calves:"legs"};
let store = load();
/* exercises you added earlier join the built-in list (we check each one, since stored data can be damaged) */
function registerCustom(){
/* remove custom exercises that are already registered, so this can run again after a sync */
for (let i = EXERCISES.length - 1; i >= 0; i--) if (EXERCISES[i].c) EXERCISES.splice(i, 1);
store.custom = store.custom.filter(c => c && typeof c.n === "string" && MUSCLE_DAY[c.m] && (c.t === "compound" || c.t === "isolation"));
/* exercises saved before parts existed get the first part of their muscle */
store.custom.forEach(c => { if (!partsOf(c.m).includes(c.p)) c.p = partsOf(c.m)[0] || ""; });
store.custom.forEach(c => EXERCISES.push({n:c.n, m:c.m, p:c.p, t:c.t, e:"", c:true}));
/* the routine is a list of exercise names: keep only names that still exist, once each */
store.routine = [...new Set(store.routine.filter(n => typeof n === "string" && EXERCISES.some(x => x.n === n)))];
}
registerCustom();

function today(){ const d = new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function fmt(iso){ return new Date(iso+"T00:00:00").toLocaleDateString(undefined,{month:"short",day:"numeric"}); }
function lastOf(name){ const l = store.logs[name]; return l && l.length ? l[l.length-1] : null; }
function esc(t){ return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

/* 8. STATE: what the app is currently showing. render() redraws the screen from it. */
let day = "pull";
let workout = build(day);
let open = null;      // which exercise row is expanded
let editing = false;  // is the demo-link field showing?
let confirmDel = null; // which row is waiting for a second tap to delete
let msg = "";         // short feedback line ("Saved.")

function rowHTML(x, i){
  const last = lastOf(x.n), link = store.links[x.n], isOpen = open === i;
  const defReps = x.t === "compound" ? 8 : 10;
  let panel = "";
  if (isOpen) {
    panel = `<div class="panel">
      <div class="fields">
        <div><label for="f-sets">Sets</label><input id="f-sets" type="number" inputmode="numeric" min="1" value="${last?last.sets:3}"></div>
        <div><label for="f-reps">Reps</label><input id="f-reps" type="number" inputmode="numeric" min="1" value="${last?last.reps:defReps}"></div>
        <div><label for="f-wt">Weight (lb)</label><input id="f-wt" type="number" inputmode="decimal" min="0" step="any" value="${last?last.weight:""}"></div>
      </div>
      <div class="row"><button class="btn" data-act="log">Save this exercise</button>${day === "routine" ? "" : '<button class="btn ghost" data-act="swap">Swap exercise</button>'}<button class="btn ghost" data-act="routine">${store.routine.includes(x.n) ? "Remove from routine" : "Add to routine"}</button>${x.c ? (confirmDel === i ? '<button class="btn ghost" data-act="delete">Tap again to delete</button>' : '<button class="btn ghost" data-act="delete">Delete exercise</button>') : ""}</div>
      <div class="row">${link
        ? `<a href="${esc(link)}" target="_blank" rel="noopener noreferrer">Watch demo</a><button class="btn ghost" data-act="editlink">Edit link</button>`
        : `<button class="btn ghost" data-act="editlink">Add demo link</button>`}</div>
      ${editing ? `<div style="margin-top:10px"><label for="f-link" style="font-size:14px;color:var(--mute)">TikTok or Instagram link</label>
        <input id="f-link" type="url" placeholder="https://" value="${esc(link||"")}">
        <div class="row"><button class="btn" data-act="savelink">Save link</button>${link?'<button class="btn ghost" data-act="removelink">Remove</button>':""}<button class="btn ghost" data-act="cancel">Cancel</button></div></div>` : ""}
      ${msg ? `<p class="msg" role="status">${esc(msg)}</p>` : ""}
    </div>`;
  }
  return `<div class="ex">
    <button class="head" data-act="toggle" aria-expanded="${isOpen}">
      <div class="info"><div class="name">${esc(x.n)}</div><div class="tags">${x.e ? x.t + " · " + x.e : x.t}</div>
        <div class="last">${last ? `Last time: ${last.sets} × ${last.reps} at ${last.weight} lb · ${fmt(last.date)}` : "No sessions logged yet"}</div></div>
      <div class="sets">${x.t==="compound" ? "3 × 8–10" : "3 × 10–12"}</div>
    <div class="wt"><span class="sr">Current weight </span>${last ? esc(last.weight) + "<small> lb</small>" : "–"}</div>
    </button>${panel}</div>`;
}

function render(){
  const d = DAYS[day];
  document.documentElement.style.setProperty("--accent", d.color);
  document.getElementById("tabs").innerHTML = Object.keys(DAYS).map(k =>
    `<button class="tab${k === "routine" || k === "history" ? " half" : ""}" aria-pressed="${k===day}" onclick="setDay('${k}')" ${k===day?'style="--accent:'+DAYS[k].color+'"':''}>${DAYS[k].label}</button>`).join("");
  document.getElementById("again").hidden = day === "routine" || day === "history";
  renderHistory();
  renderPicker();
  if (day === "history") { document.getElementById("list").innerHTML = ""; return; }
  if (day === "routine") {
    document.getElementById("list").innerHTML = routineHTML();
    if (!storageOk) document.getElementById("note").textContent = "Saving is not available in this browser, so logs and links will be lost when you close the page.";
    return;
  }
  /* a heading appears whenever the muscle changes (Back, Biceps...), and a smaller one whenever the part changes (Long head, Short head...) */
  let prevM = null, prevP = null;
  document.getElementById("list").innerHTML = workout.map((x, i) => {
    let h = "";
    if (x.m !== prevM) h += `<h2 class="group">${x.m.charAt(0).toUpperCase() + x.m.slice(1)}</h2>`;
    if (x.p && (x.m !== prevM || x.p !== prevP)) h += `<h3 class="part">${esc(x.p)}</h3>`;
    prevM = x.m; prevP = x.p;
    return h + rowHTML(x, i);
  }).join("");
  if (!storageOk) document.getElementById("note").textContent = "Saving is not available in this browser, so logs and links will be lost when you close the page.";
}

function setDay(k){ day = k; workout = build(k); open = null; editing = false; confirmDel = null; msg = ""; if (adding) renderAdd(); render(); }

/* 9. ACTIONS: one click listener on the whole list figures out which button was pressed (data-act) */
document.getElementById("list").addEventListener("click", e => {
  const btn = e.target.closest("[data-act]"); if (!btn) return;
  const act = btn.dataset.act, rows = [...document.querySelectorAll(".ex")];
  const i = rows.indexOf(btn.closest(".ex")), x = (day === "routine" ? routineList() : workout)[i];
  if (act !== "delete") confirmDel = null;
  if (act === "toggle") { open = open === i ? null : i; editing = false; msg = ""; }
  else if (act === "swap") {
    const s = DAYS[day].slots[i], n = pick(s, workout.map(w => w.n));
    if (n) { workout[i] = n; msg = ""; editing = false; } else { msg = "No other exercise fits this slot."; }
  }
  else if (act === "log") {
    const sets = +document.getElementById("f-sets").value, reps = +document.getElementById("f-reps").value, weight = +document.getElementById("f-wt").value;
    if (!(sets > 0 && reps > 0 && weight >= 0 && document.getElementById("f-wt").value !== "")) { msg = "Enter sets, reps, and weight."; }
    else {
      const list = store.logs[x.n] = store.logs[x.n] || [];
      if (list.length && list[list.length-1].date === today()) list.pop();  // one entry per exercise per day
      list.push({date: today(), sets, reps, weight});
      if (list.length > 50) list.shift();
      save(); msg = "Saved.";
    }
  }
  else if (act === "delete") {
    if (confirmDel !== i) { confirmDel = i; }   // first tap asks, second tap deletes
    else {
      store.custom = store.custom.filter(c => c.n !== x.n);
      EXERCISES.splice(EXERCISES.findIndex(q => q.n === x.n), 1);
      delete store.links[x.n]; delete store.logs[x.n]; save();
      store.routine = store.routine.filter(r => r !== x.n); save();
      const n = day === "routine" ? null : pick(DAYS[day].slots[i], workout.filter((w, j) => j !== i).map(w => w.n));
      if (day !== "routine") { if (n) workout[i] = n; else workout = build(day); }
      open = null; confirmDel = null; editing = false; msg = "";
    }
  }
  else if (act === "routine") {
    const was = store.routine.includes(x.n);
    toggleRoutine(x.n);
    if (day === "routine") { open = null; msg = ""; } else { msg = was ? "Removed from your routine." : "Added to your routine."; }
  }
  else if (act === "editlink") { editing = true; msg = ""; }
  else if (act === "cancel") { editing = false; msg = ""; }
  else if (act === "removelink") { delete store.links[x.n]; save(); editing = false; msg = "Link removed."; }
  else if (act === "savelink") {
    const v = document.getElementById("f-link").value.trim();
    let ok = false; try { ok = /^https?:$/.test(new URL(v).protocol); } catch(err) {}
    if (!ok) { msg = "Enter a full link that starts with https://"; }
    else { store.links[x.n] = v; save(); editing = false; msg = "Link saved."; }
  }
  render();
});
/* 10. ADD NEW EXERCISE: a small form that adds one more item to the exercise list and saves it */
let adding = false;
function renderAdd(){
  const box = document.getElementById("add");
  if (!adding) { box.innerHTML = '<button class="addtoggle" data-add="open">Add new exercise</button>'; return; }
  const opt = m => `<option value="${m}">${m.charAt(0).toUpperCase() + m.slice(1)}</option>`;
  const grp = d => `<optgroup label="${DAYS[d].label}">${Object.keys(MUSCLE_DAY).filter(m => MUSCLE_DAY[m] === d).map(opt).join("")}</optgroup>`;
  box.innerHTML = `<div class="addbox">
    <h2 class="group">New exercise</h2>
    <label for="a-name">Name</label><input id="a-name" type="text" maxlength="40" autocomplete="off">
    <label for="a-group">Muscle group</label><select id="a-group">${grp("pull")}${grp("push")}${grp("legs")}</select>
    <div id="a-partbox"></div>
    <label for="a-type">Type</label><select id="a-type"><option value="compound">Compound (works several muscles)</option><option value="isolation">Isolation (works one muscle)</option></select>
    <label for="a-link">Video link (optional)</label><input id="a-link" type="url" placeholder="https://">
    ${day === "routine" ? "" : '<label class="chk"><input type="checkbox" id="a-rt"> Also add to my routine</label>'}
    <div class="row"><button class="btn" data-add="save">Add exercise</button><button class="btn ghost" data-add="cancel">Cancel</button></div>
    <p class="msg" id="a-msg" role="status"></p></div>`;
  document.getElementById("a-group").value = Object.keys(MUSCLE_DAY).find(m => MUSCLE_DAY[m] === day) || "back";
  syncPart();
}
document.getElementById("add").addEventListener("click", e => {
  const b = e.target.closest("[data-add]"); if (!b) return;
  const a = b.dataset.add;
  if (a === "open") { adding = true; renderAdd(); document.getElementById("a-name").focus(); }
  else if (a === "cancel") { adding = false; renderAdd(); }
  else if (a === "save") {
    const say = t => { document.getElementById("a-msg").textContent = t; };
    const n = document.getElementById("a-name").value.trim().replace(/ +/g, " ");
    const m = document.getElementById("a-group").value, t = document.getElementById("a-type").value;
    const pEl = document.getElementById("a-part"), p = pEl ? pEl.value : "";
    const link = document.getElementById("a-link").value.trim();
    if (!n) return say("Give the exercise a name.");
    if (EXERCISES.some(x => x.n.toLowerCase() === n.toLowerCase())) return say("You already have an exercise with that name.");
    if (link) { let ok = false; try { ok = /^https?:$/.test(new URL(link).protocol); } catch(err) {} if (!ok) return say("Enter a full link that starts with https://"); }
    /* build today's workout first, then slot the new exercise in so it shows up right away */
    const inRoutine = day === "routine";
    if (!inRoutine) { day = MUSCLE_DAY[m]; workout = build(day); }
    const ex = {n, m, p, t, e:"", c:true};
    EXERCISES.push(ex); store.custom.push({n, m, p, t});
    if (inRoutine || (document.getElementById("a-rt") || {}).checked) store.routine.push(n);
    if (link) store.links[n] = link;
    save();
    if (inRoutine) {
      open = routineList().indexOf(ex); editing = false; confirmDel = null; msg = "Added to your routine. Log it here.";
      adding = false; renderAdd(); render();
      const shown = document.querySelectorAll(".ex"); if (shown[open]) shown[open].scrollIntoView({block:"center"});
      return;
    }
    const slots = DAYS[day].slots;
    let idx = slots.findIndex(s => s.m === m && (!s.p || s.p === p) && (!s.t || s.t === t));
    if (idx < 0) idx = slots.findIndex(s => s.m === m && (!s.p || s.p === p));
    workout[idx] = ex;
    open = idx; editing = false; confirmDel = null; msg = "Added. Log it here, or swap it out.";
    adding = false; renderAdd(); render();
    document.querySelectorAll(".ex")[idx].scrollIntoView({block:"center"});
  }
});
renderAdd();

/* 11. MY ROUTINE: a saved list of exercise names (store.routine) that stays the same until you change it.
      It is grouped with the same labels as the workouts: day (Pull, Push, Legs), then muscle, then part. */
const DAY_ORDER = ["pull","push","legs"];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
/* rankOf turns an exercise's day, muscle and part into one number, so sorting by it gives the grouped order */
function rankOf(x){ return DAY_ORDER.indexOf(MUSCLE_DAY[x.m]) * 10000 + Object.keys(MUSCLE_DAY).indexOf(x.m) * 100 + Math.max(0, partsOf(x.m).indexOf(x.p)); }
function sortByRank(arr){ return arr.map((x, k) => ({x, k})).sort((a, b) => rankOf(a.x) - rankOf(b.x) || a.k - b.k).map(o => o.x); }
function routineList(){ return sortByRank(store.routine.map(n => EXERCISES.find(x => x.n === n)).filter(Boolean)); }
function toggleRoutine(n){
  const i = store.routine.indexOf(n);
  if (i >= 0) store.routine.splice(i, 1); else if (EXERCISES.some(x => x.n === n)) store.routine.push(n);
  save();
}
/* grouped() draws a sorted list with a day bar, a muscle heading and a part heading wherever those change */
function grouped(list, rowFn){
  let out = "", pd = null, pm = null, pp = null;
  list.forEach((x, i) => {
    const d = MUSCLE_DAY[x.m];
    if (d !== pd) { if (pd) out += "</section>"; out += `<section style="--accent:${DAYS[d].color}"><h2 class="daybar">${DAYS[d].label}</h2>`; pm = null; pp = null; }
    if (x.m !== pm) out += `<h3 class="group">${cap(x.m)}</h3>`;
    if (x.p && (x.m !== pm || x.p !== pp)) out += `<h4 class="part">${esc(x.p)}</h4>`;
    pd = d; pm = x.m; pp = x.p;
    out += rowFn(x, i);
  });
  return out + (pd ? "</section>" : "");
}
function routineHTML(){
  const list = routineList();
  if (!list.length) return '<p class="empty">Your routine is empty. Add exercises from the list below, from a Pull, Push or Legs workout, or add a new one.</p>';
  return grouped(list, rowHTML);
}
/* the picker: every exercise, grouped the same way, with an Add / Added button on each */
let picking = false, pkMuscle = "all";
function renderPicker(){
  const box = document.getElementById("picker");
  if (day !== "routine") { box.innerHTML = ""; return; }
  if (!picking) { box.innerHTML = '<button class="addtoggle" data-pk="open">Add existing exercises</button>'; return; }
  const opts = DAY_ORDER.map(d => `<optgroup label="${DAYS[d].label}">${Object.keys(MUSCLE_DAY).filter(m => MUSCLE_DAY[m] === d).map(m => `<option value="${m}"${m === pkMuscle ? " selected" : ""}>${cap(m)}</option>`).join("")}</optgroup>`).join("");
  const pool = sortByRank(EXERCISES.filter(x => pkMuscle === "all" || x.m === pkMuscle));
  const row = x => {
    const on = store.routine.includes(x.n);
    return `<div class="pk"><div class="pkname">${esc(x.n)}<small>${esc(x.e ? x.t + " · " + x.e : x.t)}</small></div><button class="btn${on ? "" : " ghost"}" data-pk="toggle" data-n="${esc(x.n)}" aria-pressed="${on}">${on ? "Added" : "Add"}</button></div>`;
  };
  box.innerHTML = `<div class="addbox"><h2 class="group">Add existing exercises</h2>
    <label for="pk-m">Show</label><select id="pk-m"><option value="all"${pkMuscle === "all" ? " selected" : ""}>All muscles</option>${opts}</select>
    <div class="pklist">${grouped(pool, row)}</div>
    <div class="row"><button class="btn ghost" data-pk="close">Done</button></div></div>`;
}
document.getElementById("picker").addEventListener("click", e => {
  const b = e.target.closest("[data-pk]"); if (!b) return;
  const a = b.dataset.pk, n = b.dataset.n;
  if (a === "open") picking = true;
  else if (a === "close") picking = false;
  else if (a === "toggle") toggleRoutine(n);
  render();
  const again = n ? document.querySelector(`#picker [data-n="${CSS.escape(n)}"]`) : null;
  if (again) again.focus();
});
document.getElementById("picker").addEventListener("change", e => {
  if (e.target.id !== "pk-m") return;
  pkMuscle = e.target.value; renderPicker(); document.getElementById("pk-m").focus();
});

/* the Part dropdown only appears for muscles that have parts, and changes when you pick a different muscle */
function syncPart(){
  const ps = partsOf(document.getElementById("a-group").value), box = document.getElementById("a-partbox");
  box.innerHTML = ps.length ? `<label for="a-part">Part of the muscle</label><select id="a-part">${ps.map(p => `<option value="${p}">${p}</option>`).join("")}</select>` : "";
}
document.getElementById("add").addEventListener("change", e => { if (e.target.id === "a-group") syncPart(); });

/* 14. WORKOUT HISTORY (in My routine): your last 10 workouts, each with a date and the parts of the muscles you worked.
      A "part key" is "muscle|part", for example "back|Mid-back" or "biceps|Short head". Muscles without parts use "quads|". */
const partKey = (m, p) => m + "|" + (p || "");
function splitKey(k){ const i = k.indexOf("|"); return [k.slice(0, i), k.slice(i + 1)]; }
function validPartKey(k){
  if (typeof k !== "string" || k.indexOf("|") < 0) return false;
  const [m, p] = splitKey(k);
  if (!Object.prototype.hasOwnProperty.call(MUSCLE_DAY, m)) return false;
  return partsOf(m).length ? partsOf(m).includes(p) : p === "";
}
function partRank(k){ const [m, p] = splitKey(k); return Object.keys(MUSCLE_DAY).indexOf(m) * 100 + Math.max(0, partsOf(m).indexOf(p)); }
/* cleanHistory checks every saved workout, puts the newest first, and keeps only the latest 10 */
function cleanHistory(arr){
  const seen = new Set(), good = [];
  (Array.isArray(arr) ? arr : []).forEach(h => {
    if (!h || typeof h.id !== "string" || seen.has(h.id) || !/^\d{4}-\d{2}-\d{2}$/.test(h.date) || !Array.isArray(h.parts)) return;
    const parts = [...new Set(h.parts.filter(validPartKey))].sort((a, b) => partRank(a) - partRank(b));
    if (!parts.length) return;
    seen.add(h.id);
    good.push({ id: h.id, date: h.date, parts });
  });
  return good.map((h, k) => ({ h, k }))
    .sort((a, b) => a.h.date < b.h.date ? 1 : a.h.date > b.h.date ? -1 : a.k - b.k)
    .map(o => o.h).slice(0, 10);
}
function labelOf(k){ const [m, p] = splitKey(k); return p || cap(m); }
function describeParts(keys){
  const byMuscle = new Map();
  keys.forEach(k => { const [m, p] = splitKey(k); if (!byMuscle.has(m)) byMuscle.set(m, []); if (p) byMuscle.get(m).push(p); });
  return [...byMuscle].map(([m, ps]) => ps.length ? cap(m) + ": " + ps.join(", ") : cap(m)).join("; ");
}
function fmtLong(iso){
  const d = new Date(iso + "T00:00:00"), sameYear = d.getFullYear() === new Date().getFullYear();
  return d.toLocaleDateString(undefined, sameYear ? {weekday:"short", month:"short", day:"numeric"} : {weekday:"short", month:"short", day:"numeric", year:"numeric"});
}

/* what the form is showing right now (kept in variables so a redraw never loses it) */
let histSel = new Set(), histDate = "", histMenu = false, histMsg = "", histDel = null;
function selText(){ return histSel.size ? [...histSel].sort((a, b) => partRank(a) - partRank(b)).map(labelOf).join(", ") : "Nothing selected yet"; }
function updateHistSummary(){
  const c = document.getElementById("h-count"), s = document.getElementById("h-sel");
  if (c) c.textContent = histSel.size ? histSel.size + " selected" : "Choose muscles";
  if (s) s.textContent = selText();
}
function renderHistory(){
  const box = document.getElementById("history");
  if (day !== "history") { box.innerHTML = ""; return; }
  if (!histDate) histDate = today();
  const chip = (m, p) => { const k = partKey(m, p); return `<label class="opt"><input type="checkbox" data-hk="${esc(k)}"${histSel.has(k) ? " checked" : ""}> ${esc(p || cap(m))}</label>`; };
  /* the dropdown lists every part of every muscle, grouped by Pull / Push / Legs */
  const groups = DAY_ORDER.map(d => {
    let out = `<div class="dd-day">${DAYS[d].label}</div>`, loose = "";
    Object.keys(MUSCLE_DAY).filter(m => MUSCLE_DAY[m] === d).forEach(m => {
      const ps = partsOf(m);
      if (ps.length) {
        if (loose) { out += `<div class="opts">${loose}</div>`; loose = ""; }
        out += `<div class="dd-muscle">${cap(m)}</div><div class="opts">${ps.map(p => chip(m, p)).join("")}</div>`;
      } else loose += chip(m, "");
    });
    return out + (loose ? `<div class="opts">${loose}</div>` : "");
  }).join("");
  const rows = store.history.map(h => `<div class="hrow"><div><b>${esc(fmtLong(h.date))}</b><div class="hparts">${esc(describeParts(h.parts))}</div></div>
      <button class="btn ghost" type="button" data-hs="del" data-id="${esc(h.id)}">${histDel === h.id ? "Tap again to remove" : "Remove"}</button></div>`).join("");
  box.innerHTML = `<div class="addbox">
    <h2 class="group">Workout history</h2>
    <label for="h-date">Date</label><input id="h-date" type="date" value="${esc(histDate)}" max="${esc(today())}">
    <label for="h-btn">Muscles worked</label>
    <button class="ddbtn" id="h-btn" type="button" data-hs="menu" aria-expanded="${histMenu}" aria-controls="h-panel"><span id="h-count">${histSel.size ? histSel.size + " selected" : "Choose muscles"}</span></button>
    <div class="ddpanel" id="h-panel" role="group" aria-label="Muscles worked"${histMenu ? "" : " hidden"}>${groups}</div>
    <p class="hsel" id="h-sel">${esc(selText())}</p>
    <div class="row"><button class="btn" type="button" data-hs="save">Save workout</button><button class="btn ghost" type="button" data-hs="fill">Use what I logged today</button></div>
    <p class="msg" role="status">${esc(histMsg)}</p>
    <h3 class="part">Last 10 workouts</h3>
    ${rows || '<p class="empty">No workouts saved yet.</p>'}
  </div>`;
}
document.getElementById("history").addEventListener("click", e => {
  const b = e.target.closest("[data-hs]"); if (!b) return;
  const a = b.dataset.hs;
  if (a === "menu") { histMenu = !histMenu; renderHistory(); const btn = document.getElementById("h-btn"); if (btn) btn.focus(); return; }
  if (a === "save") {
    const dEl = document.getElementById("h-date"); histDate = dEl ? dEl.value : histDate;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(histDate)) histMsg = "Pick the date of the workout.";
    else if (histDate > today()) histMsg = "Pick today or an earlier date.";
    else if (!histSel.size) histMsg = "Choose at least one muscle.";
    else {
      const entry = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), date: histDate, parts: [...histSel] };
      store.history = cleanHistory([entry, ...store.history]);
      const kept = store.history.some(h => h.id === entry.id);
      save();
      histSel = new Set(); histDate = today(); histMenu = false; histDel = null;
      histMsg = kept ? "Workout saved." : "That date is older than your last 10 workouts, so it was not kept.";
    }
  }
  else if (a === "fill") {
    /* look through today's logged exercises and tick the muscle part each one works */
    const t = today(); let n = 0;
    Object.keys(store.logs).forEach(name => {
      const l = store.logs[name], ex = EXERCISES.find(x => x.n === name);
      if (ex && Array.isArray(l) && l.some(x => x && x.date === t)) { const k = partKey(ex.m, ex.p); if (validPartKey(k)) { histSel.add(k); n++; } }
    });
    if (n) histDate = t;
    histMsg = n ? `Selected the muscles from ${n} exercise${n === 1 ? "" : "s"} logged today.` : "No exercises logged today yet.";
  }
  else if (a === "del") {
    const id = b.dataset.id;
    if (histDel !== id) histDel = id;   // first tap asks, second tap removes
    else { store.history = store.history.filter(h => h.id !== id); save(); histDel = null; histMsg = "Workout removed."; }
  }
  renderHistory();
});
document.getElementById("history").addEventListener("change", e => {
  const t = e.target;
  if (t.dataset && t.dataset.hk) { if (t.checked) histSel.add(t.dataset.hk); else histSel.delete(t.dataset.hk); updateHistSummary(); }
  else if (t.id === "h-date") histDate = t.value;
});

/* 12. ACCOUNTS AND CLOUD SYNC (Supabase)
      Each person signs in with their own account. Their data lives in two places: a copy on this phone (so the app works
      without signal) and one row in the Supabase database that only they can read. Not signed in = "guest": phone copy only. */
const cfg = window.GYM_CONFIG || {};
const sb = (cfg.supabaseUrl && cfg.supabaseKey && window.supabase) ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey) : null;
let me = null;   // the signed-in user, or null for a guest
let cloudBusy = false, cloudAgain = false, cloudTimer = null, rev = 0;
let authOpen = false, authMode = "in", authMsg = "", importOffer = null;

/* small helpers for browser storage. DIRTY = changes not yet sent to the account. SYNCED = this phone has synced before. */
const dirtyKey = () => KEY + ":dirty", syncedKey = () => KEY + ":synced";
const importKey = uid => BASE_KEY + ":import:" + uid;
function lsGet(k){ try { return localStorage.getItem(k); } catch(e) { return null; } }
function lsSet(k, v){ try { localStorage.setItem(k, v); } catch(e) {} }
function lsDel(k){ try { localStorage.removeItem(k); } catch(e) {} }
function flag(k, on){ if (on) lsSet(k, "1"); else lsDel(k); }
function flagged(k){ return lsGet(k) === "1"; }

function setSync(t){ const el = document.getElementById("sync"); if (el) el.textContent = t; }
function guestSyncText(){ return sb ? "Saved on this phone only. Sign in to back it up." : "Saved on this phone only."; }
function markDirty(){ rev++; flag(dirtyKey(), true); }
function withTimeout(p, ms){ return Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error("timeout")), ms))]); }
function who(){ return me ? ((me.user_metadata && me.user_metadata.display_name) || me.email || "you") : ""; }

function payload(){ return JSON.parse(JSON.stringify({logs:store.logs, links:store.links, custom:store.custom, routine:store.routine, history:store.history})); }
function normalizeData(d){
  d = d && typeof d === "object" ? d : {};
  const obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
  return {logs:obj(d.logs), links:obj(d.links), custom:Array.isArray(d.custom) ? d.custom : [], routine:Array.isArray(d.routine) ? d.routine : [], history:Array.isArray(d.history) ? d.history : []};
}
/* mergeData(a, b) combines two copies without losing anything; b wins when both logged the same exercise on the same day */
function mergeData(a, b){
  const out = {logs:{}, links:Object.assign({}, a.links, b.links), custom:[], routine:[], history:[]};
  new Set([...Object.keys(a.logs), ...Object.keys(b.logs)]).forEach(n => {
    const byDate = {};
    [...(Array.isArray(a.logs[n]) ? a.logs[n] : []), ...(Array.isArray(b.logs[n]) ? b.logs[n] : [])].forEach(e => { if (e && typeof e.date === "string") byDate[e.date] = e; });
    out.logs[n] = Object.keys(byDate).sort().map(k => byDate[k]).slice(-50);
  });
  const seen = new Set();
  [...a.custom, ...b.custom].forEach(c => { if (c && typeof c.n === "string" && !seen.has(c.n)) { seen.add(c.n); out.custom.push(c); } });
  out.routine = [...new Set([...a.routine, ...b.routine])];
  const hs = new Map();   // workouts are matched by id, so the same workout is never counted twice
  [...a.history, ...b.history].forEach(h => { if (h && typeof h.id === "string") hs.set(h.id, h); });
  out.history = cleanHistory([...hs.values()]);
  return out;
}
/* adopt() swaps in a new copy of the data and redraws only if something actually changed */
function adopt(d){
  const before = JSON.stringify(payload());
  store.logs = d.logs; store.links = d.links; store.custom = d.custom; store.routine = d.routine; store.history = cleanHistory(d.history);
  registerCustom();
  try { localStorage.setItem(KEY, JSON.stringify(store)); } catch(e) {}
  if (workout.some(w => !EXERCISES.some(x => x.n === w.n))) workout = build(day);
  if (JSON.stringify(payload()) !== before) { open = null; editing = false; confirmDel = null; render(); }
}

/* --- talking to the database --- */
async function cloudRead(uid){
  const { data, error } = await sb.from("user_data").select("data").eq("user_id", uid).maybeSingle();
  if (error) throw error;
  return data ? normalizeData(data.data) : null;   // null = this account has no saved data yet
}
function cloudSoon(){
  if (!me || !sb) return;
  setSync("Saving...");
  clearTimeout(cloudTimer); cloudTimer = setTimeout(pushCloud, 800);
}
async function pushCloud(){
  if (!me || !sb) return false;
  if (cloudBusy) { cloudAgain = true; return false; }   // one write at a time
  cloudBusy = true;
  const mine = rev, uid = me.id, dk = dirtyKey(), sk = syncedKey();
  let ok = false;
  try {
    const { error } = await withTimeout(sb.from("user_data").upsert({ user_id: uid, data: payload(), updated_at: new Date().toISOString() }), 10000);
    if (error) throw error;
    if (mine === rev) flag(dk, false);   // only clear the flag if nothing changed while we were saving
    flag(sk, true);
    if (me && me.id === uid) setSync(mine === rev ? "Saved to your account." : "Saving...");
    ok = true;
  } catch(e) { setSync("Could not reach your account. Your changes are saved on this phone and will sync on your next change."); }
  cloudBusy = false;
  if (cloudAgain) { cloudAgain = false; cloudSoon(); }
  return ok;
}
async function syncDown(){
  const uid = me.id;
  setSync("Syncing...");
  try {
    const cloud = await withTimeout(cloudRead(uid), 10000);
    if (!me || me.id !== uid) return;   // someone else signed in while we waited
    const local = normalizeData(store);
    if (!cloud || flagged(dirtyKey()) || !flagged(syncedKey())) {
      /* first sync, or this phone has changes the account has not seen: combine both so nothing is lost */
      adopt(cloud ? mergeData(cloud, local) : local);
      await pushCloud();
    } else {
      adopt(cloud);   // the account is the up-to-date copy
      setSync("Saved to your account.");
    }
    const g = readGuest();
    if (me && me.id === uid && hasData(g) && !lsGet(importKey(uid))) { importOffer = g; renderAccount(); }
  } catch(e) { setSync("Could not reach your account. Your changes are saved on this phone."); }
}

/* --- guest data: what was saved on this phone before anyone signed in --- */
function readGuest(){ try { const raw = localStorage.getItem(BASE_KEY); return raw ? normalizeData(JSON.parse(raw)) : null; } catch(e) { return null; } }
function hasData(d){ return !!d && (Object.keys(d.logs).length > 0 || Object.keys(d.links).length > 0 || d.custom.length > 0 || d.routine.length > 0 || d.history.length > 0); }
function decideImport(doIt){
  if (!me) return;
  if (doIt && importOffer) {
    adopt(mergeData(normalizeData(store), importOffer));
    markDirty(); cloudSoon();
    lsDel(BASE_KEY);   // the guest copy moves into the profile, so it can't be added to a second account
  }
  lsSet(importKey(me.id), "1");
  importOffer = null; renderAccount();
}

/* --- switching between people: each profile has its own copy on this phone, so people sharing a phone never mix --- */
function reloadLocal(){
  const d = load();
  store.logs = d.logs; store.links = d.links; store.custom = d.custom; store.routine = d.routine; store.history = cleanHistory(d.history);
  registerCustom();
  workout = build(day); open = null; editing = false; confirmDel = null; msg = "";
  render();
}
async function enter(user){
  me = user; importOffer = null;
  KEY = user ? BASE_KEY + ":" + user.id : BASE_KEY;
  if (user) { authOpen = false; authMsg = ""; }
  reloadLocal();
  setSync(user ? "Syncing..." : guestSyncText());
  renderAccount();
  if (user) await syncDown();
}
async function signOut(){
  if (!sb || !me) return;
  if (flagged(dirtyKey())) {
    const ok = await pushCloud();
    if (!ok) { setSync("Could not save your latest changes, so you are still signed in. Check your connection and try again."); return; }
  }
  const key = KEY;
  await sb.auth.signOut();   // this fires SIGNED_OUT, which switches back to guest mode
  [key, key + ":dirty", key + ":synced"].forEach(lsDel);   // remove this person's copy from the phone: it is safe in their account
}

/* --- the sign-in screen --- */
function offerHTML(){
  if (!importOffer) return "";
  return `<div class="addbox"><p style="margin:0 0 10px">This phone has workout data saved without an account. Add it to your profile?</p>
    <div class="row"><button class="btn" data-ac="import">Add it to my profile</button><button class="btn ghost" data-ac="skip">No thanks</button></div></div>`;
}
function renderAccount(){
  const box = document.getElementById("account");
  if (!sb) { box.innerHTML = '<p class="note">Accounts are off. Add your Supabase details to config.js to turn them on.</p>'; return; }
  if (me) {
    box.innerHTML = `<div class="acct"><span>Signed in as <b>${esc(who())}</b></span><button class="btn ghost" data-ac="out">Sign out</button></div>` + offerHTML();
    return;
  }
  if (!authOpen) { box.innerHTML = '<div class="acct"><span>Using the app without an account</span><button class="btn" data-ac="open">Sign in</button></div>'; return; }
  const up = authMode === "up";
  box.innerHTML = `<form class="addbox" id="authform" novalidate>
    <h2 class="group">${up ? "Create account" : "Sign in"}</h2>
    ${up ? '<label for="au-name">Name</label><input id="au-name" type="text" maxlength="40" autocomplete="name">' : ""}
    <label for="au-email">Email</label><input id="au-email" type="email" autocomplete="email" inputmode="email">
    <label for="au-pw">Password</label><input id="au-pw" type="password" autocomplete="${up ? "new-password" : "current-password"}">
    <div class="row"><button class="btn" type="submit">${up ? "Create account" : "Sign in"}</button><button class="btn ghost" type="button" data-ac="mode">${up ? "I already have an account" : "Create an account"}</button><button class="btn ghost" type="button" data-ac="close">Cancel</button></div>
    <p class="msg" role="status">${esc(authMsg)}</p></form>`;
}
function authSay(t){ authMsg = t; const m = document.querySelector("#authform .msg"); if (m) m.textContent = t; }

document.getElementById("account").addEventListener("click", async e => {
  const b = e.target.closest("[data-ac]"); if (!b) return;
  const a = b.dataset.ac;
  if (a === "open") { authOpen = true; authMode = "in"; authMsg = ""; renderAccount(); }
  else if (a === "close") { authOpen = false; authMsg = ""; renderAccount(); }
  else if (a === "mode") { authMode = authMode === "in" ? "up" : "in"; authMsg = ""; renderAccount(); }
  else if (a === "import") decideImport(true);
  else if (a === "skip") decideImport(false);
  else if (a === "out") await signOut();
});
document.getElementById("account").addEventListener("submit", async e => {
  e.preventDefault();
  if (!sb) return;
  const f = e.target;
  const email = f.querySelector("#au-email").value.trim(), pw = f.querySelector("#au-pw").value;
  const nameEl = f.querySelector("#au-name"), name = nameEl ? nameEl.value.trim() : "";
  if (!email || !pw) return authSay("Enter your email and password.");
  if (authMode === "up" && !name) return authSay("Enter your name.");
  if (authMode === "up" && pw.length < 6) return authSay("Use a password with at least 6 characters.");
  authSay("Working...");
  try {
    if (authMode === "up") {
      const { data, error } = await sb.auth.signUp({ email, password: pw, options: { data: { display_name: name } } });
      if (error) throw error;
      /* when that email already has an account, Supabase hides it and returns a fake user with no identities */
      if (data && data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) return authSay("That email already has an account. Use Sign in instead, or create the account with a different email.");
      if (!data || !data.session) authSay("Account created. Check your email to confirm it, then sign in.");
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password: pw });
      if (error) throw error;
    }
    /* when sign-in works, onAuthStateChange (below) switches the app to this person */
  } catch(err) { authSay(err && err.message ? err.message : "Something went wrong. Try again."); }
});

/* boot() starts listening for sign-in and sign-out. Supabase announces the saved session right away (INITIAL_SESSION),
   so someone who signed in earlier is signed in again automatically. */
function boot(){
  renderAccount();
  setSync(guestSyncText());
  if (!sb) return;
  sb.auth.onAuthStateChange((event, session) => {
    setTimeout(() => {   // the library asks us not to call it again from inside this callback, so we wait one tick
      if (session && session.user && (!me || me.id !== session.user.id)) enter(session.user);
      else if (!session && me) enter(null);
    }, 0);
  });
}

document.getElementById("again").onclick = () => { workout = build(day); open = null; editing = false; msg = ""; render(); };
render();
boot();
