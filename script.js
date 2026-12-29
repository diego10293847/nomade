const CONFIG = {
  BRAND_NAME: "Nomade",
  WHATSAPP_NUMBER: "5516997557576",
  GITHUB_URL: "https://diego10293847.github.io/nomade/",
  DEFAULT_WA_MSG:
    "Olá, Nomade! Escaneie o QR Code e quero ver uma demonstração do sistema de atendimento automático para minha empresa.",
};

function buildWaUrl(message) {
  return `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function formatBRL(value) {
  return `R$\u00A0${Math.round(value).toLocaleString("pt-BR")}`;
}

/* --- 1. Injeção da Marca e Links WhatsApp --- */
function initBrandAndLinks() {
  document.querySelectorAll("[data-brand-name]").forEach((el) => {
    el.textContent = CONFIG.BRAND_NAME;
  });
  document.title = `${CONFIG.BRAND_NAME} — Atendimento Inteligente 24h no WhatsApp`;

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const contextMessages = {
    topbar: `Olá, ${CONFIG.BRAND_NAME}! Vim pelo site e quero testar o atendimento automático no WhatsApp.`,
    hero: CONFIG.DEFAULT_WA_MSG,
    final: `Olá, ${CONFIG.BRAND_NAME}! Escaneie o QR Code e quero agendar uma demonstração de 15 min para minha empresa.`,
    footer: `Olá, ${CONFIG.BRAND_NAME}! Quero saber mais sobre automação de WhatsApp e integrações.`,
    fab: CONFIG.DEFAULT_WA_MSG,
  };

  document.querySelectorAll("[data-wa-link]").forEach((link) => {
    const key = link.getAttribute("data-wa-link");
    const msg = contextMessages[key] || CONFIG.DEFAULT_WA_MSG;
    link.setAttribute("href", buildWaUrl(msg));
  });
}

/* --- 2. Simulador Interativo de WhatsApp (Live Bot Demo com Mini-Agenda) --- */
const SCENARIOS = {
  clinica: {
    user: "Quero agendar uma consulta",
    typing: "consultando agenda...",
    delay: 600,
    bot: "Olá! Temos horários livres com a Dra. Camila esta semana. Escolha o melhor para você:",
    agendaLabel: "📅 Horários disponíveis · toque para agendar",
    slots: ["Ter · 14:00", "Qua · 10:30", "Qui · 16:00"],
    confirmText: (slot) =>
      `Perfeito! Pré-agendado para ${slot}. Já ativei o lembrete automático 2h antes.`,
    badge: "📅 Agenda sincronizada · 1,2s",
  },
  odonto: {
    user: "Qual o valor da avaliação e horários?",
    typing: "verificando agenda...",
    delay: 600,
    bot: "A avaliação completa inclui diagnóstico digital. Temos vagas abertas amanhã — prefere manhã ou tarde?",
    agendaLabel: "📅 Vagas abertas · toque para escolher",
    slots: ["Amanhã · 09:00", "Amanhã · 15:30"],
    confirmText: (slot) =>
      `Perfeito! Seu encaixe de avaliação ficou confirmado para ${slot}. Já enviei o endereço e o lembrete automático.`,
    badge: "✨ Triagem + Agendamento 24h",
  },
  advocacia: {
    user: "Preciso de orientação urgente",
    typing: "organizando atendimento...",
    delay: 600,
    bot: "Entendi a urgência. Já registrei seu contato com sigilo. Selecione um horário para reunião inicial com o Dr. Henrique:",
    agendaLabel: "📅 Agenda prioritária · toque para reservar",
    slots: ["Hoje · 17:30", "Amanhã · 11:00"],
    confirmText: (slot) =>
      `Reunião inicial reservada para ${slot} com o Dr. Henrique. Você receberá a confirmação e orientações por aqui.`,
    badge: "⚖️ Triagem jurídica automática",
  },
};

function initWhatsappSimulator() {
  const chatEl = document.getElementById("simChat");
  const statusEl = document.getElementById("simHeaderStatus");
  const buttons = document.querySelectorAll(".scenario-btn");
  if (!chatEl || !buttons.length) return;

  let runId = 0;

  function renderConfirmation(sc, slot) {
    const existing = chatEl.querySelector(".bubble-confirm");
    if (existing) existing.remove();

    const confirmBubble = document.createElement("div");
    confirmBubble.className = "bubble bubble-bot bubble-confirm";

    const msgNode = document.createElement("div");
    msgNode.textContent = sc.confirmText(slot);
    confirmBubble.appendChild(msgNode);

    const badge = document.createElement("span");
    badge.className = "bubble-badge";
    badge.textContent = sc.badge;
    confirmBubble.appendChild(badge);

    chatEl.appendChild(confirmBubble);
  }

  function runScenario(key) {
    const sc = SCENARIOS[key];
    if (!sc) return;

    runId += 1;
    const currentRun = runId;

    buttons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-scenario") === key);
    });

    chatEl.innerHTML = "";

    const userBubble = document.createElement("div");
    userBubble.className = "bubble bubble-user";
    userBubble.textContent = sc.user;
    chatEl.appendChild(userBubble);

    const typingEl = document.createElement("div");
    typingEl.className = "typing-pill";
    typingEl.innerHTML = `<span class="typing-dots" aria-hidden="true"><span></span><span></span><span></span></span><span>${sc.typing}</span>`;
    chatEl.appendChild(typingEl);

    if (statusEl) statusEl.textContent = sc.typing;

    window.setTimeout(() => {
      if (currentRun !== runId) return;
      typingEl.remove();

      const botBubble = document.createElement("div");
      botBubble.className = "bubble bubble-bot";

      const textNode = document.createElement("div");
      textNode.textContent = sc.bot;
      botBubble.appendChild(textNode);

      const agendaBox = document.createElement("div");
      agendaBox.className = "mini-agenda";

      const agendaLabel = document.createElement("span");
      agendaLabel.className = "mini-agenda-label";
      agendaLabel.textContent = sc.agendaLabel;
      agendaBox.appendChild(agendaLabel);

      const chipsWrap = document.createElement("div");
      chipsWrap.className = "slot-chips";
      chipsWrap.setAttribute("role", "group");
      chipsWrap.setAttribute("aria-label", "Horários disponíveis");

      sc.slots.forEach((slot) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "slot-chip";
        chip.textContent = slot;
        chip.setAttribute("data-slot", slot);
        chip.setAttribute("aria-pressed", "false");

        chip.addEventListener("click", () => {
          if (currentRun !== runId) return;
          chipsWrap.querySelectorAll(".slot-chip").forEach((item) => {
            const selected = item === chip;
            item.classList.toggle("is-selected", selected);
            item.setAttribute("aria-pressed", String(selected));
          });
          renderConfirmation(sc, slot);
        });

        chipsWrap.appendChild(chip);
      });

      agendaBox.appendChild(chipsWrap);
      botBubble.appendChild(agendaBox);

      chatEl.appendChild(botBubble);
      if (statusEl) statusEl.textContent = "online agora";
    }, sc.delay);
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      runScenario(btn.getAttribute("data-scenario"));
    });
  });

  // Auto-play Cenário 1 (Clínica) após 0,8s para gerar movimento imediato
  window.setTimeout(() => {
    if (runId === 0) runScenario("clinica");
  }, 800);
}

/* --- 3. Toggle Dopamina: Antes vs. Depois --- */
const COMPARE_DATA = {
  before: {
    tag: "HOJE",
    tempo: "2h a 6h (perde venda)",
    integracoes: "Planilha solta e erro de pedido",
    entregas: "Cliente cobrando toda hora",
    controle: "No escuro, sem números",
  },
  after: {
    tag: "COM A NOMADE",
    tempo: "Menos de 5 segundos (24/7)",
    integracoes: "ERP, estoque e agenda em tempo real",
    entregas: "Atualização automática no WhatsApp",
    controle: "Portal Exclusivo + Relatórios reais",
  },
};

function initCompareToggle() {
  const shell = document.getElementById("compareShell");
  const switchBtn = document.getElementById("compareSwitch");
  const btnBefore = document.getElementById("btnBefore");
  const btnAfter = document.getElementById("btnAfter");
  if (!shell || !switchBtn) return;

  COMPARE_DATA.after.tag = `COM A ${CONFIG.BRAND_NAME.toUpperCase()}`;

  function setMode(mode) {
    const isAfter = mode === "after";
    shell.setAttribute("data-mode", mode);
    shell.classList.toggle("is-after", isAfter);
    switchBtn.setAttribute("aria-checked", String(isAfter));
    if (btnBefore) btnBefore.classList.toggle("is-active", !isAfter);
    if (btnAfter) btnAfter.classList.toggle("is-active", isAfter);

    const data = isAfter ? COMPARE_DATA.after : COMPARE_DATA.before;
    shell.querySelectorAll(".compare-card").forEach((card) => {
      const key = card.getAttribute("data-card");
      const tagEl = card.querySelector(".compare-tag");
      const valEl = card.querySelector(".compare-value");
      if (tagEl) tagEl.textContent = data.tag;
      if (valEl && data[key]) valEl.textContent = data[key];
    });
  }

  switchBtn.addEventListener("click", () => {
    const next = shell.classList.contains("is-after") ? "before" : "after";
    setMode(next);
  });
  if (btnBefore) btnBefore.addEventListener("click", () => setMode("before"));
  if (btnAfter) btnAfter.addEventListener("click", () => setMode("after"));
}

/* --- 4. Calculadora Tátil em Tempo Real --- */
function initCalculator() {
  const leadsSlider = document.getElementById("leadsSlider");
  const ticketSlider = document.getElementById("ticketSlider");
  const leadsVal = document.getElementById("leadsValue");
  const ticketVal = document.getElementById("ticketValue");
  const amountEl = document.getElementById("calcAmount");
  const metaEl = document.getElementById("calcMeta");
  const waBtn = document.getElementById("calcWaBtn");
  if (!leadsSlider || !ticketSlider || !amountEl || !waBtn) return;

  function updateSliderTrack(input) {
    const min = Number(input.min);
    const max = Number(input.max);
    const val = Number(input.value);
    const pct = ((val - min) / (max - min)) * 100;
    input.style.setProperty("--fill-pct", `${pct}%`);
  }

  function recalculate() {
    const leads = Number(leadsSlider.value);
    const ticket = Number(ticketSlider.value);

    updateSliderTrack(leadsSlider);
    updateSliderTrack(ticketSlider);

    if (leadsVal) leadsVal.textContent = `${leads} / dia`;
    if (ticketVal) ticketVal.textContent = formatBRL(ticket);

    // Estimativa conservadora: ~25% chegam em picos/fora do horário × 15% de recuperação
    const vendasRecuperadas = Math.max(1, Math.round(leads * 30 * 0.25 * 0.15));
    const receitaMensal = vendasRecuperadas * ticket;
    const formatted = formatBRL(receitaMensal);

    amountEl.textContent = formatted;
    if (metaEl) {
      metaEl.textContent = `~${vendasRecuperadas} atendimentos recuperados/mês fora do horário ou em picos.`;
    }

    const simMsg = `Olá, ${CONFIG.BRAND_NAME}! Fiz a simulação no site (${leads} atendimentos/dia, valor médio ${formatBRL(ticket)}, estimativa de ${formatted}/mês) e quero ver o sistema funcionando.`;
    waBtn.setAttribute("href", buildWaUrl(simMsg));
  }

  leadsSlider.addEventListener("input", recalculate);
  ticketSlider.addEventListener("input", recalculate);
  recalculate();
}

/* --- 5. FAQ Accordion --- */
function initFaq() {
  const triggers = document.querySelectorAll(".faq-trigger");
  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panel = btn.nextElementSibling;
      btn.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });
}

/* --- 6. Scroll Reveal & Floating WhatsApp FAB --- */
function initObservers() {
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => revealObs.observe(el));

    const heroEl = document.getElementById("hero");
    const fabEl = document.getElementById("waFab");
    if (heroEl && fabEl) {
      const fabObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            fabEl.classList.toggle("is-visible", !entry.isIntersecting);
          });
        },
        { threshold: 0.15 }
      );
      fabObs.observe(heroEl);
    }
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initBrandAndLinks();
  initWhatsappSimulator();
  initCompareToggle();
  initCalculator();
  initFaq();
  initObservers();
});
