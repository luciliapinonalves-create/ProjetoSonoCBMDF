const STORAGE_KEY = "manualSono_CBMDF_final_v2";

const DEFAULT_STATE = {
  quick: { hours:"", awakenings:0, demand:"media", stress:"medio", cafLate:false, pain:false },
  checklist: { dark:false, noise:false, phone:false, breath:false, caf:false, temp:false },
  nap: { presetMin: 15, latencyMin: 5, sound: "on" },
  caffeine: { dateISO: "", mg: 0 }
};

let state = loadState();

// ---------- Utils ----------
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

function todayISO(){
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth()+1).padStart(2,"0");
  const da = String(d.getDate()).padStart(2,"0");
  return `${y}-${m}-${da}`;
}
function fmtMMSS(seconds){
  const s = Math.max(0, Math.floor(seconds));
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${String(mm).padStart(2,"0")}:${String(ss).padStart(2,"0")}`;
}
function mergeDefaults(obj, defaults){
  if(typeof defaults !== "object" || defaults === null) return obj ?? defaults;
  const out = Array.isArray(defaults) ? [] : {};
  const keys = new Set([...Object.keys(defaults), ...(obj ? Object.keys(obj) : [])]);
  for(const k of keys){
    const dv = defaults[k];
    const ov = obj ? obj[k] : undefined;
    if(Array.isArray(dv)) out[k] = Array.isArray(ov) ? ov : structuredClone(dv);
    else if(typeof dv === "object" && dv !== null) out[k] = mergeDefaults(ov ?? {}, dv);
    else out[k] = (ov === undefined ? dv : ov);
  }
  return out;
}
function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return structuredClone(DEFAULT_STATE);
    return mergeDefaults(JSON.parse(raw), DEFAULT_STATE);
  }catch{
    return structuredClone(DEFAULT_STATE);
  }
}
function saveState(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// ---------- Drawer ----------
function openDrawer(){
  $("#drawer").classList.add("open");
  $("#overlay").hidden = false;
  $("#btnMenu").setAttribute("aria-expanded", "true");
}
function closeDrawer(){
  $("#drawer").classList.remove("open");
  $("#overlay").hidden = true;
  $("#btnMenu").setAttribute("aria-expanded", "false");
}

// ---------- Navigation ----------
function setActiveView(view){
  $$(".navItem").forEach(b => b.classList.toggle("active", b.dataset.view === view));
  $$(".view").forEach(s => s.classList.toggle("active", s.dataset.view === view));
  $("#main")?.focus();
  if(window.matchMedia("(max-width: 980px)").matches) closeDrawer();
}

// ---------- Risk model ----------
function computeRisk(q){
  const hours = Number(q.hours);
  const awakenings = Number(q.awakenings || 0);

  let score = 0;

  if(!Number.isFinite(hours)) score += 30;
  else if(hours < 5) score += 55;
  else if(hours < 6) score += 40;
  else if(hours < 7) score += 25;
  else if(hours < 8) score += 12;
  else score += 8;

  if(awakenings >= 5) score += 16;
  else if(awakenings >= 3) score += 10;
  else if(awakenings >= 1) score += 5;

  if(q.demand === "alta") score += 14;
  else if(q.demand === "media") score += 8;
  else score += 3;

  if(q.stress === "alto") score += 10;
  else if(q.stress === "medio") score += 6;
  else score += 2;

  if(q.pain) score += 8;
  if(q.cafLate) score += 8;

  score = clamp(score, 0, 100);

  let band = "low";
  if(score >= 70) band = "high";
  else if(score >= 45) band = "moderate";

  return {score, band};
}

function riskLabel(band){
  if(band === "low") return {txt:"Baixo", border:"rgba(34,197,94,.60)", bg:"rgba(34,197,94,.14)"};
  if(band === "moderate") return {txt:"Moderado", border:"rgba(245,158,11,.65)", bg:"rgba(245,158,11,.14)"};
  return {txt:"Alto", border:"rgba(239,68,68,.65)", bg:"rgba(239,68,68,.14)"};
}
function paintBadge(el, band){
  const r = riskLabel(band);
  el.textContent = r.txt;
  el.style.borderColor = r.border;
  el.style.background = r.bg;
}
function nextStepFromBand(band){
  if(band === "low") return "Rotina normal";
  if(band === "moderate") return "Reduzir treino e considerar Power Nap";
  return "Recuperação e atenção extra";
}

function buildPlan(risk, q){
  const steps = [];

  if(risk.band === "low"){
    steps.push("Mantenha treino normal, sem ir ao limite.");
    steps.push("Evite telas e cafeína perto do horário de dormir.");
  }else if(risk.band === "moderate"){
    steps.push("Reduza o treino e priorize execução correta.");
    steps.push("Se houver janela segura: Power Nap de 15–25 min.");
    steps.push("Use cafeína cedo e mantenha um corte fixo.");
  }else{
    steps.push("Hoje é dia de recuperação: treino leve ou mobilidade.");
    steps.push("Se possível: Power Nap de 15–20 min.");
    steps.push("Atenção extra em tarefas críticas e direção.");
  }

  if(q.pain) steps.push("Se houver dor: evite impacto e esforço alto.");
  if(q.demand === "alta") steps.push("Demanda alta: reduza ainda mais o treino e priorize descanso.");
  return steps;
}

// ---------- Home panel ----------
function updateDashboard(){
  state.quick.hours = $("#qHours").value;
  state.quick.awakenings = Number($("#qAwakenings").value || 0);
  state.quick.demand = $("#qDemand").value;
  state.quick.stress = $("#qStress").value;
  state.quick.cafLate = $("#qCafLate").checked;
  state.quick.pain = $("#qPain").checked;

  const risk = computeRisk(state.quick);

  paintBadge($("#riskBadge"), risk.band);
  $("#riskTitle").textContent = `Risco ${riskLabel(risk.band).txt} • ${risk.score}/100`;

  const explainParts = [];
  const hours = Number(state.quick.hours);
  if(Number.isFinite(hours)){
    if(hours < 5) explainParts.push("Poucas horas de sono.");
    else if(hours < 7) explainParts.push("Sono abaixo do ideal.");
    else explainParts.push("Sono adequado.");
  }else{
    explainParts.push("Horas não informadas.");
  }
  if(state.quick.awakenings >= 3) explainParts.push("Muitos despertares.");
  if(state.quick.cafLate) explainParts.push("Cafeína próxima do sono.");
  if(state.quick.pain) explainParts.push("Dor relevante.");
  if(state.quick.demand === "alta") explainParts.push("Demanda alta.");

  $("#riskExplain").textContent = explainParts.join(" ");

  const plan = buildPlan(risk, state.quick);
  const planList = $("#planList");
  planList.innerHTML = "";
  plan.forEach(s => {
    const li = document.createElement("li");
    li.textContent = s;
    planList.appendChild(li);
  });

  $("#miniNap").textContent =
    risk.band === "high" ? "15–20 min" :
    risk.band === "moderate" ? "15–25 min" :
    "Se necessário";

  $("#miniTrain").textContent =
    risk.band === "high" ? "Leve / mobilidade" :
    risk.band === "moderate" ? "Reduzido (técnica)" :
    "Normal (sem limite)";

  $("#miniCaf").textContent =
    state.quick.cafLate ? "Corte mais cedo" : "Cedo e com regra";

  saveState();
  refreshSidebar();
}

function refreshSidebar(){
  const risk = computeRisk(state.quick);
  $("#sideRisk").textContent = `${riskLabel(risk.band).txt}`;
  $("#sideNext").textContent = nextStepFromBand(risk.band);
  refreshCaffeineDayUI();
}

// ---------- Hygiene checklist ----------
function renderChecklist(){
  const root = $("#sleepChecklist");
  if(!root) return;

  const items = [
    ["dark","Ambiente escuro"],
    ["noise","Ruído reduzido (o que for possível)"],
    ["phone","Celular longe do rosto"],
    ["breath","Respiração 2–4 min"],
    ["caf","Sem cafeína nas 8h antes"],
    ["temp","Ambiente fresco"]
  ];

  root.innerHTML = "";
  for(const [key,label] of items){
    const div = document.createElement("label");
    div.className = "checkItem";
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = !!state.checklist[key];
    cb.addEventListener("change", () => {
      state.checklist[key] = cb.checked;
      saveState();
    });
    const span = document.createElement("span");
    span.textContent = label;
    div.appendChild(cb);
    div.appendChild(span);
    root.appendChild(div);
  }
}

// ---------- Power Nap ----------
function beep(freq=880, ms=90, vol=0.04){
  try{
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    g.gain.value = vol;
    o.connect(g); g.connect(ctx.destination);
    o.start();
    setTimeout(()=>{ o.stop(); ctx.close(); }, ms);
  }catch{}
}

function createTimer(displayEl, phaseEl, ringEl, onDone){
  let remaining = 0;
  let total = 0;
  let interval = null;
  let running = false;

  function setProgress(){
    if(!ringEl || total <= 0) return;
    const p = ((total - remaining) / total) * 100;
    ringEl.style.setProperty("--p", `${clamp(p,0,100)}%`);
  }

  function tick(){
    if(!running) return;
    remaining--;
    displayEl.textContent = fmtMMSS(remaining);
    setProgress();
    if(remaining <= 0){
      stop(false);
      onDone?.();
    }
  }

  function start(seconds, phaseText){
    total = seconds;
    remaining = seconds;
    running = true;
    if(phaseEl) phaseEl.textContent = phaseText || "Rodando";
    displayEl.textContent = fmtMMSS(remaining);
    setProgress();
    if(interval) clearInterval(interval);
    interval = setInterval(tick, 1000);
  }

  function pause(){
    running = false;
    if(phaseEl) phaseEl.textContent = "Pausado";
  }

  function stop(resetText=true){
    running = false;
    if(interval) clearInterval(interval);
    interval = null;
    total = 0;
    remaining = 0;
    if(resetText){
      displayEl.textContent = "00:00";
      if(phaseEl) phaseEl.textContent = "Pronto";
      if(ringEl) ringEl.style.setProperty("--p", "0%");
    }
  }

  return { start, pause, stop };
}

let napTimer;

function initNap(){
  const ring = $(".ring");
  const timeEl = $("#napTime");
  const phaseEl = $("#napPhase");

  napTimer = createTimer(timeEl, phaseEl, ring, () => {
    if($("#napSound").value === "on"){
      beep(740, 140); beep(740, 140);
    }
    $("#napTip").textContent = "Fim. Água + caminhar 1–2 min + luz mais forte se possível.";
    phaseEl.textContent = "Concluído";
  });

  $$(".presetBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      $$(".presetBtn").forEach(b => b.classList.toggle("active", b === btn));
      state.nap.presetMin = Number(btn.dataset.min);
      saveState();
      $("#napTip").textContent = "Ao terminar: água + caminhar 1–2 min + luz mais forte se possível.";
    });
  });

  const active = $(`.presetBtn[data-min="${state.nap.presetMin}"]`);
  if(active) $$(".presetBtn").forEach(b => b.classList.toggle("active", b === active));

  $("#napLatency").value = String(state.nap.latencyMin);
  $("#napSound").value = state.nap.sound;

  $("#napLatency").addEventListener("change", () => {
    state.nap.latencyMin = Number($("#napLatency").value);
    saveState();
  });
  $("#napSound").addEventListener("change", () => {
    state.nap.sound = $("#napSound").value;
    saveState();
  });

  $("#napStart").addEventListener("click", () => {
    const totalSeconds = (state.nap.presetMin + state.nap.latencyMin) * 60;
    $("#napTip").textContent = `Inclui ${state.nap.latencyMin} min para adormecer. Ao terminar: água + caminhar 1–2 min.`;
    napTimer.start(totalSeconds, "Power Nap");
  });

  $("#napPause").addEventListener("click", () => napTimer.pause());
  $("#napStop").addEventListener("click", () => {
    napTimer.stop();
    $("#napTip").textContent = "Ao terminar: água + caminhar 1–2 min + luz mais forte se possível.";
  });
}

// ---------- Treino didático ----------
const EXERCISES = {
  "Agachamento": {
    how: "Pés na largura do ombro. Desça como se fosse sentar e suba com controle.",
    tips: "Joelhos alinhados aos pés. Se perder postura, diminua a amplitude."
  },
  "Passada": {
    how: "Dê um passo à frente, desça e suba. Troque a perna.",
    tips: "Tronco firme. Se incomodar joelho, reduza profundidade."
  },
  "Flexão": {
    how: "Mãos no chão, desça com controle e suba.",
    tips: "Se estiver pesado, faça com as mãos apoiadas num banco/parede."
  },
  "Remada": {
    how: "Puxe elástico para o peito ou faça remada com halter/objeto, com apoio.",
    tips: "Puxe cotovelos para trás. Evite encolher ombros."
  },
  "Prancha": {
    how: "Antebraços no chão, corpo reto. Respire sem prender o ar.",
    tips: "Se lombar cair, pare, ajuste e volte."
  },
  "Caminhada rápida": {
    how: "Ande em ritmo acelerado por blocos curtos.",
    tips: "Postura ereta. Respiração controlada."
  },
  "Mobilidade leve": {
    how: "Movimentos de tornozelo, quadril e coluna por 5–8 minutos.",
    tips: "Sem dor. Movimento confortável."
  }
};

function unique(list){
  const seen = new Set();
  const out = [];
  for(const x of list){
    if(!seen.has(x)){ seen.add(x); out.push(x); }
  }
  return out;
}

function renderExerciseHelp(names){
  const root = $("#exerciseHelpList");
  root.innerHTML = "";
  names.forEach(name => {
    const d = EXERCISES[name];
    if(!d) return;
    const div = document.createElement("div");
    div.className = "helpItem";
    div.innerHTML = `
      <div class="helpItemTitle">${name}</div>
      <div class="helpItemBody"><strong>Como fazer:</strong> ${d.how}</div>
      <div class="helpItemBody"><strong>Dica:</strong> ${d.tips}</div>
    `;
    root.appendChild(div);
  });
}

function genTraining(){
  const band = $("#trainBand").value;
  const goal = $("#trainGoal").value;
  const time = Number($("#trainTime").value);

  const intensity =
    band === "green" ? "Moderado (RPE 6–7)" :
    band === "yellow" ? "Leve a moderado (RPE 5–6)" :
    "Leve (RPE 4–5)";

  const lines = [];
  lines.push(`Tempo: ${time} min`);
  lines.push(`Intensidade: ${intensity}`);
  lines.push(`Regra: pare antes de falhar. Priorize execução correta.`);
  lines.push("");

  const chosen = [];

  lines.push("1) Aquecimento (5 min)");
  lines.push("- Caminhada rápida ou mobilidade leve");
  chosen.push("Caminhada rápida","Mobilidade leve");

  lines.push("");
  lines.push("2) Parte principal");

  if(goal === "forca"){
    chosen.push("Agachamento","Flexão","Remada","Prancha");
    lines.push("- Agachamento: 2–4 séries de 8–12 repetições");
    lines.push("- Flexão: 2–4 séries de 6–12 repetições (adaptar se necessário)");
    lines.push("- Remada: 2–4 séries de 8–12 repetições");
    lines.push("- Prancha: 2–3 séries de 20–40 segundos");
  }else if(goal === "cond"){
    chosen.push("Agachamento","Passada","Flexão","Caminhada rápida");
    const rounds = band === "green" ? 4 : band === "yellow" ? 3 : 2;
    lines.push(`- Circuito: ${rounds} voltas`);
    lines.push("- Agachamento: 30s");
    lines.push("- Passada: 30s");
    lines.push("- Flexão: 30s");
    lines.push("- Caminhada rápida: 60s");
    lines.push("- Descanso: 60s entre voltas");
  }else{
    chosen.push("Mobilidade leve","Agachamento","Prancha");
    lines.push("- Mobilidade leve: 6–8 min");
    lines.push("- Agachamento: 2–3 séries de 8–10 repetições");
    lines.push("- Prancha: 2 séries de 20–30 segundos");
  }

  lines.push("");
  lines.push("3) Finalização (3–5 min)");
  lines.push("- Caminhada leve + respiração lenta");
  chosen.push("Caminhada rápida");

  $("#trainingOut").textContent = lines.join("\n");
  renderExerciseHelp(unique(chosen));
}

// ---------- Respiração ----------
function getBreathConfig(mode){
  if(mode === "box"){
    return {name:"Respiração quadrada", total: 3*60, guide:[
      "Inspire 4s.",
      "Segure 4s.",
      "Expire 4s.",
      "Segure 4s.",
      "Repita até terminar."
    ]};
  }
  if(mode === "478"){
    return {name:"4-7-8", total: 4*60, guide:[
      "Inspire 4s.",
      "Segure 7s.",
      "Expire 8s.",
      "Repita até terminar."
    ]};
  }
  if(mode === "pmr"){
    return {name:"Relaxamento progressivo", total: 6*60, guide:[
      "Contraia e solte: pés → pernas → abdômen → ombros → rosto.",
      "Força leve, sem dor.",
      "Finalize respirando lento."
    ]};
  }
  return {name:"Suspiro fisiológico", total: 2*60, guide:[
    "Inspire pelo nariz.",
    "Faça uma 2ª inspiração curta.",
    "Expire longo.",
    "Repita até terminar."
  ]};
}

function initBreath(){
  const guideEl = $("#breathGuide");
  const cueEl = $("#breathCue");
  const modeSel = $("#breathMode");
  const display = $("#breathTime");

  function renderGuide(){
    const cfg = getBreathConfig(modeSel.value);
    guideEl.innerHTML = "";
    cfg.guide.forEach(x=>{
      const li = document.createElement("li");
      li.textContent = x;
      guideEl.appendChild(li);
    });
    cueEl.textContent = `Selecionado: ${cfg.name}`;
  }

  renderGuide();
  modeSel.addEventListener("change", renderGuide);

  let remaining = 0, interval = null, running = false;

  const stop = () => {
    running = false;
    if(interval) clearInterval(interval);
    interval = null;
    display.textContent = "00:00";
  };
  const pause = () => { running = false; cueEl.textContent = "Pausado"; };
  const start = (seconds) => {
    stop();
    remaining = seconds;
    running = true;
    display.textContent = fmtMMSS(remaining);
    interval = setInterval(() => {
      if(!running) return;
      remaining--;
      display.textContent = fmtMMSS(remaining);
      if(remaining <= 0){
        stop();
        if($("#soundOn").value === "on"){ beep(660,120,0.04); beep(660,120,0.04); }
        cueEl.textContent = "Concluído";
      }
    }, 1000);
  };

  $("#breathStart").addEventListener("click", () => start(getBreathConfig($("#breathMode").value).total));
  $("#breathPause").addEventListener("click", pause);
  $("#breathStop").addEventListener("click", stop);
}

// ---------- Cafeína ----------
function refreshCaffeineDayUI(){
  const iso = todayISO();
  if(state.caffeine.dateISO !== iso){
    state.caffeine.dateISO = iso;
    state.caffeine.mg = 0;
    saveState();
  }
  const mg = Number(state.caffeine.mg || 0);
  $("#cafDayOut").textContent = `Consumo do dia: ${mg} mg`;
}

function calcCut(){
  const fixed = $("#fixedCut").value;
  const bt = $("#bedTime").value;
  const cut = Number($("#cutHours").value || 8);
  const out = $("#cutOut");

  if(fixed){
    out.textContent =
      `Corte fixo: ${fixed}\n` +
      `Use este horário como regra diária para parar a cafeína.`;
    return;
  }
  if(!bt){
    out.textContent = "Defina um corte fixo ou informe a hora de dormir para calcular.";
    return;
  }

  const [hh, mm] = bt.split(":").map(Number);
  const bed = new Date();
  bed.setHours(hh, mm, 0, 0);
  const limit = new Date(bed.getTime() - cut * 60 * 60 * 1000);
  const lh = String(limit.getHours()).padStart(2,"0");
  const lm = String(limit.getMinutes()).padStart(2,"0");

  out.textContent = `Se pretende dormir às ${bt}, pare a cafeína até ~ ${lh}:${lm} (janela ${cut}h).`;
}

function logDose(){
  const dose = Number($("#doseMg").value || 0);
  if(!Number.isFinite(dose) || dose <= 0) return;
  refreshCaffeineDayUI();
  state.caffeine.mg += dose;
  saveState();
  refreshCaffeineDayUI();
  $("#cutOut").textContent = `Dose registrada: +${dose} mg. Total: ${state.caffeine.mg} mg.`;
}

function clearCaffeineDay(){
  state.caffeine = {dateISO: todayISO(), mg: 0};
  saveState();
  refreshCaffeineDayUI();
  $("#cutOut").textContent = "Consumo do dia zerado.";
}

// ---------- Reset ----------
function initTopActions(){
  $("#btnReset").addEventListener("click", () => {
    const ok = confirm("Isso apaga as marcações salvas neste dispositivo. Continuar?");
    if(!ok) return;
    state = structuredClone(DEFAULT_STATE);
    saveState();
    location.reload();
  });
}

// ---------- Init ----------
function hydrateUI(){
  // nav
  $$(".navItem").forEach(btn => btn.addEventListener("click", () => setActiveView(btn.dataset.view)));

  // drawer
  $("#btnMenu").addEventListener("click", openDrawer);
  $("#btnClose").addEventListener("click", closeDrawer);
  $("#overlay").addEventListener("click", closeDrawer);

  // quick
  $("#qHours").value = state.quick.hours ?? "";
  $("#qAwakenings").value = state.quick.awakenings ?? 0;
  $("#qDemand").value = state.quick.demand ?? "media";
  $("#qStress").value = state.quick.stress ?? "medio";
  $("#qCafLate").checked = !!state.quick.cafLate;
  $("#qPain").checked = !!state.quick.pain;

  $("#btnCalcNow").addEventListener("click", updateDashboard);
  $("#btnGoSleep").addEventListener("click", () => setActiveView("sleep"));
  $("#btnGoNap").addEventListener("click", () => setActiveView("nap"));

  // hygiene
  renderChecklist();

  // nap
  initNap();

  // training
  $("#btnGenTraining").addEventListener("click", genTraining);
  $("#btnToggleExplain").addEventListener("click", () => {
    const box = $("#exerciseHelp");
    box.classList.toggle("hidden");
    $("#btnToggleExplain").textContent = box.classList.contains("hidden")
      ? "Ver explicação dos exercícios"
      : "Ocultar explicação dos exercícios";
  });

  // breathing
  initBreath();

  // caffeine
  $("#btnCalcCut").addEventListener("click", calcCut);
  $("#btnLogDose").addEventListener("click", logDose);
  $("#btnClearCafLog").addEventListener("click", clearCaffeineDay);

  refreshSidebar();
  updateDashboard();
  calcCut();
}

document.addEventListener("DOMContentLoaded", () => {
  initTopActions();
  hydrateUI();
});