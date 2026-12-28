(() => {
  const aiScenarios = {
    calc: {
      src: "assets/ask-tracerr-calculation.png",
      alt: "Ask Tracerr explaining how an activation control penalty is calculated across three stages, with the 5-step allocation formula, arithmetic check, and a full table of frozen asset owner deductions.",
      defaultIdx: 0, // First highlight (Question)
      annotations: [
        {
          id: "q1-prompt",
          tag: "Question",
          title: "Plain-language query",
          desc: "Ask about a specific settlement candidate, asset, or period without building a spreadsheet or SQL query.",
          top: 15.2,
          height: 6.2
        },
        {
          id: "q1-rules",
          tag: "Implemented rules",
          title: "5-step allocation formula",
          desc: "Explains the exact delivery-error weighting rule, 90% owner share, and signed penalty perspective.",
          top: 29.2,
          height: 15.1
        },
        {
          id: "q1-arithmetic",
          tag: "Arithmetic",
          title: "Sub-cent formula verification",
          desc: "Verifies the first-quarter-hour weight, allocated penalty, and 90% owner deduction to sub-cent precision.",
          top: 64.2,
          height: 5.2
        },
        {
          id: "q1-table",
          tag: "Table",
          title: "Frozen owner deductions",
          desc: "Lists every asset's signed EUR deduction directly from the frozen settlement candidate.",
          top: 70.2,
          height: 25.0
        }
      ]
    },
    penalties: {
      src: "assets/ask-tracerr-penalties.png",
      alt: "Ask Tracerr answering why BESS 9 and 10 have such high penalties, with peer weight comparisons, arithmetic reconciliation, a summary table, and an asset ranking bar chart.",
      defaultIdx: 0, // First highlight (Follow-up)
      annotations: [
        {
          id: "q2-prompt",
          tag: "Follow-up",
          title: "Natural follow-up question",
          desc: "Investigate anomalies across peer assets without switching tools or exporting raw CSVs.",
          top: 0.4,
          height: 4.6
        },
        {
          id: "q2-cause",
          tag: "Root cause",
          title: "Delivery-error weight comparison",
          desc: "Shows why BESS 9 and 10 carry 1.44× and 2.09× higher allocations than BESS 8—not a higher tariff.",
          top: 6.8,
          height: 20.0
        },
        {
          id: "q2-table",
          tag: "Table",
          title: "Top-penalised assets summary",
          desc: "Side-by-side weights, portfolio shares, allocated penalties, and frozen owner deductions.",
          top: 54.4,
          height: 17.4
        },
        {
          id: "q2-plot",
          tag: "Plot",
          title: "Asset ranking bar chart",
          desc: "Visualises the full portfolio penalty ranking so outliers stand out immediately.",
          top: 72.4,
          height: 19.6
        }
      ]
    }
  };

  // --- Inline annotated Ask Tracerr viewer ---
  const tabs = document.querySelectorAll("[data-ai-tab]");
  const scrollBox = document.getElementById("ai-inline-scroll");
  const imgEl = document.getElementById("ai-inline-img");
  const highlightsEl = document.getElementById("ai-annotation-highlights");
  const notesListEl = document.getElementById("ai-notes-list");

  function activateAnnotation(index, behavior = "smooth") {
    if (!highlightsEl || !notesListEl) return;
    const boxes = highlightsEl.querySelectorAll(".annotation-box");
    const buttons = notesListEl.querySelectorAll(".note-btn");

    boxes.forEach((box, i) => box.classList.toggle("is-active", i === index));
    buttons.forEach((btn, i) => btn.classList.toggle("is-active", i === index));

    const targetBox = boxes[index];
    if (targetBox && scrollBox) {
      const boxTop = targetBox.offsetTop;
      const boxHeight = targetBox.offsetHeight;
      const viewHeight = scrollBox.clientHeight;
      const scrollTo = Math.max(0, boxTop - Math.max(24, (viewHeight - boxHeight) / 2));
      scrollBox.scrollTo({ top: scrollTo, behavior });
    }
  }

  function renderScenario(key, behavior = "smooth") {
    const data = aiScenarios[key];
    if (!data || !imgEl || !highlightsEl || !notesListEl) return;

    tabs.forEach((tab) => {
      const active = tab.dataset.aiTab === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    imgEl.alt = data.alt;
    const sameSrc = imgEl.getAttribute("src") === data.src;
    if (!sameSrc) imgEl.src = data.src;

    highlightsEl.innerHTML = "";
    notesListEl.innerHTML = "";

    data.annotations.forEach((item, idx) => {
      const box = document.createElement("div");
      box.className = "annotation-box";
      box.style.top = `${item.top}%`;
      box.style.height = `${item.height}%`;
      const label = document.createElement("span");
      label.className = "annotation-box-label";
      label.textContent = item.tag;
      box.appendChild(label);
      highlightsEl.appendChild(box);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "note-btn";
      btn.innerHTML = `<span class="note-tag">${item.tag}</span><strong>${item.title}</strong><p>${item.desc}</p>`;
      btn.addEventListener("click", () => activateAnnotation(idx, "smooth"));
      notesListEl.appendChild(btn);
    });

    const focusDefault = () => activateAnnotation(data.defaultIdx, behavior);
    if (sameSrc && imgEl.complete && imgEl.naturalWidth > 0) {
      focusDefault();
    } else {
      imgEl.addEventListener("load", focusDefault, { once: true });
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => renderScenario(tab.dataset.aiTab, "smooth"));
  });

  if (imgEl && highlightsEl && notesListEl) {
    renderScenario("calc", "auto");
  }

  // --- Code snippet tabs ---
  const codeTabs = document.querySelectorAll("[data-code-tab]");
  const codePanels = document.querySelectorAll("[data-code-panel]");

  codeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.codeTab;
      codeTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      codePanels.forEach((panel) => {
        const active = panel.dataset.codePanel === target;
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
      });
    });
  });
})();
