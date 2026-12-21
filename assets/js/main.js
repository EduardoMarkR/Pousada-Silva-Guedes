/* Pousada Silva Guedes · v5 — interações */
(function () {
  "use strict";

  /* ================= CONFIGURAÇÃO ================= */
  var WHATSAPP = "5535988671475";

  var SUITES = [
    { id: "casal",     nome: "Suíte Casal",     casal: 1, solteiro: 0, max: 2, foto: "suite-casal",     ideal: "Ideal para casais." },
    { id: "tripla",    nome: "Suíte Tripla",    casal: 1, solteiro: 1, max: 3, foto: "suite-tripla",    ideal: "Para até três hóspedes." },
    { id: "quadrupla", nome: "Suíte Quádrupla", casal: 1, solteiro: 2, max: 4, foto: "suite-quadrupla", ideal: "Para famílias ou grupos de até quatro hóspedes." },
    { id: "familia5",  nome: "Suíte Família 5", casal: 1, solteiro: 3, max: 5, foto: "suite-familia-5", ideal: "Para famílias ou grupos de até cinco hóspedes." },
    { id: "familia6",  nome: "Suíte Família 6", casal: 1, solteiro: 4, max: 6, foto: "suite-familia-6", ideal: "Nossa maior acomodação, para até seis hóspedes." }
  ];

  var FOTOS = [
    { f: "igreja-matriz",    alt: "Igreja Matriz iluminada à noite, em frente à pousada", cap: "Igreja Matriz, em frente à pousada" },
    { f: "varanda-cortinas", alt: "Varanda com cortinas brancas e luzes penduradas", cap: "Varanda" },
    { f: "suite-janela",     alt: "Suíte com cama de casal, frigobar e janela", cap: "Suíte" },
    { f: "salao-cafe",       alt: "Salão do café da manhã com mesas e cadeiras", cap: "Salão do café" },
    { f: "recepcao-sala",    alt: "Sala de estar com poltronas, violão e painel de fotos", cap: "Sala de estar" },
    { f: "corredor",         alt: "Corredor iluminado com tapeçaria colorida", cap: "Corredor das suítes" },
    { f: "banheiro",         alt: "Banheiro privativo com box de vidro", cap: "Banheiro privativo" },
    { f: "por-do-sol",       alt: "Pôr do sol visto da pousada", cap: "Pôr do sol visto da pousada" }
  ];
  /* ================================================ */

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduced = matchMedia("(prefers-reduced-motion: reduce)");
  var pad2 = function (n) { return String(n).padStart(2, "0"); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var smooth = function () { return reduced.matches ? "auto" : "smooth"; };


  /* ---------- Menu ---------- */
  var toggle = $(".nav__toggle"), menu = $("#menu");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
    toggle.firstElementChild.textContent = open ? "Fechar menu" : "Abrir menu";
  }
  toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); toggle.focus(); } });

  /* ---------- Suítes ---------- */
  function bedsList(s) {
    var o = [s.casal + " cama de casal"];
    if (s.solteiro) o.push(s.solteiro + (s.solteiro > 1 ? " camas de solteiro" : " cama de solteiro"));
    return o;
  }
  function planSVG(s) {
    var o = ['<svg viewBox="0 0 240 180" role="img" aria-label="Planta da suíte: ' + bedsList(s).join(" e ") + ' e banheiro privativo">',
      '<rect class="wall" x="10" y="10" width="220" height="160" rx="3"/>',
      '<line class="door" x1="230" y1="122" x2="230" y2="152"/>',
      '<rect class="bath" x="172" y="10" width="58" height="52"/><text x="188" y="41">WC</text>',
      '<rect class="bed bed--double" x="24" y="22" width="64" height="74" rx="4"/>',
      '<rect class="pillow" x="29" y="27" width="25" height="10" rx="3"/><rect class="pillow" x="58" y="27" width="25" height="10" rx="3"/>'];
    var spots = [[104, 22], [24, 104], [64, 104], [104, 104]];
    for (var i = 0; i < s.solteiro; i++) {
      var x = spots[i][0], y = spots[i][1];
      o.push('<rect class="bed" x="' + x + '" y="' + y + '" width="32" height="58" rx="3"/><rect class="pillow" x="' + (x + 5) + '" y="' + (y + 4) + '" width="22" height="9" rx="3"/>');
    }
    o.push("</svg>");
    return o.join("");
  }
  var roomsEl = $("#rooms");
  SUITES.forEach(function (s) {
    var li = document.createElement("li");
    li.className = "card";
    li.innerHTML =
      '<div class="card__img"><img src="assets/fotos/' + s.foto + '.jpg" alt="Foto da ' + s.nome + '" loading="lazy">' +
        '<span class="card__cap"><svg aria-hidden="true"><use href="#i-people"/></svg>Até ' + s.max + " hóspedes</span></div>" +
      "<h3>" + s.nome + "</h3>" +
      "<p>" + bedsList(s).join(" e ") + ". " + s.ideal + "</p>" +
      '<figure class="card__plan" id="plan-' + s.id + '" hidden>' + planSVG(s) + "<figcaption>Planta ilustrativa da disposição das camas</figcaption></figure>" +
      '<div class="card__foot"><a href="#reservar" data-book="' + s.id + '">Reservar</a>' +
      '<button type="button" aria-expanded="false" aria-controls="plan-' + s.id + '">Ver planta</button></div>';
    roomsEl.appendChild(li);
    var pb = $(".card__foot button", li), box = $(".card__plan", li);
    pb.addEventListener("click", function () {
      var open = box.hidden; box.hidden = !open;
      pb.setAttribute("aria-expanded", String(open)); pb.textContent = open ? "Ocultar planta" : "Ver planta";
    });
    $("[data-book]", li).addEventListener("click", function () { choose(s.id, true); if (typeof goStep === "function") goStep(state.start && state.end ? 2 : 0); });
  });

  /* ---------- Fotos + ampliação ---------- */
  var bento = $("#bento"), lb = $("#lb"), lbImg = $("#lb-img"), lbCap = $("#lb-cap"), cur = 0;
  FOTOS.forEach(function (p, i) {
    var li = document.createElement("li");
    li.innerHTML = '<button type="button" aria-label="Ampliar foto: ' + esc(p.cap) + '"><img src="assets/fotos/' + p.f + '.jpg" alt="' + esc(p.alt) + '" loading="lazy"></button>';
    $("button", li).addEventListener("click", function () { openLb(i); });
    bento.appendChild(li);
  });
  function showLb(i) {
    cur = (i + FOTOS.length) % FOTOS.length;
    var p = FOTOS[cur];
    lbImg.src = "assets/fotos/" + p.f + ".jpg"; lbImg.alt = p.alt;
    lbCap.textContent = p.cap + " · " + (cur + 1) + " de " + FOTOS.length;
  }
  function openLb(i) { showLb(i); if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", ""); }
  $("#lb-x").addEventListener("click", function () { lb.close(); });
  $("#lb-prev").addEventListener("click", function () { showLb(cur - 1); });
  $("#lb-next").addEventListener("click", function () { showLb(cur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
  lb.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") showLb(cur - 1); if (e.key === "ArrowRight") showLb(cur + 1); });
  lb.addEventListener("close", function () { var b = $$("button", bento)[cur]; if (b) b.focus(); });

  /* ================= RESERVA ================= */
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var state = { start: null, end: null, hover: null, view: new Date(today.getFullYear(), today.getMonth(), 1), focus: new Date(today), suite: null, manual: false };
  var MES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  var DIA = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  var DIA3 = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  var same = function (a, b) { return a && b && a.getTime() === b.getTime(); };
  var addDays = function (d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; };
  var nights = function () { return state.start && state.end ? Math.round((state.end - state.start) / 864e5) : 0; };
  var fmtShort = function (d) { return DIA3[d.getDay()] + ", " + pad2(d.getDate()) + "/" + pad2(d.getMonth() + 1); };
  var fmtFull = function (d) { return DIA3[d.getDay()] + ", " + pad2(d.getDate()) + "/" + pad2(d.getMonth() + 1) + "/" + d.getFullYear(); };
  var iso = function (d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); };
  var fromIso = function (v) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };

  /* Calendário */
  var months = $("#cal-months"), prev = $("#cal-prev"), next = $("#cal-next");
  function renderCal(focusIt) {
    months.innerHTML = "";
    for (var m = 0; m < 2; m++) {
      var first = new Date(state.view.getFullYear(), state.view.getMonth() + m, 1);
      var box = document.createElement("div"); box.className = "cal__month";
      var h = document.createElement("h3"); h.textContent = MES[first.getMonth()].replace(/^./, function (c) { return c.toUpperCase(); }) + " " + first.getFullYear();
      var g = document.createElement("div"); g.className = "cal__grid"; g.setAttribute("role", "grid");
      DIA3.forEach(function (d) { var s = document.createElement("span"); s.className = "cal__dow"; s.textContent = d.charAt(0).toUpperCase(); s.setAttribute("aria-hidden", "true"); g.appendChild(s); });
      for (var b = 0; b < first.getDay(); b++) g.appendChild(document.createElement("span"));
      var days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
      for (var d = 1; d <= days; d++) {
        var date = new Date(first.getFullYear(), first.getMonth(), d);
        var btn = document.createElement("button");
        btn.type = "button"; btn.className = "cal__day"; btn.textContent = d;
        btn.dataset.t = date.getTime();
        btn.setAttribute("aria-label", DIA[date.getDay()] + ", " + d + " de " + MES[date.getMonth()] + " de " + date.getFullYear());
        btn.tabIndex = same(date, state.focus) ? 0 : -1;
        if (date < today) btn.disabled = true;
        if (same(date, today)) btn.classList.add("is-today");
        g.appendChild(btn);
      }
      box.appendChild(h); box.appendChild(g); months.appendChild(box);
    }
    if (!$('.cal__day[tabindex="0"]', months)) { var fb = $(".cal__day:not(:disabled)", months); if (fb) fb.tabIndex = 0; }
    prev.disabled = state.view.getFullYear() === today.getFullYear() && state.view.getMonth() === today.getMonth();
    paint();
    if (focusIt) { var f = $('.cal__day[data-t="' + state.focus.getTime() + '"]', months); if (f) f.focus(); }
  }
  function paint() {
    var end = state.end || (state.start && state.hover && state.hover > state.start ? state.hover : null);
    $$(".cal__day", months).forEach(function (b) {
      var t = +b.dataset.t;
      var isS = state.start && t === state.start.getTime(), isE = end && t === end.getTime();
      b.classList.toggle("is-start", !!isS);
      b.classList.toggle("is-end", !!isE);
      b.classList.toggle("solo", !!isS && !end);
      b.classList.toggle("in-range", !!(state.start && end && t > state.start.getTime() && t < end.getTime()));
      b.setAttribute("aria-pressed", String(!!(isS || (state.end && isE))));
    });
  }
  months.addEventListener("click", function (e) {
    var b = e.target.closest(".cal__day"); if (!b || b.disabled) return;
    var d = new Date(+b.dataset.t);
    if (!state.start || state.end || d <= state.start) { state.start = d; state.end = null; }
    else state.end = d;
    state.focus = d; clearErr();
    $$(".cal__day", months).forEach(function (x) { x.tabIndex = x === b ? 0 : -1; });
    paint(); update(); syncQuick();
  });
  months.addEventListener("mouseover", function (e) {
    var b = e.target.closest(".cal__day"); if (!b || state.end || !state.start) return;
    state.hover = new Date(+b.dataset.t); paint();
  });
  months.addEventListener("mouseleave", function () { state.hover = null; paint(); });
  months.addEventListener("keydown", function (e) {
    var b = e.target.closest(".cal__day"); if (!b) return;
    var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    var d = addDays(new Date(+b.dataset.t), step);
    if (d < today) return;
    state.focus = d;
    var last = new Date(state.view.getFullYear(), state.view.getMonth() + (innerWidth <= 640 ? 1 : 2), 0);
    if (d < state.view || d > last) state.view = new Date(d.getFullYear(), d.getMonth() - (d > last && innerWidth > 640 ? 1 : 0), 1);
    renderCal(true);
  });
  prev.addEventListener("click", function () { state.view = new Date(state.view.getFullYear(), state.view.getMonth() - 1, 1); renderCal(); });
  next.addEventListener("click", function () { state.view = new Date(state.view.getFullYear(), state.view.getMonth() + 1, 1); renderCal(); });
  renderCal();

  /* Hóspedes */
  var adultos = $("#adultos"), criancas = $("#criancas"), idades = $("#idades"), agesWrap = $("#ages-wrap");
  function clamp(input) {
    var v = parseInt(input.value, 10); if (isNaN(v)) v = +input.min;
    input.value = Math.min(+input.max, Math.max(+input.min, v));
    $$('[data-target="' + input.id + '"]').forEach(function (b) {
      b.disabled = +b.dataset.step < 0 ? +input.value <= +input.min : +input.value >= +input.max;
    });
  }
  $$("[data-step]").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = $("#" + b.dataset.target); t.value = (parseInt(t.value, 10) || 0) + +b.dataset.step; clamp(t); update();
    });
  });
  [adultos, criancas].forEach(function (i) { i.addEventListener("change", function () { clamp(i); update(); }); clamp(i); });
  [idades, $("#nome"), $("#obs")].forEach(function (i) { i.addEventListener("input", function () { i.removeAttribute("aria-invalid"); clearErr(); update(); }); });

  /* Escolha da suíte */
  var pick = $("#pick"), why = $("#pick-why");
  var OPTS = SUITES.concat([{ id: "sugestao", nome: "Me sugiram", max: 99 }]);
  OPTS.forEach(function (s) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "pick__opt"; b.dataset.id = s.id;
    b.setAttribute("role", "radio");
    b.innerHTML = "<b>" + s.nome.replace("Suíte ", "") + "</b><span>" + (s.id === "sugestao" ? "a pousada indica" : "até " + s.max + " pessoas") + "</span>";
    b.addEventListener("click", function () {
      if (b.getAttribute("aria-disabled") === "true") {
        why.textContent = s.nome + " recebe até " + s.max + " pessoas e o grupo tem " + total() + ". Escolha uma suíte maior.";
        return;
      }
      choose(s.id, false, true);
    });
    pick.appendChild(b);
  });
  pick.addEventListener("keydown", function (e) {
    var n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (n === undefined) return;
    e.preventDefault();
    var list = $$(".pick__opt:not([aria-disabled=true])", pick), i = list.indexOf(document.activeElement);
    var nx = list[(i + n + list.length) % list.length]; nx.click(); nx.focus();
  });
  function total() { return (+adultos.value) + (+criancas.value); }
  function smallestFit() { var t = total(); for (var i = 0; i < SUITES.length; i++) if (SUITES[i].max >= t) return SUITES[i].id; return "sugestao"; }
  function choose(id, fromRooms, manual) {
    var s = SUITES.filter(function (x) { return x.id === id; })[0];
    if (fromRooms && s && total() > s.max) {
      update();
      why.textContent = s.nome + " recebe até " + s.max + " pessoas e o grupo tem " + total() + ". Diminua o número de hóspedes para escolher esta suíte.";
      return;
    }
    state.suite = id; if (manual || fromRooms) state.manual = true;
    update();
  }
  function syncPick() {
    var t = total(), auto = smallestFit(), msg = "";
    var cur = OPTS.filter(function (o) { return o.id === state.suite; })[0];
    if (!cur || (cur.max < t)) {
      if (cur && state.manual) msg = cur.nome + " recebe até " + cur.max + " pessoas. Trocamos para a " + (SUITES.filter(function (x) { return x.id === auto; })[0] || { nome: "sugestão da pousada" }).nome + ".";
      state.suite = auto; state.manual = false;
    } else if (!state.manual) {
      state.suite = auto;
    }
    $$(".pick__opt", pick).forEach(function (b) {
      var o = OPTS.filter(function (x) { return x.id === b.dataset.id; })[0];
      var off = o.max < t, on = b.dataset.id === state.suite;
      b.setAttribute("aria-disabled", String(off));
      b.setAttribute("aria-checked", String(on));
      b.tabIndex = on ? 0 : -1;
    });
    if (!msg) {
      var sel = SUITES.filter(function (x) { return x.id === state.suite; })[0];
      if (t > 6) msg = "Grupos acima de 6 pessoas precisam de mais de uma suíte. A pousada monta a melhor combinação.";
      else if (sel && !state.manual) msg = "Para " + t + (t === 1 ? " pessoa" : " pessoas") + ", a menor suíte que atende é a " + sel.nome + ".";
    }
    why.textContent = msg;
  }

  /* Prévia e resumo */
  var bubble = $("#chat-msg"), card = $("#chat-card");
  function lines() {
    var nA = +adultos.value, nC = +criancas.value, n = nights();
    var hosp = nA + (nA === 1 ? " adulto" : " adultos");
    if (nC) hosp += " e " + nC + (nC === 1 ? " criança" : " crianças") + (idades.value.trim() ? " (" + idades.value.trim() + ")" : "");
    var s = SUITES.filter(function (x) { return x.id === state.suite; })[0];
    var nome = $("#nome").value.trim(), obs = $("#obs").value.trim();
    var out = ["Olá! 👋 Vim pelo site e gostaria de fazer uma reserva na Pousada Silva Guedes.", ""];
    out.push("👤 *Nome:* " + (nome || "…"));
    out.push("📅 *Chegada:* " + (state.start ? fmtFull(state.start) : "…"));
    out.push("📅 *Saída:* " + (state.end ? fmtFull(state.end) + " (" + n + (n === 1 ? " noite" : " noites") + ")" : "…"));
    out.push("👥 *Hóspedes:* " + hosp);
    out.push("🛏️ *Suíte:* " + (s ? s.nome : "Gostaria de uma sugestão"));
    if (obs) out.push("📝 *Observações:* " + obs);
    out.push("", "Podem confirmar a disponibilidade e o valor? 🙏");
    return out;
  }
  var lastMsg = "";
  function update() {
    syncPick();
    var n = nights();
    $("#sum-dates").textContent = state.start ? (state.end ? fmtShort(state.start) + " → " + fmtShort(state.end) + " · " + n + (n === 1 ? " noite" : " noites") : fmtShort(state.start) + " → escolha a saída") : "Escolha a chegada";
    $("#cal-hint").textContent = !state.start ? "Toque no dia da chegada e depois no dia da saída." : !state.end ? "Agora toque no dia da saída." : "Para mudar, toque em uma nova data de chegada.";
    var nA = +adultos.value, nC = +criancas.value;
    agesWrap.hidden = nC === 0;
    $("#sum-party").textContent = nA + (nA === 1 ? " adulto" : " adultos") + (nC ? " · " + nC + (nC === 1 ? " criança" : " crianças") : "");
    var s = SUITES.filter(function (x) { return x.id === state.suite; })[0];
    $("#sum-suite").textContent = s ? s.nome : "Sugestão da pousada";
    if (s) {
      card.hidden = false;
      $("#chat-img").src = "assets/fotos/" + s.foto + ".jpg";
      $("#chat-img").alt = "Foto da " + s.nome;
      $("#chat-cap").textContent = s.nome + " · até " + s.max + " pessoas";
    } else card.hidden = true;
    var txt = lines().join("\n");
    if (txt !== lastMsg) {
      bubble.innerHTML = esc(txt).replace(/\*([^*\n]+)\*/g, "<b>$1</b>");
      bubble.dataset.time = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(new Date());
      bubble.classList.remove("is-new"); void bubble.offsetWidth; bubble.classList.add("is-new");
      lastMsg = txt;
    }
  }

  /* Etapas do formulário */
  var wSteps = $$("#book .step"), wTabs = $$(".wiz__tab"), stepNow = 0;
  var wBack = $("#wiz-back"), wNext = $("#wiz-next"), wPos = $("#wiz-pos");
  function goStep(i, focus) {
    stepNow = Math.max(0, Math.min(wSteps.length - 1, i));
    wSteps.forEach(function (f, k) { f.hidden = k !== stepNow; });
    wTabs.forEach(function (t, k) {
      t.classList.toggle("is-on", k === stepNow);
      t.classList.toggle("is-done", k < stepNow);
      if (k === stepNow) t.setAttribute("aria-current", "step"); else t.removeAttribute("aria-current");
    });
    wBack.disabled = stepNow === 0;
    wNext.hidden = stepNow === wSteps.length - 1;
    wPos.textContent = "Etapa " + (stepNow + 1) + " de " + wSteps.length;
    if (focus) { var el = $("button:not([disabled]):not(.cal__nav button), input, textarea", wSteps[stepNow]); var d = $('.cal__day[tabindex="0"]', wSteps[stepNow]); (d || el) && (d || el).focus({ preventScroll: true }); }
  }
  wTabs.forEach(function (t, k) { t.addEventListener("click", function () { goStep(k, true); }); });
  wBack.addEventListener("click", function () { goStep(stepNow - 1, true); });
  wNext.addEventListener("click", function () {
    clearErr();
    if (stepNow === 0 && (!state.start || !state.end)) return fail(!state.start ? "Escolha a data de chegada no calendário." : "Escolha a data de saída no calendário.");
    goStep(stepNow + 1, true);
  });
  function stepOf(el) { for (var k = 0; k < wSteps.length; k++) if (wSteps[k].contains(el)) return k; return stepNow; }

  var err = $("#book-error");
  function clearErr() { err.hidden = true; }
  function fail(msg, el) { err.textContent = msg; err.hidden = false; if (el) { goStep(stepOf(el));  el.tagName === "INPUT" && el.setAttribute("aria-invalid", "true"); el.focus(); } }
  $("#book").addEventListener("submit", function (e) {
    e.preventDefault(); clearErr();
    var firstDay = function () { return $('.cal__day[tabindex="0"]', months) || $(".cal__day:not(:disabled)", months); };
    if (!state.start) return fail("Escolha a data de chegada no calendário.", firstDay());
    if (!state.end) return fail("Escolha a data de saída no calendário.", firstDay());
    var nome = $("#nome");
    if (!nome.value.trim()) return fail("Informe seu nome para continuar.", nome);
    var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines().join("\n"));
    var win = window.open(url, "_blank");
    if (win) { try { win.opener = null; } catch (_) {} } else location.href = url;
  });
  update();
  goStep(0);

  /* ---------- Barra rápida da abertura ---------- */
  var qIn = $("#q-in"), qOut = $("#q-out"), qG = $("#q-guests"), qErr = $("#q-err");
  qIn.min = iso(today); qOut.min = iso(addDays(today, 1));
  qIn.addEventListener("change", function () {
    var d = fromIso(qIn.value); qErr.hidden = true;
    if (!d) return;
    qOut.min = iso(addDays(d, 1));
    var o = fromIso(qOut.value);
    if (!o || o <= d) qOut.value = iso(addDays(d, 1));
  });
  qOut.addEventListener("change", function () { qErr.hidden = true; });
  function syncQuick() {
    qIn.value = state.start ? iso(state.start) : "";
    qOut.value = state.end ? iso(state.end) : "";
  }
  $("#quick").addEventListener("submit", function (e) {
    e.preventDefault();
    var a = fromIso(qIn.value), b = fromIso(qOut.value);
    if (a && a < today) { qErr.textContent = "A chegada não pode ser antes de hoje."; qErr.hidden = false; qIn.focus(); return; }
    if (a && b && b <= a) { qErr.textContent = "A saída precisa ser depois da chegada."; qErr.hidden = false; qOut.focus(); return; }
    qErr.hidden = true;
    if (a) {
      state.start = a; state.end = b || null; state.focus = a;
      state.view = new Date(a.getFullYear(), a.getMonth(), 1);
      renderCal();
    }
    var g = +qG.value;
    adultos.value = g; criancas.value = 0; clamp(adultos); clamp(criancas);
    state.manual = false;
    update();
    goStep(!a || !b ? 0 : 3);
    $("#reservar").scrollIntoView({ behavior: smooth(), block: "start" });
    setTimeout(function () {
      var target = !a || !b ? $('.cal__day[tabindex="0"]', months) : $("#nome");
      if (target) target.focus({ preventScroll: true });
    }, reduced.matches ? 0 : 650);
  });

  /* ---------- Botão flutuante ---------- */
  var fab = $("#fab"), seen = new Set();
  function fabState() { fab.classList.toggle("is-hidden", seen.size > 0 || scrollY < innerHeight * .6); }
  var fo = new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); }); fabState(); }, { threshold: .05 });
  fo.observe($("#reservar")); fo.observe($(".foot"));
  addEventListener("scroll", fabState, { passive: true }); fabState();
})();

/* Relógio da tela do celular */
(function () {
  var t = document.getElementById("phone-time");
  if (!t) return;
  function tick() { var d = new Date(); t.textContent = d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0"); }
  tick(); setInterval(tick, 30000);
})();

/* Painel da reserva com a mesma altura do celular */
(function () {
  var ph = document.querySelector(".phone"), form = document.getElementById("book");
  if (!ph || !form || !("ResizeObserver" in window)) return;
  new ResizeObserver(function () { form.style.setProperty("--phone-h", ph.offsetHeight + "px"); }).observe(ph);
})();
