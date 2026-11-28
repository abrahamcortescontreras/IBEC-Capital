(() => {
  const $ = id => document.getElementById(id);
  const L = () => (window.IBEC_LANG === "en" ? "en" : "es");
  const MIN_MONTO = 300000;

  const T = {
    es: {
      qOf: (i, n) => `Pregunta ${i} de ${n}`, next: "Siguiente", see: "Ver mi perfil",
      errName: "Escribe tu nombre.", errMail: "Escribe un correo válido.", errConsent: "Para continuar, acepta el Aviso de Privacidad.",
      errOpt: "Elige una opción para continuar.",
      errMin: "El monto mínimo para simular es de $300,000 MXN.", errYears: "El horizonte debe estar entre 1 y 90 años.",
      title: n => `${n}, este es tu perfil`, score: s => `Puntaje: ${s} de 48.`,
      mod: m => `Modalidad sugerida por monto: <b>${m}</b>. `,
      fee: (f, a) => `Comisión de asesoría de referencia: ${f}% anual (cliente nuevo), aprox. ${a} al año más IVA.`,
      short1: "Con un horizonte de 1 año o menos, el portafolio se limita a liquidez y deuda.",
      shortN: (y, p) => `Tu horizonte de ${y} años es corto para tu perfil, así que se usa la mezcla ${p}.`,
      th: ["Tipo de fondo", "Fondos GBM", "Función", "Riesgo relativo", "%", "Monto"], total: "Total",
      year: "Año", low: "Supuesto bajo", mid: "Supuesto central", high: "Supuesto alto", real: "real anual", yr: "a",
      subject: p => `Perfil de inversionista IBEC: ${p}`, ph: "nombre@correo.com", loc: "es-MX",
      million: "M", thousand: "mil",
    },
    en: {
      qOf: (i, n) => `Question ${i} of ${n}`, next: "Next", see: "See my profile",
      errName: "Enter your name.", errMail: "Enter a valid email.", errConsent: "To continue, accept the Privacy Notice.",
      errOpt: "Choose an option to continue.",
      errMin: "The minimum amount to simulate is MXN $300,000.", errYears: "The horizon must be between 1 and 90 years.",
      title: n => `${n}, this is your profile`, score: s => `Score: ${s} out of 48.`,
      mod: m => `Suggested service level for this amount: <b>${m}</b>. `,
      fee: (f, a) => `Reference advisory fee: ${f}% per year (new client), approx. ${a} per year plus VAT.`,
      short1: "With a horizon of 1 year or less, the portfolio is limited to liquidity and fixed income.",
      shortN: (y, p) => `Your ${y}-year horizon is short for your profile, so the ${p} mix is used.`,
      th: ["Fund type", "GBM funds", "Role", "Relative risk", "%", "Amount"], total: "Total",
      year: "Year", low: "Low assumption", mid: "Central assumption", high: "High assumption", real: "real per year", yr: "y",
      subject: p => `IBEC investor profile: ${p}`, ph: "name@email.com", loc: "en-US",
      million: "M", thousand: "k",
    },
  };

  const Q = [
    { es: ["¿Cuál es tu edad?", ["Más de 60 años", "De 46 a 60 años", "De 31 a 45 años", "30 años o menos"]],
      en: ["How old are you?", ["Over 60", "46 to 60", "31 to 45", "30 or younger"]] },
    { es: ["¿Cuál es el objetivo principal de esta inversión?", ["Proteger mi dinero y tenerlo disponible", "Generar ingresos estables", "Equilibrar estabilidad y crecimiento", "Hacer crecer mi patrimonio a largo plazo"]],
      en: ["What is the main goal of this investment?", ["Protect my money and keep it available", "Generate steady income", "Balance stability and growth", "Grow my wealth over the long term"]] },
    { es: ["¿Cuándo vas a necesitar la mayor parte de este dinero?", ["En menos de 1 año", "Entre 1 y 3 años", "Entre 3 y 7 años", "En más de 7 años"]],
      en: ["When will you need most of this money?", ["In less than 1 year", "In 1 to 3 years", "In 3 to 7 years", "In more than 7 years"]] },
    { es: ["¿Cómo describes tus ingresos?", ["Variables e inciertos", "Variables, pero recurrentes", "Estables", "Estables y con tendencia a crecer"]],
      en: ["How would you describe your income?", ["Variable and uncertain", "Variable but recurring", "Stable", "Stable and growing"]] },
    { es: ["¿Tienes un fondo de emergencia aparte de esta inversión?", ["No tengo", "Menos de 3 meses de gastos", "Entre 3 y 6 meses de gastos", "Más de 6 meses de gastos"]],
      en: ["Do you have an emergency fund apart from this investment?", ["I don't have one", "Less than 3 months of expenses", "3 to 6 months of expenses", "More than 6 months of expenses"]] },
    { es: ["¿Qué parte de tu dinero disponible representa esta inversión?", ["Más del 75%", "Entre 50% y 75%", "Entre 25% y 50%", "Menos del 25%"]],
      en: ["What share of your available money does this investment represent?", ["More than 75%", "50% to 75%", "25% to 50%", "Less than 25%"]] },
    { es: ["¿Qué experiencia tienes invirtiendo?", ["Ninguna", "CETES, pagarés o cuentas de ahorro", "Fondos de inversión o PPR", "Acciones, ETFs u otros instrumentos de mercado"]],
      en: ["What investing experience do you have?", ["None", "Treasury bills, CDs or savings accounts", "Mutual funds or retirement plans", "Stocks, ETFs or other market instruments"]] },
    { es: ["¿Qué tanto entiendes la diversificación internacional y el efecto del tipo de cambio?", ["Nada", "Poco", "Lo suficiente", "Muy bien"]],
      en: ["How well do you understand international diversification and currency effects?", ["Not at all", "A little", "Well enough", "Very well"]] },
    { es: ["Si tu portafolio de $1,000,000 bajara 20% en un año, ¿qué harías?", ["Lo vendería todo", "Vendería una parte para proteger lo que queda", "Esperaría, porque no necesito ese dinero pronto", "Aprovecharía para invertir más"]],
      en: ["If your $1,000,000 portfolio fell 20% in a year, what would you do?", ["Sell everything", "Sell part of it to protect the rest", "Wait, since I don't need that money soon", "Invest more"]] },
    { es: ["¿Qué caída temporal en un año podrías soportar sin cambiar tu plan?", ["Hasta 5%", "Hasta 10%", "Hasta 20%", "Más de 20%"]],
      en: ["What temporary one-year drop could you tolerate without changing your plan?", ["Up to 5%", "Up to 10%", "Up to 20%", "More than 20%"]] },
    { es: ["¿Qué prefieres para tu portafolio?", ["Poca variación, aunque crezca poco", "Algo de variación", "Variación moderada a cambio de más crecimiento potencial", "Variación alta a cambio de mayor crecimiento potencial"]],
      en: ["What do you prefer for your portfolio?", ["Little variation, even if it grows little", "Some variation", "Moderate variation for more growth potential", "High variation for higher growth potential"]] },
    { es: ["En la última caída fuerte del mercado (por ejemplo, 2020), ¿qué hiciste?", ["Vendí todo", "No invertía en ese momento", "Mantuve mis inversiones", "Invertí más"]],
      en: ["In the last sharp market drop (for example, 2020), what did you do?", ["Sold everything", "I wasn't investing then", "Held my investments", "Invested more"]] },
  ];

  const PROFILES = [
    { es: ["Conservador", "Priorizas estabilidad y liquidez sobre el crecimiento."], en: ["Conservative", "You prioritize stability and liquidity over growth."], mix: [30, 50, 20, 0] },
    { es: ["Moderado", "Buscas estabilidad con una porción acotada de crecimiento."], en: ["Moderate", "You seek stability with a limited share of growth."], mix: [15, 40, 30, 15] },
    { es: ["Balanceado", "Equilibras estabilidad y crecimiento en horizontes medios y largos."], en: ["Balanced", "You balance stability and growth over medium and long horizons."], mix: [10, 25, 30, 35] },
    { es: ["Crecimiento", "Toleras variación a cambio de crecimiento potencial de largo plazo."], en: ["Growth", "You accept variation in exchange for long-term growth potential."], mix: [5, 10, 25, 60] },
  ];
  const FUNDS = [
    { es: ["Liquidez", "Disponibilidad inmediata", "Bajo"], en: ["Liquidity", "Immediate availability", "Low"], f: "GBMGUBL", color: "#A1A1AA" },
    { es: ["Deuda", "Reserva y estabilidad", "Bajo a moderado"], en: ["Fixed income", "Reserve and stability", "Low to moderate"], f: "GBMF3 · GBMDINT", color: "#52525B" },
    { es: ["Multiactivo", "Diversificación global", "Moderado"], en: ["Multi-asset", "Global diversification", "Moderate"], f: "GMP · GMP+", color: "#2B3E8C" },
    { es: ["Renta variable", "Crecimiento de largo plazo", "Alto"], en: ["Equity", "Long-term growth", "High"], f: "GBMALFA · GBMTRV · GBMINT", color: "#2B59FF" },
  ];
  // Supuestos reales anuales (bajo, central, alto) por tipo de fondo. Ilustrativos.
  const RATES = [[0.005, 0.01, 0.015], [0.005, 0.02, 0.035], [0.0, 0.03, 0.055], [-0.01, 0.045, 0.08]];
  const FEES = [[1e6, 1.35], [1.5e6, 1.30], [5e6, 1.25], [1e7, 1.20], [2e7, 1.10], [5e7, 1.00], [Infinity, 0.95]];

  const answers = new Array(Q.length).fill(null);
  let qi = 0, profileIdx = 0, score = 0;
  const fmt = n => n.toLocaleString(T[L()].loc, { style: "currency", currency: "MXN", maximumFractionDigits: 0 });
  const show = id => ["step-datos", "step-test", "step-result"].forEach(s => $(s).classList.toggle("hidden", s !== id));

  $("go-test").addEventListener("click", () => {
    const t = T[L()], nombre = $("nombre").value.trim(), correo = $("correo").value.trim();
    let e = "";
    if (!nombre) e = t.errName;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) e = t.errMail;
    else if (!$("consent").checked) e = t.errConsent;
    $("err-datos").textContent = e;
    if (e) return;
    show("step-test"); renderQ(); window.scrollTo({ top: $("step-test").offsetTop - 100, behavior: "smooth" });
  });
  ["nombre", "correo", "consent"].forEach(id => $(id).addEventListener("input", () => $("err-datos").textContent = ""));

  function renderQ() {
    const t = T[L()], [text, opts] = Q[qi][L()];
    $("q-count").textContent = t.qOf(qi + 1, Q.length);
    $("q-bar").style.width = `${(qi / Q.length) * 100}%`;
    $("q-box").innerHTML = `<h3>${text}</h3><div class="opts">${opts.map((o, i) =>
      `<label class="opt${answers[qi] === i ? " sel" : ""}"><input type="radio" name="q" value="${i}"${answers[qi] === i ? " checked" : ""}> ${o}</label>`).join("")}</div>`;
    $("q-box").querySelectorAll("input").forEach(inp => inp.addEventListener("change", () => {
      answers[qi] = +inp.value; $("err-test").textContent = "";
      $("q-box").querySelectorAll(".opt").forEach((l, i) => l.classList.toggle("sel", i === answers[qi]));
    }));
    $("q-prev").style.visibility = qi ? "visible" : "hidden";
    $("q-next").textContent = qi === Q.length - 1 ? t.see : t.next;
  }
  $("q-prev").addEventListener("click", () => { if (qi) { qi--; $("err-test").textContent = ""; renderQ(); } });
  $("q-next").addEventListener("click", () => {
    if (answers[qi] === null) { $("err-test").textContent = T[L()].errOpt; return; }
    if (qi < Q.length - 1) { qi++; renderQ(); return; }
    score = answers.reduce((a, b) => a + b + 1, 0);
    profileIdx = score <= 21 ? 0 : score <= 29 ? 1 : score <= 37 ? 2 : 3;
    renderResult(); show("step-result"); simulate();
    window.scrollTo({ top: $("step-result").offsetTop - 100, behavior: "smooth" });
  });
  $("restart").addEventListener("click", () => { answers.fill(null); qi = 0; show("step-test"); renderQ(); });

  function renderResult() {
    const t = T[L()], [name, desc] = PROFILES[profileIdx][L()];
    $("r-title").textContent = t.title($("nombre").value.trim());
    $("r-profile").textContent = name;
    $("r-desc").textContent = `${desc} ${t.score(score)}`;
    $("r-dot").style.left = `${12.5 + profileIdx * 25}%`;
    $("mail-btn").href = `mailto:abrahamcortescontreras@gmail.com?subject=${encodeURIComponent(t.subject(name))}`;
  }

  function mixFor(years) {
    const t = T[L()];
    if (years <= 1) return { mix: [60, 40, 0, 0], note: t.short1 };
    const cap = years <= 3 ? 0 : years <= 6 ? 1 : years <= 9 ? 2 : 3;
    const idx = Math.min(profileIdx, cap);
    return { mix: PROFILES[idx].mix, note: idx < profileIdx ? t.shortN(years, PROFILES[idx][L()][0]) : "" };
  }

  function simulate() {
    const t = T[L()], monto = +$("monto").value, years = Math.round(+$("anios").value);
    let e = "";
    if (!(monto >= MIN_MONTO)) e = t.errMin;
    else if (!(years >= 1 && years <= 90)) e = t.errYears;
    $("err-sim").textContent = e;
    $("sim-out").classList.toggle("hidden", !!e);
    if (e) return;

    const { mix, note } = mixFor(years);
    const mod = monto < 1000000 ? "ICP Essentials" : "ICP Signature";
    const fee = FEES.find(([lim]) => monto < lim)[1];
    $("r-modalidad").innerHTML = t.mod(mod) + t.fee(fee.toLocaleString(t.loc, { minimumFractionDigits: 2 }), fmt(monto * fee / 100)) + (note ? ` ${note}` : "");

    $("alloc-bar").innerHTML = mix.map((w, i) => w ? `<span style="width:${w}%;background:${FUNDS[i].color}" title="${FUNDS[i][L()][0]} ${w}%"></span>` : "").join("");
    $("alloc-table").innerHTML = `<tr>${t.th.map((h, i) => `<th${i > 3 ? ' class="n"' : ""}>${h}</th>`).join("")}</tr>` +
      mix.map((w, i) => { const [k, use, risk] = FUNDS[i][L()];
        return `<tr><td><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${FUNDS[i].color};margin-right:8px"></span>${k}</td><td>${FUNDS[i].f}</td><td>${use}</td><td>${risk}</td><td class="n">${w}%</td><td class="n">${fmt(monto * w / 100)}</td></tr>`; }).join("") +
      `<tr><td colspan="4"><b>${t.total}</b></td><td class="n"><b>100%</b></td><td class="n"><b>${fmt(monto)}</b></td></tr>`;

    const r = [0, 1, 2].map(s => mix.reduce((a, w, i) => a + w / 100 * RATES[i][s], 0) - fee / 100);
    const series = r.map(rate => Array.from({ length: years + 1 }, (_, k) => monto * Math.pow(1 + rate, k)));
    drawChart(series, monto, years);

    const pct = x => `${(x * 100).toLocaleString(t.loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}% ${t.real}`;
    const marks = [...new Set([1, 5, 10, 20, years].filter(y => y <= years))].sort((a, b) => a - b);
    $("proj-table").innerHTML = `<tr><th>${t.year}</th><th class="n">${t.low} (${pct(r[0])})</th><th class="n">${t.mid} (${pct(r[1])})</th><th class="n">${t.high} (${pct(r[2])})</th></tr>` +
      marks.map(y => `<tr><td>${y}</td>${series.map(s => `<td class="n">${fmt(s[y])}</td>`).join("")}</tr>`).join("");
  }

  function drawChart(series, monto, years) {
    const t = T[L()], W = 760, H = 320, Lm = 78, R = 16, Tm = 16, B = 34;
    const max = Math.max(...series[2], monto) * 1.05, min = Math.min(...series[0], monto) * 0.95;
    const x = k => Lm + (W - Lm - R) * (years ? k / years : 0);
    const y = v => Tm + (H - Tm - B) * (1 - (v - min) / (max - min));
    const compact = v => v >= 1e6 ? `$${(v / 1e6).toFixed(v >= 1e7 ? 0 : 1)} ${t.million}` : `$${Math.round(v / 1e3)} ${t.thousand}`;
    const path = s => s.map((v, k) => `${k ? "L" : "M"}${x(k).toFixed(1)} ${y(v).toFixed(1)}`).join("");
    let g = "";
    for (let i = 0; i <= 4; i++) {
      const v = min + (max - min) * i / 4, yy = y(v).toFixed(1);
      g += `<line x1="${Lm}" x2="${W - R}" y1="${yy}" y2="${yy}" stroke="#E4E4E7"/><text x="${Lm - 10}" y="${+yy + 4}" text-anchor="end" font-size="11" fill="#6B6B73">${compact(v)}</text>`;
    }
    const steps = Math.min(years, 6);
    for (let i = 0; i <= steps; i++) {
      const k = Math.round(years * i / steps);
      g += `<text x="${x(k).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#6B6B73">${k}${t.yr}</text>`;
    }
    g += `<line x1="${Lm}" x2="${W - R}" y1="${y(monto)}" y2="${y(monto)}" stroke="#D4D4D8" stroke-dasharray="4 4"/>`;
    g += series.map((s, i) => `<path d="${path(s)}" fill="none" stroke="${["#A1A1AA", "#2B59FF", "#0B0B0B"][i]}" stroke-width="${i === 1 ? 3 : 2}"/>`).join("");
    $("chart").innerHTML = g;
  }

  ["monto", "anios"].forEach(id => $(id).addEventListener("input", simulate));

  function onLang() {
    $("correo").placeholder = T[L()].ph;
    if (!$("step-test").classList.contains("hidden")) renderQ();
    if (!$("step-result").classList.contains("hidden")) { renderResult(); simulate(); }
    ["err-datos", "err-test"].forEach(id => $(id).textContent = "");
  }
  document.addEventListener("langchange", onLang);
  onLang();
})();
