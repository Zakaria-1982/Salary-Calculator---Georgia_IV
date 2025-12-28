const incomeTaxRate = 0.20;
const pensionRate = 0.02;

const salaryInput = document.getElementById('salaryInput');
const modeRadios = document.querySelectorAll('input[name="mode"]');
const pensionEnabled = document.getElementById('pensionEnabled');
const languageSelect = document.getElementById('language');
const currencySelect = document.getElementById('currencySelect');
const autoRateEnabled = document.getElementById('autoRateEnabled');
const exchangeRateEl = document.getElementById('exchangeRate');
const rateHint = document.getElementById('rateHint');
const rateCard = document.getElementById('rateCard');
const autoRateWrap = document.getElementById('autoRateWrap');

const unlockBtns = document.querySelectorAll('.unlock-btn');

const employeePensionEl = document.getElementById('employeePension');
const incomeTaxEl = document.getElementById('incomeTax');
const netSalaryEl = document.getElementById('netSalary');
const grossSalaryEl = document.getElementById('grossSalary');
const employerPensionEl = document.getElementById('employerPension');
const totalCostEl = document.getElementById('totalCost');

const budgetTotalEl = document.getElementById('budgetTotal');
const pensionFundTotalEl = document.getElementById('pensionFundTotal');

const treasuryCodeEl = document.getElementById('treasuryCode');
const copyTreasuryBtn = document.getElementById('copyTreasuryBtn');

const labels = {
  titleKa: document.getElementById('titleKa'),
  titleEn: document.getElementById('titleEn'),
  subtitle: document.getElementById('subtitle'),
  langLabel: document.getElementById('langLabel'),
  pensionLabel: document.getElementById('pensionLabel'),
  grossLabel: document.getElementById('grossLabel'),
  netLabel: document.getElementById('netLabel'),
  amountLabel: document.getElementById('amountLabel'),
  rateLabel: document.getElementById('rateLabel'),
  autoRateLabel: document.getElementById('autoRateLabel'),
  rateHint: document.getElementById('rateHint'),

  resultTitle: document.getElementById('resultTitle'),
  employeePensionLabel: document.getElementById('employeePensionLabel'),
  incomeTaxLabel: document.getElementById('incomeTaxLabel'),
  netSalaryLabel: document.getElementById('netSalaryLabel'),
  grossSalaryLabel: document.getElementById('grossSalaryLabel'),
  employerPensionLabel: document.getElementById('employerPensionLabel'),
  totalCostLabel: document.getElementById('totalCostLabel'),

  budgetTotalLabel: document.getElementById('budgetTotalLabel'),
  pensionFundTotalLabel: document.getElementById('pensionFundTotalLabel'),
  treasuryLabel: document.getElementById('treasuryLabel'),

  pensionBankLink: document.getElementById('pensionBankLink'),
  premiumTitle: document.getElementById('premiumTitle'),
  ctaBtn: document.getElementById('ctaBtn'),
  disclaimer: document.getElementById('disclaimer'),
  footerText: document.getElementById('footerText'),

  feedbackTitle: document.getElementById('feedbackTitle'),
  feedbackText: document.getElementById('feedbackText'),
  feedbackBtn: document.getElementById('feedbackBtn')
};

const translations = {
  ka: {
    subtitle: "გამოთვალე ხელფასი და გადასახადები საქართველოში",
    langLabel: "ენა / Language:",
    pensionLabel: "საპენსიო სქემაში მონაწილეობა:",
    grossLabel: "დარიცხული ხელფასიდან",
    netLabel: "ხელზე ასაღები ხელფასიდან",
    amountLabel: "თანხა:",
    rateLabel: "ვალუტის კურსი:",
    autoRateLabel: "ავტომატური კურსი (NBG)",

    resultTitle: "შედეგი",
    employeePensionLabel: "დასაქმებულის საპენსიო შენატანი - 2%",
    incomeTaxLabel: "საშემოსავლო გადასახადი - 20%",
    netSalaryLabel: "ხელზე ასაღები ხელფასი",
    grossSalaryLabel: "დარიცხული ხელფასი",
    employerPensionLabel: "დამსაქმებელის საპენსიო შენატანი - 2%",
    totalCostLabel: "ჯამური ხარჯი",

    budgetTotalLabel: "1) ბიუჯეტში გადასარიცხი ჯამური თანხა",
    pensionFundTotalLabel: "2) საპენსიო ფონდში გადასარიცხი ჯამური თანხა",
    treasuryLabel: "სახაზინო კოდი:",

    premiumTitle: "უფასო vs Premium ფუნქციები",
    ctaBtn: "📲 გადმოწერეთ აპი",
    disclaimer: "გამოთვლები საინფორმაციო ხასიათისაა. გადაამოწმეთ ოფიციალური წყაროებით.",
    footerText: "© 2025 ხელფასის კალკულატორი • უფასო ვერსია",

    pensionBankLink: "საპენსიო ფონდის საბანკო ანგარიშები",

    feedbackTitle: "Feedback",
    feedbackText: "დაგვიტოვეთ შენიშვნა/რჩევა — დაგვეხმარება პროდუქტის გაუმჯობესებაში.",
    feedbackBtn: "✍️ Feedback"
  },
  en: {
    subtitle: "Calculate salary and taxes in Georgia",
    langLabel: "Language:",
    pensionLabel: "Pension scheme participation:",
    grossLabel: "From Gross salary",
    netLabel: "From Net salary",
    amountLabel: "Amount:",
    rateLabel: "Exchange rate:",
    autoRateLabel: "Auto rate (NBG)",

    resultTitle: "Results",
    employeePensionLabel: "Employee pension contribution - 2%",
    incomeTaxLabel: "Income tax - 20%",
    netSalaryLabel: "Net Salary",
    grossSalaryLabel: "Gross Salary",
    employerPensionLabel: "Employer pension contribution - 2%",
    totalCostLabel: "Total employment cost",

    budgetTotalLabel: "1) Total amount to transfer to the Budget",
    pensionFundTotalLabel: "2) Total amount transfer to the Pension Fund",
    treasuryLabel: "Treasury code:",

    premiumTitle: "Free vs Premium features",
    ctaBtn: "📲 Download the app",
    disclaimer: "Calculations are for informational purposes. Please verify with official sources.",
    footerText: "© 2025 Salary Calculator • Free version",

    pensionBankLink: "Pension Fund Bank Accounts",

    feedbackTitle: "Feedback",
    feedbackText: "Leave a note or suggestion — it helps us improve the product.",
    feedbackBtn: "✍️ Feedback"
  }
};

let lastRate = null; // { rate, date }
let currentLang = "ka";

function unitText() {
  return currentLang === "ka" ? "ლარი" : "GEL";
}

// 1553.27 ფორმატით (არანაირი ათასების გამყოფი)
function formatMoney(value) {
  const num = Number.isFinite(value) ? value : 0;
  return `${num.toFixed(2)} ${unitText()}`;
}

function validatePositive(value) {
  return !(isNaN(value) || value <= 0);
}

function roundToTwo(value) {
  return Math.round(value * 100) / 100;
}

function setZeros() {
  employeePensionEl.textContent = formatMoney(0);
  incomeTaxEl.textContent = formatMoney(0);
  netSalaryEl.textContent = formatMoney(0);
  grossSalaryEl.textContent = formatMoney(0);
  employerPensionEl.textContent = formatMoney(0);
  totalCostEl.textContent = formatMoney(0);
  budgetTotalEl.textContent = formatMoney(0);
  pensionFundTotalEl.textContent = formatMoney(0);
}

function populateCurrencyOptions(lang) {
  currencySelect.innerHTML = "";

  if (lang === "ka") {
    currencySelect.append(new Option("ლარი", "GEL"));
    currencySelect.append(new Option("დოლარი", "USD"));
    currencySelect.append(new Option("სხვა ვალუტა", "OTHER"));
  } else {
    currencySelect.append(new Option("GEL", "GEL"));
    currencySelect.append(new Option("USD", "USD"));
    currencySelect.append(new Option("Other Currency", "OTHER"));
  }
}

function switchLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];

  // Texts
  for (const key in t) {
    if (labels[key]) labels[key].textContent = t[key];
  }

  // Pension options labels
  const pensionOptions = pensionEnabled.options;
  for (let i = 0; i < pensionOptions.length; i++) {
    pensionOptions[i].textContent = pensionOptions[i].dataset[lang];
  }

  salaryInput.placeholder = lang === "ka" ? "შეიყვანე თანხა" : "Enter amount";

  // Currency dropdown KA/EN
  const prev = currencySelect.value || "GEL";
  populateCurrencyOptions(lang);
  currencySelect.value = prev;

  // Update results units immediately
  refreshResultsTextUnitsOnly();
}

function refreshResultsTextUnitsOnly() {
  // უბრალოდ არსებული ციფრები თავიდან ჩაიწეროს სწორი unit-ით
  // (კალკულაცია ისევ calculate()-ში ხდება)
  calculate();
}

// --- NBG (USD) rate fetch ---
async function fetchNbgUsdRate() {
  // NBG: returns JSON, we’ll use latest day (current)
  // Endpoint works publicly:
  // https://nbg.gov.ge/gw/api/ct/monetarypolicy/currencies/en/json/?currencies=USD
  const url = "https://nbg.gov.ge/gw/api/ct/monetarypolicy/currencies/en/json/?currencies=USD";

  const res = await fetch(url);
  const data = await res.json();

  // Typical structure: [{ currencies: [{ rate, code, ... }], date: "YYYY-MM-DDT..." }]
  const day = data?.[0];
  const rateObj = day?.currencies?.[0];

  const rate = Number(rateObj?.rate);
  const date = day?.date ? String(day.date).slice(0, 10) : "";

  if (!Number.isFinite(rate)) throw new Error("Invalid NBG rate");
  lastRate = { rate, date };
  return lastRate;
}

function updateRateUI() {
  const cur = currencySelect.value;

  // GEL -> hide rate card
  if (cur === "GEL") {
    rateCard.style.display = "none";
    return;
  }

  rateCard.style.display = "block";

  const isOther = cur === "OTHER";
  const isUsd = cur === "USD";

  // Auto toggle only meaningful for USD
  autoRateWrap.style.display = isUsd ? "flex" : "none";

  if (isOther) {
    autoRateEnabled.checked = false;
    exchangeRateEl.readOnly = false;
    exchangeRateEl.value = "";
    exchangeRateEl.placeholder = currentLang === "ka" ? "ჩაწერე კურსი (1 ერთეული = X GEL)" : "Enter rate (1 unit = X GEL)";
    rateHint.textContent = "";
    return;
  }

  // USD
  if (autoRateEnabled.checked) {
    exchangeRateEl.readOnly = true;
    exchangeRateEl.placeholder = "1 USD = X GEL";
    if (lastRate?.rate) {
      exchangeRateEl.value = String(lastRate.rate); // not rounded
      rateHint.textContent = lastRate.date
        ? (currentLang === "ka"
            ? `NBG კურსი. მოქმედების თარიღი: ${lastRate.date}`
            : `NBG rate. Valid from: ${lastRate.date}`)
        : "";
    } else {
      exchangeRateEl.value = "";
      rateHint.textContent = currentLang === "ka" ? "იტვირთება NBG კურსი..." : "Loading NBG rate...";
    }
  } else {
    exchangeRateEl.readOnly = false;
    exchangeRateEl.value = exchangeRateEl.value || "";
    rateHint.textContent = currentLang === "ka"
      ? "ხელით მითითებული კურსი"
      : "Manual rate";
  }
}

async function ensureRateLoadedIfNeeded() {
  const cur = currencySelect.value;
  if (cur !== "USD") return;

  if (autoRateEnabled.checked) {
    try {
      await fetchNbgUsdRate();
    } catch (e) {
      // fallback: leave empty but allow manual
      autoRateEnabled.checked = false;
    }
  }
  updateRateUI();
}

// --- Core calc (always in GEL) ---
function getAmountInGel() {
  const amount = parseFloat(salaryInput.value);

  if (!validatePositive(amount)) return 0;

  const cur = currencySelect.value;

  if (cur === "GEL") return amount;

  // USD or OTHER needs rate
  const rateNum = parseFloat(String(exchangeRateEl.value).replace(",", "."));
  if (!Number.isFinite(rateNum) || rateNum <= 0) return 0;

  return amount * rateNum;
}

function calculate() {
  const raw = salaryInput.value;
  const amountNum = parseFloat(raw);

  // if empty, 0 or invalid => reset to zeros
  if (!raw || !Number.isFinite(amountNum) || amountNum <= 0) {
    setZeros();
    return;
  }

  const amountGel = getAmountInGel();
  if (!(amountGel > 0)) {
    setZeros();
    return;
  }

  const mode = [...modeRadios].find(r => r.checked)?.value || "gross";
  const pensionActive = pensionEnabled.value === "yes";

  let gross, net, empPension, incomeTax, employerPension, totalCost;

  if (mode === "gross") {
    gross = amountGel;
    empPension = pensionActive ? gross * pensionRate : 0;
    incomeTax = roundToTwo(gross * (1 - (pensionActive ? pensionRate : 0)) * incomeTaxRate);
    net = roundToTwo(gross - empPension - incomeTax);
  } else {
    net = amountGel;
    if (pensionActive) {
      // gross = net / 0.8 / 0.98
      gross = roundToTwo(net / 0.8 / 0.98);
      empPension = roundToTwo(gross * pensionRate);
    } else {
      // gross = net / 0.8
      gross = roundToTwo(net / 0.8);
      empPension = 0;
    }
    incomeTax = roundToTwo(gross * (1 - (pensionActive ? pensionRate : 0)) * incomeTaxRate);
  }

  employerPension = pensionActive ? empPension : 0;
  totalCost = roundToTwo(gross + employerPension);

  employeePensionEl.textContent = formatMoney(empPension);
  incomeTaxEl.textContent = formatMoney(incomeTax);
  netSalaryEl.textContent = formatMoney(net);
  grossSalaryEl.textContent = formatMoney(gross);
  employerPensionEl.textContent = formatMoney(employerPension);
  totalCostEl.textContent = formatMoney(totalCost);

  // Summary
  budgetTotalEl.textContent = formatMoney(incomeTax);
  pensionFundTotalEl.textContent = formatMoney(roundToTwo(empPension + employerPension));
}

// Copy treasury code
copyTreasuryBtn.addEventListener("click", async () => {
  const text = treasuryCodeEl.textContent.trim();
  try {
    await navigator.clipboard.writeText(text);
    copyTreasuryBtn.textContent = "✅";
    setTimeout(() => (copyTreasuryBtn.textContent = "📋"), 900);
  } catch {
    alert(currentLang === "ka" ? "კოპირება ვერ მოხერხდა" : "Copy failed");
  }
});

// Premium lock buttons
unlockBtns.forEach(btn =>
  btn.addEventListener('click', () => alert(currentLang === "ka" ? "ეს ფუნქცია ხელმისაწვდომია მხოლოდ აპში." : "This feature is available only in the app."))
);

// Events
languageSelect.addEventListener("change", () => {
  switchLanguage(languageSelect.value);
  updateRateUI();
});

currencySelect.addEventListener("change", async () => {
  // If USD and auto is on, fetch rate
  await ensureRateLoadedIfNeeded();
  updateRateUI();
  calculate();
});

autoRateEnabled.addEventListener("change", async () => {
  await ensureRateLoadedIfNeeded();
  updateRateUI();
  calculate();
});

exchangeRateEl.addEventListener("input", () => {
  calculate();
});

modeRadios.forEach(r => r.addEventListener('change', calculate));
pensionEnabled.addEventListener('change', calculate);
salaryInput.addEventListener('input', calculate);

// Init
(function init() {
  // default language KA
  populateCurrencyOptions("ka");
  currencySelect.value = "GEL";

  switchLanguage("ka");
  updateRateUI();
  setZeros();

  // ensure rate if default is USD (not now)
})();
