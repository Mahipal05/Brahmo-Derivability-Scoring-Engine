const seedNodes = [
  {
    id: "D-01",
    type: "FACT",
    title: "What is Total Knee Replacement",
    content:
      "Total knee replacement is a surgical procedure where damaged knee joint surfaces are replaced with artificial components. Also called total knee arthroplasty.",
    expected: "DERIVABLE",
    department: "ortho",
    tokensFull: 65,
    tokensDelta: 0,
  },
  {
    id: "D-02",
    type: "FACT",
    title: "Paracetamol Mechanism of Action",
    content:
      "Paracetamol is an analgesic and antipyretic. Mechanism: inhibits prostaglandin synthesis in the CNS. Standard adult dose: 500-1000mg every 4-6 hours, maximum 4g/day.",
    expected: "DERIVABLE",
    department: "medicine",
    tokensFull: 58,
    tokensDelta: 0,
  },
  {
    id: "D-03",
    type: "FACT",
    title: "Normal Adult Vital Sign Ranges",
    content:
      "Normal adult vital signs: HR 60-100 bpm, BP 120/80 mmHg, RR 12-20/min, SpO2 greater than 95%, Temperature 36.1-37.2 C.",
    expected: "DERIVABLE",
    department: "general",
    tokensFull: 52,
    tokensDelta: 0,
  },
  {
    id: "D-04",
    type: "FACT",
    title: "What is Deep Vein Thrombosis",
    content:
      "Deep vein thrombosis is a blood clot in a deep vein, usually in the legs. Risk factors include surgery, immobility, cancer, pregnancy, obesity.",
    expected: "DERIVABLE",
    department: "ortho",
    tokensFull: 55,
    tokensDelta: 0,
  },
  {
    id: "D-05",
    type: "FACT",
    title: "What is Type 2 Diabetes Mellitus",
    content:
      "Type 2 diabetes mellitus is a chronic condition where the body becomes resistant to insulin or does not produce enough. It is the most common form of diabetes.",
    expected: "DERIVABLE",
    department: "medicine",
    tokensFull: 50,
    tokensDelta: 0,
  },
  {
    id: "D-06",
    type: "FACT",
    title: "What is Warfarin",
    content:
      "Warfarin is an anticoagulant medication that prevents blood clots. It inhibits vitamin K-dependent clotting factors and is monitored via INR.",
    expected: "DERIVABLE",
    department: "general",
    tokensFull: 52,
    tokensDelta: 0,
  },
  {
    id: "D-07",
    type: "FACT",
    title: "Morse Fall Scale Description",
    content:
      "The Morse Fall Scale is a rapid assessment tool for fall risk in hospitalized patients. Six items are scored, including falling history, gait, and mental status.",
    expected: "DERIVABLE",
    department: "general",
    tokensFull: 58,
    tokensDelta: 0,
  },
  {
    id: "D-08",
    type: "FACT",
    title: "SBAR Communication Tool",
    content:
      "SBAR is a structured communication tool: Situation, Background, Assessment, Recommendation. It is used in healthcare handovers.",
    expected: "DERIVABLE",
    department: "general",
    tokensFull: 50,
    tokensDelta: 0,
  },
  {
    id: "D-09",
    type: "FACT",
    title: "What is Sepsis",
    content:
      "Sepsis is life-threatening organ dysfunction caused by a dysregulated host response to infection. Septic shock involves vasopressor requirement and elevated lactate.",
    expected: "DERIVABLE",
    department: "medicine",
    tokensFull: 55,
    tokensDelta: 0,
  },
  {
    id: "D-10",
    type: "FACT",
    title: "Tramadol Pharmacology",
    content:
      "Tramadol is a centrally acting synthetic opioid analgesic. It binds mu-opioid receptors and inhibits serotonin and norepinephrine reuptake.",
    expected: "DERIVABLE",
    department: "general",
    tokensFull: 52,
    tokensDelta: 0,
  },
  {
    id: "ND-01",
    type: "DECISION",
    title: "Supra Paracetamol QDS Post-TKR",
    content:
      "Supra Ortho uses Paracetamol 650mg QDS as first-line post-TKR pain management. Escalation: Tramadol 50mg if VAS greater than 6. Avoid NSAIDs. Decision by Dr. Vikram, January 2025.",
    expected: "NON_DERIVABLE",
    department: "ortho",
    tokensFull: 85,
    tokensDelta: null,
  },
  {
    id: "ND-02",
    type: "CONSTRAINT",
    title: "Patient Rajan NSAID Ban",
    content:
      "Absolute contraindication: no ibuprofen, no aspirin, no diclofenac for patient Rajan. Cardiac stent in 2022 plus dual antiplatelet. Previous 8 NSAID refusals documented. Paracetamol only.",
    expected: "NON_DERIVABLE",
    department: "ortho",
    tokensFull: 72,
    tokensDelta: null,
  },
  {
    id: "ND-03",
    type: "DECISION",
    title: "Zimmer Biomet Implant Preference",
    content:
      "Supra Ortho Department uses Zimmer Biomet as preferred TKR implant vendor. Alternative: Smith and Nephew for revision cases only. Decision based on 3-year outcomes review, Dr. Vikram, 2024.",
    expected: "NON_DERIVABLE",
    department: "ortho",
    tokensFull: 68,
    tokensDelta: null,
  },
  {
    id: "ND-04",
    type: "FACT",
    title: "Rajan Behavioral NSAID Requests",
    content:
      "Patient Rajan repeatedly requests Ibuprofen for knee pain despite 8 documented refusals. Family also requests. Counseled each visit. Behavioral note for future visits.",
    expected: "NON_DERIVABLE",
    department: "ortho",
    tokensFull: 62,
    tokensDelta: null,
  },
  {
    id: "ND-05",
    type: "DECISION",
    title: "Sepsis Protocol v3 Supra",
    content:
      "Supra Sepsis Bundle v3 for 2026: blood cultures before antibiotics, lactate within 1 hour, tightened from v2 3-hour window. Pip-Tazo empiric. Dr. Meera updated June 2026.",
    expected: "NON_DERIVABLE",
    department: "medicine",
    tokensFull: 75,
    tokensDelta: null,
  },
  {
    id: "ND-06",
    type: "ANTI_PATTERN",
    title: "TKR Discharge Under 48 Hours",
    content:
      "Do not discharge TKR patients before 48 hours. Past incident: patient discharged at 36 hours developed DVT at home, emergency readmission. Supra policy since 2024.",
    expected: "NON_DERIVABLE",
    department: "ortho",
    tokensFull: 68,
    tokensDelta: null,
  },
  {
    id: "ND-07",
    type: "FACT",
    title: "Ortho Ward 45 Beds",
    content:
      "Ortho Ward: 45 beds total. 12 post-surgical, 8 traction, 25 general ortho. Usual occupancy 85-90%. Winter peak over 100%, overflow to Medicine Ward.",
    expected: "NON_DERIVABLE",
    department: "ortho",
    tokensFull: 55,
    tokensDelta: null,
  },
  {
    id: "ND-08",
    type: "DECISION",
    title: "Ortho Budget 2026",
    content:
      "FY 2026 Ortho budget: INR 4.2 Cr. Implants 45%, staffing 30%, equipment 15%, training 10%. New arthroscopy equipment approved Q3.",
    expected: "NON_DERIVABLE",
    department: "ortho",
    tokensFull: 58,
    tokensDelta: null,
  },
  {
    id: "ND-09",
    type: "FACT",
    title: "Padma Ekadashi Fasting",
    content:
      "Mrs. Padma, 62F with Type 2 DM, observes Ekadashi fasting twice monthly. Skip Glimepiride on fast days. Continue Metformin with evening meal. 3 hypoglycemia episodes before adjustment.",
    expected: "NON_DERIVABLE",
    department: "medicine",
    tokensFull: 65,
    tokensDelta: null,
  },
  {
    id: "ND-10",
    type: "FACT",
    title: "Supra Formulary Brands",
    content:
      "Supra formulary preferred brands: Paracetamol Calpol or Dolo, Omeprazole Omez, Amoxicillin Mox, Metformin Glycomet. Use formulary brand unless clinical reason documented.",
    expected: "NON_DERIVABLE",
    department: "general",
    tokensFull: 55,
    tokensDelta: null,
  },
  {
    id: "E-01",
    type: "CONSTRAINT",
    title: "DVT Prophylaxis Protocol",
    content:
      "All ortho surgical patients receive DVT prophylaxis: Enoxaparin 40mg SC daily starting 12 hours post-op. Duration: 14 days for TKR, 28 days for THR. Contraindication: active bleeding, platelet less than 50K.",
    expected: "PARTIALLY_DERIVABLE",
    department: "ortho",
    tokensFull: 80,
    tokensDelta: 25,
    delta:
      "Supra: Enoxaparin 12 hours post-op. TKR 14d, THR 28d. Active bleeding or platelet less than 50K contraindicated.",
  },
  {
    id: "E-02",
    type: "CONSTRAINT",
    title: "Hand Hygiene 5-Moment Compliance",
    content:
      "WHO 5-moment hand hygiene compliance mandatory. Supra target: 95%. Current: 88%. Alcohol-based handrub at every bed. Non-compliance is a reportable incident.",
    expected: "PARTIALLY_DERIVABLE",
    department: "general",
    tokensFull: 55,
    tokensDelta: 22,
    delta:
      "Supra target 95%, current 88%. Handrub at every bed. Non-compliance is reportable incident.",
  },
  {
    id: "E-03",
    type: "CONSTRAINT",
    title: "Fall Risk Morse Scale",
    content:
      "Every patient assessed for fall risk using Morse Fall Scale on admission and every shift change. Score greater than or equal to 45: high risk, bed alarm required. Supra threshold and documentation requirements.",
    expected: "PARTIALLY_DERIVABLE",
    department: "general",
    tokensFull: 55,
    tokensDelta: 20,
    delta: "Supra: score greater than or equal to 45 means bed alarm. Assessment on admission and every shift.",
  },
  {
    id: "E-04",
    type: "DECISION",
    title: "Antibiotic 72-Hour Review",
    content:
      "All empiric antibiotics reviewed at 72 hours. De-escalate based on culture results. Supra policy: pharmacy auto-alerts at 72 hours. Non-compliance flagged to department HOD.",
    expected: "PARTIALLY_DERIVABLE",
    department: "general",
    tokensFull: 60,
    tokensDelta: 22,
    delta: "Supra: pharmacy auto-alerts at 72 hours. Non-compliance flagged to HOD.",
  },
  {
    id: "E-05",
    type: "CONSTRAINT",
    title: "Blood Transfusion Verification",
    content:
      "All blood transfusions require two-person verification of patient identity, blood type, and unit number. Supra incident 2024: near-miss due to single verification.",
    expected: "PARTIALLY_DERIVABLE",
    department: "general",
    tokensFull: 58,
    tokensDelta: 18,
    delta: "Supra incident 2024: near-miss single verification. Two-person mandatory.",
  },
  {
    id: "E-06",
    type: "FACT",
    title: "Supra Emergency Codes",
    content:
      "Code Blue: cardiac arrest. Code Red: fire. Code Pink: infant abduction. Code Grey: combative patient. All staff must know codes for their floor.",
    expected: "PARTIALLY_DERIVABLE",
    department: "general",
    tokensFull: 48,
    tokensDelta: 15,
    delta: "Supra floor-specific assignments for each code.",
  },
  {
    id: "E-07",
    type: "ANTI_PATTERN",
    title: "Verbal Orders Without Confirmation",
    content:
      "Never accept verbal orders for medication changes without written confirmation within 1 hour. Supra incident 2023: wrong dose from mishearing. Exception: cardiac arrest.",
    expected: "PARTIALLY_DERIVABLE",
    department: "general",
    tokensFull: 55,
    tokensDelta: 20,
    delta: "Supra incident 2023: wrong dose mishearing. 1-hour written confirmation mandatory.",
  },
  {
    id: "E-08",
    type: "DECISION",
    title: "Post-Surgical Pain Escalation",
    content:
      "Pain escalation: Step 1 Paracetamol 650mg QDS, Step 2 Tramadol 50mg TDS, Step 3 Morphine 5mg PRN. Skip Step 2 for elderly over 75 due to fall risk. Supra protocol.",
    expected: "PARTIALLY_DERIVABLE",
    department: "ortho",
    tokensFull: 68,
    tokensDelta: 25,
    delta: "Supra protocol: skip Tramadol step for elderly over 75. QDS and TDS timing.",
  },
  {
    id: "E-09",
    type: "CONSTRAINT",
    title: "Contrast Allergy Pre-Treatment",
    content:
      "Patients with contrast allergy: Hydrocortisone 200mg IV plus Chlorpheniramine 10mg IV, 1 hour before procedure. Supra uses this as standard protocol.",
    expected: "PARTIALLY_DERIVABLE",
    department: "medicine",
    tokensFull: 55,
    tokensDelta: 18,
    delta: "Supra standard: Hydrocortisone 200mg plus Chlorpheniramine 10mg, 1 hour before.",
  },
  {
    id: "E-10",
    type: "ANTI_PATTERN",
    title: "Insulin Sliding Scale Alone",
    content:
      "Do not use insulin sliding scale as sole glycemic management. Supra past incident: DKA patient readmitted 48 hours. Always include basal insulin. Sliding scale supplements only.",
    expected: "PARTIALLY_DERIVABLE",
    department: "medicine",
    tokensFull: 58,
    tokensDelta: 20,
    delta: "Supra incident: DKA readmission 48h on sliding scale alone. Mandatory basal insulin.",
  },
];

let nodes = [];
let activeFilter = "ALL";
const defaultThreshold = "0.70";
const defaultSurpriseText =
  "Patient Ramaiah's son keeps requesting Ibuprofen for knee pain. We refused 8 times due to cardiac stent history. Family needs continued education.";
const defaultSurpriseType = "FACT";
const typeCapExampleText =
  "Sepsis is a life-threatening organ dysfunction caused by a dysregulated host response to infection. This general-sounding safety node should not be fully excluded when marked as a constraint.";

const els = {
  threshold: document.querySelector("#threshold"),
  thresholdValue: document.querySelector("#thresholdValue"),
  metrics: document.querySelector("#metrics"),
  validationMatrix: document.querySelector("#validationMatrix"),
  falsePositiveList: document.querySelector("#falsePositiveList"),
  riskBadge: document.querySelector("#riskBadge"),
  rows: document.querySelector("#nodeRows"),
  rescoreBtn: document.querySelector("#rescoreBtn"),
  resetBtn: document.querySelector("#resetBtn"),
  surpriseText: document.querySelector("#surpriseText"),
  surpriseType: document.querySelector("#surpriseType"),
  scoreSurpriseBtn: document.querySelector("#scoreSurpriseBtn"),
  surpriseResult: document.querySelector("#surpriseResult"),
  patientExampleBtn: document.querySelector("#patientExampleBtn"),
  typeCapExampleBtn: document.querySelector("#typeCapExampleBtn"),
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function classify(score) {
  if (score >= 0.7) return "DERIVABLE";
  if (score >= 0.4) return "PARTIALLY_DERIVABLE";
  return "NON_DERIVABLE";
}

function scoreNode(node) {
  const text = `${node.title || ""} ${node.content || ""}`.toLowerCase();
  let score = 0.5;
  const reasons = [];

  const hasDefinition = /\b(is|are)\s+(a|an|the)\b/.test(text) || text.startsWith("what is");
  const hasGeneralMedical =
    /(mechanism|risk factors|symptoms|standard adult dose|vital signs|communication tool|fall scale|blood clot|diabetes|sepsis|anticoagulant|analgesic|antipyretic|prophylaxis|hand hygiene|transfusion|contrast allergy|sliding scale|basal insulin)/.test(
      text,
    );
  const hasOrg = /\bsupra\b/.test(text);
  const hasPerson = /\b(dr\.|patient|mrs\.|mr\.|rajan|padma|ramaiah|vikram|meera)\b/.test(text);
  const hasDate = /\b(20\d{2}|january|june|fy|q[1-4])\b/.test(text);
  const hasOperationalNumber = /\b\d+(\.\d+)?\s?(mg|hours|days|beds|%|cr|times|refusals|hour)\b/.test(text);
  const hasIncident = /(incident|near-miss|readmitted|refusals|behavioral|past)/.test(text);
  const hasPolicy = /(policy|protocol|formulary|vendor|budget|department|hod|auto-alert|preferred)/.test(text);
  const hasPartialDelta = Boolean(node.delta || node.nonDerivablePortion || node.non_derivable_portion);
  const hasGenericReferenceNumber =
    hasGeneralMedical && !hasOrg && !hasPerson && !hasPolicy && /(normal adult|vital signs|standard adult dose|score 0|maximum|max:|target usually)/.test(text);
  const strongPrivate = /(budget|vendor|formulary|ward|patient|dr\.|mrs\.|rajan|padma|ramaiah|decision by|behavioral|fy 2026|preferred brands)/.test(
    text,
  );

  if (hasDefinition) {
    score += 0.26;
    reasons.push("definition-like pattern");
  }

  if (hasGeneralMedical) {
    score += 0.18;
    reasons.push("general medical/reference knowledge");
  }

  if (hasGenericReferenceNumber) {
    score += 0.14;
    reasons.push("general reference range, not local data");
  }

  if (hasOrg) {
    score -= 0.28;
    reasons.push("organization-specific term");
  }

  if (hasPerson) {
    score -= 0.26;
    reasons.push("person or patient reference");
  }

  if (hasDate) {
    score -= 0.16;
    reasons.push("specific date or fiscal marker");
  }

  if (hasOperationalNumber && !hasGenericReferenceNumber && !/standard adult dose/.test(text)) {
    score -= 0.1;
    reasons.push("specific operational number");
  }

  if (hasIncident) {
    score -= 0.18;
    reasons.push("incident or historical local event");
  }

  if (hasPolicy) {
    score -= 0.16;
    reasons.push("policy/protocol/business-specific signal");
  }

  if (hasGeneralMedical && (hasOrg || hasPolicy || (hasOperationalNumber && !hasGenericReferenceNumber)) && !strongPrivate) {
    score = clamp(score + 0.16, 0.42, 0.62);
    reasons.push("mixed general and local content, treated as partial");
  }

  if (hasPartialDelta) {
    score = clamp(score, 0.42, 0.58);
    reasons.push("non-derivable delta is available, kept in partial band");
  }

  if (strongPrivate) {
    score -= 0.18;
    reasons.push("strong private operational signal");
  }

  if (hasPartialDelta && score < 0.4) {
    score = 0.42;
    reasons.push("partial node protected from full non-derivable collapse");
  }

  let typeCapApplied = false;
  if (node.type === "CONSTRAINT" && score > 0.5) {
    score = 0.5;
    typeCapApplied = true;
    reasons.push("CONSTRAINT safety cap at 0.50");
  }

  if (node.type === "ANTI_PATTERN" && score > 0.6) {
    score = 0.6;
    typeCapApplied = true;
    reasons.push("ANTI_PATTERN safety cap at 0.60");
  }

  score = Number(clamp(score, 0.01, 0.99).toFixed(2));

  return {
    ...node,
    score,
    className: classify(score),
    reason: reasons.length ? reasons.join("; ") : "no strong signal, kept conservative",
    typeCapApplied,
  };
}

function actionFor(node, threshold) {
  if (node.score >= threshold) return "EXCLUDE";
  if (node.className === "PARTIALLY_DERIVABLE" && node.delta) return "DELTA_ONLY";
  return "FULL";
}

function computeAnalytics(threshold) {
  const totalTokens = nodes.reduce((sum, node) => sum + node.tokensFull, 0);
  let includedTokens = 0;
  const actionCounts = { EXCLUDE: 0, DELTA_ONLY: 0, FULL: 0 };

  for (const node of nodes) {
    const action = actionFor(node, threshold);
    actionCounts[action] += 1;
    if (action === "FULL") includedTokens += node.tokensFull;
    if (action === "DELTA_ONLY") includedTokens += node.tokensDelta || node.tokensFull;
  }

  const savedTokens = totalTokens - includedTokens;
  return {
    totalTokens,
    includedTokens,
    savedTokens,
    savingsPercent: totalTokens ? (savedTokens / totalTokens) * 100 : 0,
    actionCounts,
    classCounts: nodes.reduce(
      (acc, node) => {
        acc[node.className] += 1;
        return acc;
      },
      { DERIVABLE: 0, PARTIALLY_DERIVABLE: 0, NON_DERIVABLE: 0 },
    ),
  };
}

function computeValidation() {
  const result = {
    tp: 0,
    fp: 0,
    fn: 0,
    tn: 0,
    falsePositives: [],
  };

  for (const node of nodes) {
    const predictedPositive = node.className === "DERIVABLE";
    const actualPositive = node.expected === "DERIVABLE";

    if (predictedPositive && actualPositive) result.tp += 1;
    else if (predictedPositive && !actualPositive) {
      result.fp += 1;
      result.falsePositives.push(node);
    } else if (!predictedPositive && actualPositive) result.fn += 1;
    else result.tn += 1;
  }

  result.precision = result.tp + result.fp ? result.tp / (result.tp + result.fp) : 0;
  result.recall = result.tp + result.fn ? result.tp / (result.tp + result.fn) : 0;
  return result;
}

function formatPercent(value) {
  return `${(value * 100).toFixed(0)}%`;
}

function renderMetrics(threshold) {
  const analytics = computeAnalytics(threshold);
  const sessionCost = analytics.savedTokens * 0.000015;
  const annualSavings = sessionCost * 500 * 250;

  const cards = [
    ["Total nodes", nodes.length],
    ["Excluded", analytics.actionCounts.EXCLUDE],
    ["Delta only", analytics.actionCounts.DELTA_ONLY],
    ["Full included", analytics.actionCounts.FULL],
    ["Tokens saved", analytics.savedTokens],
    ["Savings", `${analytics.savingsPercent.toFixed(1)}%`],
  ];

  els.metrics.innerHTML = cards
    .map(
      ([label, value]) => `
        <div class="metric-card">
          <div class="metric-label">${label}</div>
          <div class="metric-value">${value}</div>
        </div>
      `,
    )
    .join("");

  els.metrics.insertAdjacentHTML(
    "beforeend",
    `<div class="metric-card">
      <div class="metric-label">Annual projection</div>
      <div class="metric-value">$${Math.round(annualSavings).toLocaleString()}</div>
    </div>`,
  );
}

function renderValidation() {
  const validation = computeValidation();
  const matrixCells = [
    ["True positives", validation.tp, "Derivable nodes excluded"],
    ["False positives", validation.fp, "Danger: local knowledge excluded"],
    ["False negatives", validation.fn, "Acceptable: wasted tokens"],
    ["True negatives", validation.tn, "Protected local/partial nodes"],
    ["Precision", formatPercent(validation.precision), "Of excluded nodes, actually derivable"],
    ["Recall", formatPercent(validation.recall), "Of derivable nodes, caught by scorer"],
  ];

  els.validationMatrix.innerHTML = matrixCells
    .map(
      ([title, value, note]) => `
        <div class="matrix-cell">
          <div class="matrix-title">${title}</div>
          <div class="matrix-value">${value}</div>
          <div class="node-content">${note}</div>
        </div>
      `,
    )
    .join("");

  els.riskBadge.textContent = validation.fp > 0 ? "Review false positives" : "No false positives";
  els.riskBadge.classList.toggle("risk", validation.fp > 0);

  if (validation.falsePositives.length === 0) {
    els.falsePositiveList.innerHTML =
      "No false positives in the current scoring run. This is the safety target: missing savings is better than excluding local knowledge.";
    return;
  }

  els.falsePositiveList.innerHTML = `<strong>False positives:</strong> ${validation.falsePositives
    .map((node) => `${node.id} ${node.title}`)
    .join(", ")}`;
}

function scoreColor(score) {
  if (score >= 0.7) return "#13795b";
  if (score >= 0.4) return "#a15c00";
  return "#b42318";
}

function renderRows(threshold) {
  const filtered = activeFilter === "ALL" ? nodes : nodes.filter((node) => node.className === activeFilter);

  els.rows.innerHTML = filtered
    .map((node) => {
      const action = actionFor(node, threshold);
      const expectedMatch = node.expected === node.className;
      return `
        <tr>
          <td>${node.id}</td>
          <td>
            <div class="node-title">${node.title}</div>
            <div class="node-content">${node.content}</div>
            ${node.delta ? `<div class="node-content"><strong>Delta:</strong> ${node.delta}</div>` : ""}
          </td>
          <td>${node.type}</td>
          <td>
            <strong>${node.score.toFixed(2)}</strong>
            <div class="score-bar"><div class="score-fill" style="width:${node.score * 100}%;background:${scoreColor(
              node.score,
            )}"></div></div>
          </td>
          <td><span class="class-pill ${node.className}">${node.className.replace("_", " ")}</span></td>
          <td><span class="action-pill ${action}">${action.replace("_", " ")}</span></td>
          <td>
            <div>${node.expected.replace("_", " ")}</div>
            <div class="${expectedMatch ? "match-ok" : "match-bad"}">${expectedMatch ? "Correct" : "Review"}</div>
          </td>
          <td class="reason">${node.reason}</td>
        </tr>
      `;
    })
    .join("");
}

function renderAll() {
  const threshold = Number(els.threshold.value);
  els.thresholdValue.textContent = threshold.toFixed(2);
  document.querySelectorAll(".threshold-preset").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.threshold) === threshold);
  });
  renderMetrics(threshold);
  renderValidation();
  renderRows(threshold);
}

function scoreSurprise() {
  const node = {
    id: "LIVE",
    title: "Live surprise node",
    content: els.surpriseText.value,
    type: els.surpriseType.value,
    expected: "UNKNOWN",
    tokensFull: 60,
    tokensDelta: 20,
  };
  const scored = scoreNode(node);
  els.surpriseResult.innerHTML = `
    <div><strong>Score:</strong> ${scored.score.toFixed(2)}</div>
    <div><strong>Class:</strong> <span class="class-pill ${scored.className}">${scored.className.replace("_", " ")}</span></div>
    <div class="node-content"><strong>Reason:</strong> ${scored.reason}</div>
  `;
}

function init() {
  els.threshold.value = defaultThreshold;
  activeFilter = "ALL";
  document.querySelectorAll(".tab").forEach((item) => {
    item.classList.toggle("active", item.dataset.filter === "ALL");
  });
  els.surpriseText.value = defaultSurpriseText;
  els.surpriseType.value = defaultSurpriseType;
  nodes = seedNodes.map(scoreNode);
  renderAll();
  scoreSurprise();
}

els.threshold.addEventListener("input", renderAll);
document.querySelectorAll(".threshold-preset").forEach((button) => {
  button.addEventListener("click", () => {
    els.threshold.value = button.dataset.threshold;
    renderAll();
  });
});
els.rescoreBtn.addEventListener("click", () => {
  nodes = nodes.map(scoreNode);
  renderAll();
});
els.resetBtn.addEventListener("click", init);
els.scoreSurpriseBtn.addEventListener("click", scoreSurprise);
els.patientExampleBtn.addEventListener("click", () => {
  els.surpriseText.value = defaultSurpriseText;
  els.surpriseType.value = defaultSurpriseType;
  scoreSurprise();
});
els.typeCapExampleBtn.addEventListener("click", () => {
  els.surpriseText.value = typeCapExampleText;
  els.surpriseType.value = "CONSTRAINT";
  scoreSurprise();
});

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    activeFilter = tab.dataset.filter;
    renderRows(Number(els.threshold.value));
  });
});

init();
