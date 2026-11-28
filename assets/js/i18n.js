// Cambio de idioma ES/EN. El español vive en el HTML; aquí solo está la versión en inglés.
const I18N_EN = {
  // ---- comunes
  t_home: "IBEC Capital · Purpose-driven investment advisory",
  t_profile: "Investor profile and simulator · IBEC Capital",
  nav_about: "About", nav_method: "Approach", nav_solutions: "Solutions", nav_offices: "Offices", nav_profile: "Investor profile",
  ft_privacy: "Privacy notice", ft_links: "Links", ft_funds: "GBM funds", nav_home: "Home",
  legal: `<p>Illustrative, non-personalized simulation. IBEC Capital is a simulated advisory office created as an academic project for the Universidad GBM training program. This is not an official GBM website.</p>
    <p>All content is informational and educational; it is not an offer, nor investment, tax or legal advice or a recommendation. Past performance does not guarantee future results. All estimates are based on assumptions. The investment products mentioned are offered by Grupo Bursátil Mexicano, S.A. de C.V., Casa de Bolsa; final terms are set out in the contractual documents.</p>
    <p>Photos of Mexico City, Monterrey and Cancún: own archive.</p>`,
  legal_short: `<p>Illustrative, non-personalized simulation. IBEC Capital is a simulated office created as an academic project for Universidad GBM. This is not an official GBM website. Investment products offered by Grupo Bursátil Mexicano, S.A. de C.V., Casa de Bolsa.</p>`,

  // ---- inicio
  hero_k: "Investment advisory · Mexico City · Monterrey · Guadalajara · Cancún",
  hero_h: "Wealth is changing hands. So is the way to invest it.",
  hero_p: "We are a next-generation wealth advisory office. We help families and professionals give every peso a purpose and a time horizon, using the Invest with Purpose methodology and GBM's investment products.",
  cta_profile: "Find your profile", cta_talk: "Book a conversation",
  s1: "<b>Purpose first</b><span>Every peso with a goal and a horizon</span>",
  s2: "<b>Evidence, not forecasts</b><span>Diversification and discipline</span>",
  s3: "<b>Institutional backing</b><span>Products by GBM, a regulated Mexican brokerage</span>",
  s4: "<b>Four cities</b><span>Mexico City (HQ), Monterrey, Guadalajara and Cancún</span>",
  ab_k: "Next generation",
  ab_h: "A generation that inherits, builds and decides",
  ab_p: "Inheriting wealth is not the same as knowing how to invest it. When money moves from one generation to the next, goals change and new questions appear: the kids' college, starting a business, retirement, caring for parents. IBEC Capital was born to guide that transition with a clear plan and plain language.",
  p1: `<span class="num">01</span><h3>Purpose before product</h3><p class="muted">Horizon, liquidity and risk come from your goals, never the other way around.</p>`,
  p2: `<span class="num">02</span><h3>Advisors from your generation</h3><p class="muted">A young, digital and certified team that speaks your language.</p>`,
  p3: `<span class="num">03</span><h3>Real follow-up</h3><p class="muted">Regular reviews so you don't react to market noise.</p>`,
  me_h: "First the why. Then the when. Finally, the how.",
  me_p: "We organize your wealth by short, medium and long-term goals, so the money behind your peace of mind doesn't take the same risk as your retirement savings.",
  st1: `<span class="num">01 · The conversation</span><h3>We start by getting to know you</h3><p class="muted">Your goals, cash flow, debts and priorities. None of this can be inferred from an amount.</p>`,
  st2: `<span class="num">02 · Every peso with a horizon</span><h3>We split money by purpose</h3><p class="muted">Money is grouped by what it will achieve and when it will be used.</p>`,
  st3: `<span class="num">03 · The portfolio</span><h3>We pick the vehicles</h3><p class="muted">Funds are chosen only once goals and horizons are clear.</p>`,
  b1: `<div class="label"><b>Short term</b><span>Liquidity and reserve fund</span></div><div class="bar">Less than 12 months</div>`,
  b2: `<div class="label"><b>Medium term</b><span>Diversification</span></div><div class="bar">2 to 10 years</div>`,
  b3: `<div class="label"><b>Long term</b><span>Growth and retirement</span></div><div class="bar">More than 10 years</div>`,
  quote: "“It's not just about numbers: it's about aligning money with what you value and the life you want to build.”",
  so_k: "Advisory solutions", so_h: "A service level for every stage of your wealth",
  so_p: "We work with GBM's Invest with Purpose advisory menu. The service level depends on the amount you will actually invest.",
  c1: `<span class="tag">Digital</span><h3>Digital Advisory</h3><p class="muted">Starting at</p><p class="price">MXN $100</p><p class="muted small">Goal-based recommended portfolio, no assigned advisor.</p><ul><li>No advisory fee</li><li>Fund fees apply</li></ul>`,
  c2: `<span class="tag">Wealth</span><h3>ICP Essentials</h3><p class="muted">Starting at</p><p class="price">MXN $300,000</p><p class="muted small">Three-pillar model portfolio (Reserve, Balanced and Equity) in MXN or USD.</p><ul><li>MXN $100,000 minimum per pillar</li><li>Advisory fee + reduced-fee fund series</li></ul>`,
  c3: `<span class="tag">Tailored</span><h3>ICP Signature</h3><p class="muted">Starting at</p><p class="price">MXN $1,000,000</p><p class="muted small">Tailored portfolio with thematic accumulation or income accounts.</p><ul><li>Dedicated wealth advisor</li><li>Advisory fee, no fund fee</li></ul>`,
  so_fee: "Advisory fee from 1.35% to 0.67% per year depending on amount and tenure, plus VAT where applicable. Source: GBM Advisory, “Asesoría patrimonial”, 2026 reference amounts and fees (Universidad GBM materials). Final terms are set out in the contractual documents.",
  fu_k: "Four fund families", fu_h: "What each purpose is built with",
  f1: `<h4><span class="dot" style="background:#A1A1AA"></span>Liquidity</h4><p class="muted">Immediate needs and emergency fund.</p><p><code>GBMGUBL</code></p>`,
  f2: `<h4><span class="dot" style="background:#52525B"></span>Fixed income</h4><p class="muted">Reserve fund and short to medium-term goals.</p><p><code>GBMF3 · GBMDINT</code></p>`,
  f3: `<h4><span class="dot" style="background:#2B3E8C"></span>Multi-asset</h4><p class="muted">Global bonds and equities in a single fund, for medium-term goals.</p><p><code>GMP · GMP+</code></p>`,
  f4: `<h4><span class="dot" style="background:#2B59FF"></span>Equity</h4><p class="muted">Long-term growth and retirement.</p><p><code>GBMALFA · GBMTRV · GBMINT</code></p>`,
  fu_note: `Illustrative examples; not a buy recommendation. Each fund has its own operating, settlement and risk terms: see prospectuses and documents at <a href="https://gbm.com/soluciones-de-inversion/fondos/" target="_blank" rel="noopener">GBM funds</a>.`,
  x1: `<h3>Protection</h3><p class="muted small">Life and major medical insurance so a contingency doesn't break the plan.</p>`,
  x2: `<h3>Automatic contributions</h3><p class="muted small">Pay yourself first: a monthly direct debit before spending.</p>`,
  x3: `<h3>Retirement</h3><p class="muted small">Personal Retirement Plan (PPR) to complement your AFORE pension with tax benefits.</p>`,
  vi_k: "Case study", vi_h: "What a purpose-driven plan looks like",
  vi_p: "Presentation of an illustrative proposal for a family in Guadalajara: children's education, retirement, protection and the decisions on the table. Fictional case for academic purposes.",
  vi_soon: "Video coming soon", vi_soon2: "The case presentation will be published here.",
  of_k: "Presence", of_h: "Where Mexico's wealth moves",
  of_p: "In-person service in four cities and digital service nationwide.",
  o1: "Mexico City", of_note: "Illustrative locations of a simulated office for academic purposes.",
  te_k: "Team", te_h: "Young advisors, rigorous training",
  te_p: "Technical preparation, certifications in progress and a way of communicating finance designed for the new generation of investors.",
  te_bio: "Founder of IBEC Capital and creator of Zona Financiera. Studied at the National Autonomous University of Mexico (UNAM) and Universidad Autónoma de Nuevo León (UANL), and completed an academic exchange at Sungkyunkwan University (SKKU) in Seoul, South Korea. Candidate for the AMIB Figure III, Series 210 certification, preparing with Universidad GBM.",
  te_cfa: "CFA Foundations certificate", te_cap: "SKKU · Seoul",
  zf_k: "Financial education",
  zf_p: "Our content project: markets, investing and personal finance explained plainly for the new generation.",
  zf_cta: "Follow us on Instagram",
  zf1: "<b>Weekly news</b><span>What moved the markets, in one minute.</span>",
  zf2: "<b>Finance basics</b><span>Finance explained from scratch.</span>",
  zf3: "<b>Market thesis</b><span>Our economic and financial research, summed up in a reel.</span>",
  ct_k: "Start today", ct_h: "Ready to give your money a purpose?",
  ct_p: "Find your investor profile in minutes or write to us to book a first conversation.",
  ct_test: "Take the profile test", ct_mail: "Write to us",

  // ---- perfil
  pf_h: "Find your investor profile and simulate your portfolio",
  pf_p: "Answer 12 questions and tell us how much you want to invest and for how long. You'll get an illustrative portfolio with GBM's four fund types and a growth scenario based on assumptions.",
  st_1: "Step 1 of 3", st_2: "Step 2 of 3 · ", st_3: "Step 3 of 3",
  d_h: "Your details", d_note: "Your answers are processed only in your browser. This site does not send or store your information.",
  l_nombre: "First name(s)", l_apellido: "Last name(s)", l_correo: "Email",
  consent1: `I have read the <a href="#privacidad" style="text-decoration:underline">Privacy Notice</a> and give my express consent to the processing of my personal and financial data (test answers, amount and horizon) to generate my profile and projection.`,
  consent2: "Optional: I agree that Abraham Cortes may contact me to follow up and share additional guidance.",
  go_test: "Start the test", q_prev: "Back",
  m_labels: "<span>Conservative</span><span>Moderate</span><span>Balanced</span><span>Growth</span>",
  sim_h: "Your simulator", sim_p: "With your profile ready, set the amount and horizon of your investment.",
  l_monto: "Amount to invest (MXN)", l_anios: "Horizon in years (max. 90)",
  port_h: "Proposed portfolio with GBM funds",
  port_note: `Risk shown is relative across the four fund types; each fund's official risk level, prospectus and documents are available at <a href="https://gbm.com/soluciones-de-inversion/fondos/" target="_blank" rel="noopener">GBM funds</a>. For market analysis visit <a href="https://gbm.com/media/the-idea/" target="_blank" rel="noopener">The Idea GBM</a>.`,
  proj_h: "Projected growth (illustrative scenarios)",
  proj_p: "In today's pesos, with no additional contributions. Rates are working assumptions, not expected or promised returns.",
  legend: `<span><i style="background:#A1A1AA"></i>Low assumption</span><span><i style="background:var(--blue)"></i>Central assumption</span><span><i style="background:#0B0B0B"></i>High assumption</span><span><i style="background:#E4E4E7"></i>Initial amount</span>`,
  note_box: `<b>IBEC Capital, Abraham Cortes</b><br>Educational content; not investment advice or an offer of securities. Your final profile is confirmed through a formal suitability assessment and the signing of a contract. Past performance does not guarantee future results. Projections are illustrative assumptions: a portfolio's value can go up or down and you could get back less than you invested. Site created by IBEC Capital; this is not an official GBM website.`,
  restart: "Retake the test", mail_btn: "Book a conversation",
  pv_h: "Privacy Notice",
  pv: `<p><b>Data controller:</b> Abraham Eliel Cortes Contreras (IBEC Capital). Address: [TO COMPLETE]. Contact: abrahamcortescontreras@gmail.com.</p>
    <p><b>Data we collect:</b> first name, last name, email, profile test answers, investment amount and horizon (financial data).</p>
    <p><b>Purposes:</b> to generate your profile and projection, send you your results and, only if you agree, contact you to follow up and share guidance.</p>
    <p><b>Transfers:</b> we do not sell or share your data. It may be stored with a forms or database provider acting on our behalf as a processor.</p>
    <p><b>Rights:</b> you may exercise your rights of access, rectification, cancellation and objection, or withdraw your consent, by writing to the contact email. We will respond within the legal deadlines.</p>
    <p class="fine muted">Last updated: [DATE TO COMPLETE]. Base text; review it with a lawyer before publishing.</p>`,
};

(function () {
  const KEY = "ibec-lang";
  const DICTS = { en: I18N_EN };
  function apply(lang) {
    if (!["es", "en"].includes(lang)) lang = "es";
    const intl = lang !== "es";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      if (el.dataset.es === undefined) el.dataset.es = el.innerHTML;
      const tr = intl ? DICTS[lang][el.dataset.i18n] : undefined;
      el.innerHTML = tr !== undefined ? tr : el.dataset.es;
    });
    // Fotos internacionales (p. ej. SKKU) en inglés.
    document.querySelectorAll("[data-src-en]").forEach(img => {
      if (img.dataset.srcEs === undefined) { img.dataset.srcEs = img.getAttribute("src"); img.dataset.altEs = img.alt; }
      img.src = intl ? img.dataset.srcEn : img.dataset.srcEs;
      img.alt = intl ? (img.dataset.altEn || img.alt) : img.dataset.altEs;
    });
    document.querySelectorAll("[data-lang]").forEach(b => {
      const on = b.dataset.lang === lang;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on);
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    window.IBEC_LANG = lang;
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }
  let saved = "es";
  try { saved = localStorage.getItem(KEY) || "es"; } catch (e) {}
  window.IBEC_LANG = saved;
  document.querySelectorAll("[data-lang]").forEach(b =>
    b.addEventListener("click", () => apply(b.dataset.lang)));
  apply(saved);
})();
