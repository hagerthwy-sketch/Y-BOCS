// بنك أسئلة مقياس ييل-براون للوسواس القهري (10 بنود مصنفة حسب البُعد الإكلينيكي)
const YBOCS_QUESTIONS = [
  {
    id: 1,
    dimensionAr: "الوقت المستغرق",
    dimensionEn: "Time Occupied",
    section: "القسم الأول: الأفكار الوسواسية",
    titleAr: "مقدار الوقت الذي تستغرقه الأفكار الوسواسية",
    titleEn: "Time occupied by obsessive thoughts",
    options: [
      { score: 0, text: "لا شيء." },
      { score: 1, text: "أقل من ساعة في اليوم، أو تتكرر أحيانًا (بمعدل 8 مرات فأقل يوميًا)." },
      { score: 2, text: "من ساعة إلى 3 ساعات في اليوم، أو تتكرر (أكثر من 8 مرات في اليوم لكن معظم ساعات اليوم خالية من الأفكار الوسواسية)." },
      { score: 3, text: "من 3 إلى 8 ساعات في اليوم، أو تحدث كثيرًا جدًا (تحدث أكثر من 8 مرات في اليوم وفي معظم ساعات اليوم)." },
      { score: 4, text: "أكثر من 8 ساعات في اليوم، (أو تحدث بشكل دائم) أكثر من تحملها ونادرًا ما تمر ساعة بدون وساوس كثيرة." }
    ]
  },
  {
    id: 2,
    dimensionAr: "التعارض الوظيفي والاجتماعي",
    dimensionEn: "Functional Interference",
    section: "القسم الأول: الأفكار الوسواسية",
    titleAr: "مقدار التعارض الذي تحدثه الأفكار الوسواسية مع نشاطاتك الاجتماعية والعملية",
    titleEn: "Interference from obsessive thoughts",
    options: [
      { score: 0, text: "لا يوجد." },
      { score: 1, text: "تعارض خفيف مع النشاطات الاجتماعية أو العملية ولكن النشاط العام لا يتأثر." },
      { score: 2, text: "تعارض واضح في النشاطات الاجتماعية أو العملية ولكن يمكن السيطرة عليه." },
      { score: 3, text: "تسبب خللًا كبيرًا في أداء النشاطات الاجتماعية أو العملية." },
      { score: 4, text: "تسبب خللًا بليغًا." }
    ]
  },
  {
    id: 3,
    dimensionAr: "الضيق والتوتر النفسي",
    dimensionEn: "Emotional Distress",
    section: "القسم الأول: الأفكار الوسواسية",
    titleAr: "مقدار التوتر والقلق المصاحب للأفكار الوسواسية",
    titleEn: "Distress associated with obsessive thoughts",
    options: [
      { score: 0, text: "لا يوجد." },
      { score: 1, text: "خفيف (أحيانًا)، ليس مزعجًا." },
      { score: 2, text: "متوسط (غالبًا)، مزعج ولكن يمكن السيطرة عليه." },
      { score: 3, text: "شديد (أغلب الوقت) ومزعج جدًا." },
      { score: 4, text: "توتر بليغ (دائم) لحد الإعاقة تقريبًا." }
    ]
  },
  {
    id: 4,
    dimensionAr: "الجهد المبذول للمقاومة",
    dimensionEn: "Resistance Effort",
    section: "القسم الأول: الأفكار الوسواسية",
    titleAr: "مقدار الجهد المبذول في مقاومة الأفكار الوسواسية (بغض النظر عن نجاحك في المقاومة)",
    titleEn: "Resistance against obsessions",
    options: [
      { score: 0, text: "أبذل جهدًا لمقاومتها دائمًا (أو أن الأفكار قليلة جدًا بحيث لا حاجة للمقاومة)." },
      { score: 1, text: "أحاول أن أقاوم معظم الوقت." },
      { score: 2, text: "أبذل بعض الجهد حتى أقاوم." },
      { score: 3, text: "أستسلم لكل الأفكار الوسواسية بدون محاولة للسيطرة عليها، وإن حاولت السيطرة فيكون بعد تردد." },
      { score: 4, text: "أستسلم كليةً وبإرادتي للأفكار الوسواسية كلها." }
    ]
  },
  {
    id: 5,
    dimensionAr: "درجة السيطرة والتحكم",
    dimensionEn: "Degree of Control",
    section: "القسم الأول: الأفكار الوسواسية",
    titleAr: "مقدار سيطرتك على الأفكار الوسواسية",
    titleEn: "Degree of control over obsessive thoughts",
    options: [
      { score: 0, text: "سيطرة تامة." },
      { score: 1, text: "سيطرة كبيرة، عادةً يمكنني أن أوقف أو أصرف انتباهي عن الوسواس عند بذل بعض الجهد والتركيز." },
      { score: 2, text: "سيطرة متوسطة، بعض الأحيان أستطيع إيقاف أو صرف انتباهي عن الوسواس." },
      { score: 3, text: "سيطرة قليلة، نادرًا ما أنجح في إيقاف الوساوس، أستطيع فقط صرف الانتباه وبصعوبة." },
      { score: 4, text: "لا سيطرة، نادرًا ما أستطيع صرف الانتباه عن الوساوس ولو للحظات قليلة." }
    ]
  },
  {
    id: 6,
    dimensionAr: "الوقت المستغرق",
    dimensionEn: "Time Occupied",
    section: "القسم الثاني: الأفعال القهرية",
    titleAr: "مقدار الوقت الذي تمضيه في القيام بالأفعال القهرية",
    titleEn: "Time spent performing compulsions",
    options: [
      { score: 0, text: "لا شيء." },
      { score: 1, text: "أقل من ساعة في اليوم، أو تقوم بالأفعال (أحيانًا) لا تزيد عن 8 مرات في اليوم." },
      { score: 2, text: "من ساعة إلى ثلاث ساعات في اليوم، أو تقوم بالأفعال كثيرًا جدًا (أكثر من 8 مرات في اليوم وخلال معظم ساعات اليوم)." },
      { score: 3, text: "أكثر من ثلاث ساعات في اليوم، أو تقوم بالأفعال كثيرًا جدًا (أكثر من 8 مرات في اليوم وخلال معظم ساعات اليوم)." },
      { score: 4, text: "أكثر من 8 ساعات في اليوم، أو تقوم بالأفعال بشكل دائم أكثر من أن تحصيها ونادرًا ما تمر ساعة لا تقوم فيها بالأفعال." }
    ]
  },
  {
    id: 7,
    dimensionAr: "التعارض الوظيفي والاجتماعي",
    dimensionEn: "Functional Interference",
    section: "القسم الثاني: الأفعال القهرية",
    titleAr: "مقدار التعارض الذي تحدثه الأفعال القهرية في نشاطاتك الاجتماعية والعملية",
    titleEn: "Interference from compulsions",
    options: [
      { score: 0, text: "لا يوجد." },
      { score: 1, text: "تعارض خفيف مع النشاطات الاجتماعية أو العملية، ولكن النشاط العام لا يتأثر." },
      { score: 2, text: "تعارض واضح في النشاطات الاجتماعية أو العملية ولكن يمكن السيطرة عليه." },
      { score: 3, text: "تسبب خللًا كبيرًا في أداء النشاطات الاجتماعية أو العملية." },
      { score: 4, text: "تسبب عجزًا كبيرًا." }
    ]
  },
  {
    id: 8,
    dimensionAr: "الضيق والتوتر النفسي",
    dimensionEn: "Emotional Distress",
    section: "القسم الثاني: الأفعال القهرية",
    titleAr: "مقدار التوتر والقلق الناتج في حال الامتناع عن القيام بالأفعال القهرية",
    titleEn: "Distress when compulsions are prevented",
    options: [
      { score: 0, text: "لا يوجد." },
      { score: 1, text: "قلق بسيط عند الامتناع عن القيام بالأفعال." },
      { score: 2, text: "يظهر القلق لكن يمكن تحمله." },
      { score: 3, text: "قلق واضح ومزعج للغاية." },
      { score: 4, text: "قلق شديد يسبب عجزًا بليغًا." }
    ]
  },
  {
    id: 9,
    dimensionAr: "الجهد المبذول للمقاومة",
    dimensionEn: "Resistance Effort",
    section: "القسم الثاني: الأفعال القهرية",
    titleAr: "مقدار الجهد المبذول في مقاومة الأفعال القهرية (بغض النظر عن مدى نجاحك في المقاومة)",
    titleEn: "Resistance against compulsions",
    options: [
      { score: 0, text: "أبذل جهدًا حتى أقاوم دائمًا (أو أن الأفعال القهرية قليلة بحيث لا حاجة للمقاومة)." },
      { score: 1, text: "أحاول أن أقاوم معظم الوقت." },
      { score: 2, text: "أعمل بعض المحاولات للمقاومة." },
      { score: 3, text: "أستسلم لكل الأفعال القهرية بدون محاولة للسيطرة عليها، وإن حاولت السيطرة فيكون بعد تردد." },
      { score: 4, text: "أستسلم كليةً وبإرادتي لكل الأفعال القهرية." }
    ]
  },
  {
    id: 10,
    dimensionAr: "درجة السيطرة والتحكم",
    dimensionEn: "Degree of Control",
    section: "القسم الثاني: الأفعال القهرية",
    titleAr: "مقدار سيطرتك على الأفعال القهرية",
    titleEn: "Degree of control over compulsive behavior",
    options: [
      { score: 0, text: "سيطرة تامة." },
      { score: 1, text: "عادةً ما أوقف الأفعال القهرية بصعوبة." },
      { score: 2, text: "أحيانًا أستطيع إيقاف الأفعال القهرية بصعوبة." },
      { score: 3, text: "أستطيع بصعوبة أن أؤخر -فقط- الأفعال القهرية لكن يجب عليّ القيام بها حتى النهاية." },
      { score: 4, text: "نادرًا ما أستطيع أن أؤخر القيام بالأفعال القهرية ولو للحظات." }
    ]
  }
];

const STORAGE_KEY = "ybocs_menoufia_session_v3";

let state = {
  patient: {
    name: "",
    fileNumber: "",
    age: "",
    gender: "غير محدد / Not specified",
    date: new Date().toISOString().split("T")[0],
    examiner: "",
    referredBy: "عيادة / قسم علم النفس"
  },
  currentQuestionIndex: 0,
  maxUnlockedStep: 0,
  answers: Array(YBOCS_QUESTIONS.length).fill(null),
  responseTimes: Array(YBOCS_QUESTIONS.length).fill(0),
  fontScale: 1,
  darkMode: false
};

let questionStartTime = Date.now();

const screens = {
  0: document.getElementById("screen-cover"),
  1: document.getElementById("screen-patient"),
  2: document.getElementById("screen-quiz"),
  3: document.getElementById("screen-report")
};

function updateThemeIcon() {
  const icon = document.querySelector("#theme-toggle i");
  if (!icon) return;
  icon.className = state.darkMode ? "fa-solid fa-sun" : "fa-solid fa-moon";
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return false;
  try {
    const parsed = JSON.parse(raw);
    state = {
      ...state,
      ...parsed,
      patient: {
        ...state.patient,
        ...(parsed.patient || {})
      },
      answers: Array.isArray(parsed.answers) && parsed.answers.length === YBOCS_QUESTIONS.length
        ? parsed.answers
        : Array(YBOCS_QUESTIONS.length).fill(null),
      responseTimes: Array.isArray(parsed.responseTimes) && parsed.responseTimes.length === YBOCS_QUESTIONS.length
        ? parsed.responseTimes
        : Array(YBOCS_QUESTIONS.length).fill(0)
    };
    return true;
  } catch {
    return false;
  }
}

function recordElapsedTime() {
  const elapsedSec = Math.max(0, Math.round((Date.now() - questionStartTime) / 1000));
  state.responseTimes[state.currentQuestionIndex] =
    (state.responseTimes[state.currentQuestionIndex] || 0) + elapsedSec;
}

function goToStep(stepIndex) {
  if (stepIndex > state.maxUnlockedStep) {
    state.maxUnlockedStep = stepIndex;
  }

  Object.values(screens).forEach(s => s.classList.remove("active-screen"));
  screens[stepIndex].classList.add("active-screen");

  document.querySelectorAll(".step").forEach((el, idx) => {
    el.classList.remove("active", "completed", "unlocked");
    if (idx < stepIndex) el.classList.add("completed", "unlocked");
    else if (idx === stepIndex) el.classList.add("active", "unlocked");
    else if (idx <= state.maxUnlockedStep) el.classList.add("unlocked");
  });

  if (stepIndex === 2) renderQuestion();
  if (stepIndex === 3) renderReport();
  saveState();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// تفعيل النقر الآمن على شريط الخطوات الأربعة
document.querySelectorAll(".step").forEach((stepEl) => {
  stepEl.addEventListener("click", () => {
    const targetStep = Number(stepEl.getAttribute("data-step"));
    if (targetStep <= state.maxUnlockedStep) {
      goToStep(targetStep);
    }
  });
});

// أدوات الإتاحة
document.getElementById("font-increase").addEventListener("click", () => {
  state.fontScale = Math.min(1.25, +(state.fontScale + 0.05).toFixed(2));
  document.documentElement.style.setProperty("--font-scale", state.fontScale);
  saveState();
});

document.getElementById("font-decrease").addEventListener("click", () => {
  state.fontScale = Math.max(0.85, +(state.fontScale - 0.05).toFixed(2));
  document.documentElement.style.setProperty("--font-scale", state.fontScale);
  saveState();
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  state.darkMode = !state.darkMode;
  document.body.classList.toggle("dark-mode", state.darkMode);
  updateThemeIcon();
  saveState();
});

// التنقل من الغلاف إلى بيانات الحالة
document.getElementById("btn-start-session").addEventListener("click", () => {
  document.getElementById("session-date").value =
    state.patient.date || new Date().toISOString().split("T")[0];
  goToStep(1);
});

document.getElementById("btn-resume-session").addEventListener("click", () => {
  document.getElementById("patient-name").value = state.patient.name;
  document.getElementById("file-number").value = state.patient.fileNumber;
  document.getElementById("patient-age").value = state.patient.age;
  document.getElementById("patient-gender").value = state.patient.gender;
  document.getElementById("session-date").value = state.patient.date;
  document.getElementById("examiner-name").value = state.patient.examiner || "";
  document.getElementById("referred-by").value = state.patient.referredBy || "عيادة / قسم علم النفس";
  const allAnswered = state.answers.every(a => a !== null);
  goToStep(allAnswered ? 3 : 2);
});

document.getElementById("btn-back-to-cover").addEventListener("click", () => goToStep(0));

// حفظ بيانات الحالة
document.getElementById("patient-form").addEventListener("submit", (e) => {
  e.preventDefault();
  state.patient = {
    name: document.getElementById("patient-name").value.trim(),
    fileNumber: document.getElementById("file-number").value.trim(),
    age: document.getElementById("patient-age").value.trim(),
    gender: document.getElementById("patient-gender").value,
    date: document.getElementById("session-date").value,
    examiner: document.getElementById("examiner-name").value.trim(),
    referredBy: document.getElementById("referred-by").value.trim() || "عيادة / قسم علم النفس"
  };
  saveState();
  goToStep(2);
});

// عرض السؤال الحالي وتسجيل زمن الاستجابة بصمت
function renderQuestion() {
  questionStartTime = Date.now();
  const q = YBOCS_QUESTIONS[state.currentQuestionIndex];
  const total = YBOCS_QUESTIONS.length;
  const selectedScore = state.answers[state.currentQuestionIndex];

  document.getElementById("section-tag").textContent = q.section;
  document.getElementById("question-counter").textContent = `السؤال ${q.id} من ${total}`;
  document.getElementById("progress-fill").style.width = `${(q.id / total) * 100}%`;
  document.getElementById("q-number-badge").textContent = String(q.id).padStart(2, "0");
  document.getElementById("question-title").textContent = q.titleAr;

  const container = document.getElementById("options-container");
  container.innerHTML = "";

  q.options.forEach(opt => {
    const item = document.createElement("div");
    item.className = `option-item ${selectedScore === opt.score ? "selected" : ""}`;
    item.setAttribute("role", "radio");
    item.setAttribute("aria-checked", selectedScore === opt.score);

    item.innerHTML = `
      <span class="option-score">${opt.score}</span>
      <span class="option-text">${opt.text}</span>
    `;

    item.addEventListener("click", () => {
      recordElapsedTime();
      state.answers[state.currentQuestionIndex] = opt.score;
      saveState();
      renderQuestion();
    });

    container.appendChild(item);
  });

  document.getElementById("btn-prev-q").disabled = state.currentQuestionIndex === 0;
  const nextBtn = document.getElementById("btn-next-q");
  nextBtn.disabled = selectedScore === null;
  document.getElementById("next-btn-text").textContent =
    state.currentQuestionIndex === total - 1 ? "عرض التقرير النهائي" : "التالي";
}

document.getElementById("btn-prev-q").addEventListener("click", () => {
  if (state.currentQuestionIndex > 0) {
    state.currentQuestionIndex--;
    saveState();
    renderQuestion();
  }
});

document.getElementById("btn-next-q").addEventListener("click", () => {
  if (state.answers[state.currentQuestionIndex] === null) return;
  if (state.currentQuestionIndex < YBOCS_QUESTIONS.length - 1) {
    state.currentQuestionIndex++;
    saveState();
    renderQuestion();
  } else {
    goToStep(3);
  }
});

// اختصارات لوحة المفاتيح في شاشة الاختبار
document.addEventListener("keydown", (e) => {
  if (!screens[2].classList.contains("active-screen")) return;
  if (["0", "1", "2", "3", "4"].includes(e.key)) {
    const score = Number(e.key);
    recordElapsedTime();
    state.answers[state.currentQuestionIndex] = score;
    saveState();
    renderQuestion();
  } else if (e.key === "Enter" && state.answers[state.currentQuestionIndex] !== null) {
    document.getElementById("btn-next-q").click();
  }
});

// تصنيف الشدة الإكلينيكية
function getSeverityInfo(total) {
  if (total <= 7) return { ar: "طبيعي / تحت العتبة", en: "Subclinical / Normal", percent: (total / 40) * 100 };
  if (total <= 15) return { ar: "وسواس قهري خفيف", en: "Mild OCD", percent: (total / 40) * 100 };
  if (total <= 23) return { ar: "وسواس قهري متوسط", en: "Moderate OCD", percent: (total / 40) * 100 };
  if (total <= 31) return { ar: "وسواس قهري شديد", en: "Severe OCD", percent: (total / 40) * 100 };
  return { ar: "وسواس قهري شديد جدًا", en: "Extreme OCD", percent: (total / 40) * 100 };
}

// استخراج التحليل التفريقي وأعلى بُعد مسبب للمعاناة
function analyzeClinicalProfile(obsScore, compScore) {
  const diff = obsScore - compScore;
  let profileAr = "نمط وسواسي قهري مختلط (Mixed OCD Profile)";
  let profileEn = "Mixed Obsessive-Compulsive Profile";

  if (diff >= 4) {
    profileAr = "غلبة الأفكار الوسواسية (Predominantly Obsessional)";
    profileEn = "Predominantly Obsessional Profile";
  } else if (diff <= -4) {
    profileAr = "غلبة الأفعال القهرية (Predominantly Compulsive)";
    profileEn = "Predominantly Compulsive Profile";
  }

  const dimTotals = {};
  YBOCS_QUESTIONS.forEach((q, idx) => {
    const val = state.answers[idx] || 0;
    dimTotals[q.dimensionAr] = (dimTotals[q.dimensionAr] || 0) + val;
  });

  let topDim = "—";
  let topVal = -1;
  for (const [dim, val] of Object.entries(dimTotals)) {
    if (val > topVal) {
      topVal = val;
      topDim = dim;
    }
  }

  let maxTime = 0;
  let hesitantQ = null;
  state.responseTimes.forEach((t, idx) => {
    if (t > maxTime) {
      maxTime = t;
      hesitantQ = idx + 1;
    }
  });

  const totalSec = state.responseTimes.reduce((a, b) => a + (b || 0), 0);
  const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const secs = String(totalSec % 60).padStart(2, "0");

  return { profileAr, profileEn, topDim, topVal, hesitantQ, maxTime, durationStr: `${mins}:${secs}` };
}

// توليد التقرير الإكلينيكي الرسمي الشامل
function renderReport() {
  const obsScore = state.answers.slice(0, 5).reduce((a, b) => a + (b || 0), 0);
  const compScore = state.answers.slice(5, 10).reduce((a, b) => a + (b || 0), 0);
  const totalScore = obsScore + compScore;
  const sev = getSeverityInfo(totalScore);
  const profile = analyzeClinicalProfile(obsScore, compScore);

  // الترويسة وبيانات المفحوص
  document.getElementById("rep-session-code").textContent = `${state.patient.fileNumber || "0000"}-YBOCS`;
  document.getElementById("rep-name").textContent = state.patient.name || "—";
  document.getElementById("rep-age-gender").textContent =
    `${state.patient.age ? state.patient.age + " سنة" : "غير محدد"} / ${state.patient.gender}`;
  document.getElementById("rep-date").textContent = state.patient.date || "—";
  document.getElementById("rep-examiner").textContent = state.patient.examiner || "أخصائي نفسي";
  document.getElementById("sig-examiner-name").textContent = state.patient.examiner || "";
  document.getElementById("rep-duration").textContent = profile.durationStr;
  document.getElementById("rep-referred").textContent = state.patient.referredBy || "عيادة / قسم علم النفس";
  document.getElementById("rep-issue-date").textContent = new Date().toLocaleDateString("ar-EG");

  // أولاً: ملخص النتائج السيكومترية
  document.getElementById("rep-total-score").textContent = `${totalScore} / 40`;
  document.getElementById("rep-severity-badge").textContent = `${sev.ar} (${sev.en})`;
  document.getElementById("rep-obs-score").textContent = `${obsScore} / 20`;
  document.getElementById("rep-comp-score").textContent = `${compScore} / 20`;
  document.getElementById("rep-top-dim").textContent = `${profile.topDim} (${profile.topVal}/8)`;
  document.getElementById("scale-pointer").style.right = `${sev.percent}%`;

  // ثانياً: نتائج الفحص النفسي والنمط الإكلينيكي
  document.getElementById("rep-pattern").textContent = `${profile.profileAr} — ${profile.profileEn}`;

  const highItems = [];
  const lowItems = [];
  YBOCS_QUESTIONS.forEach((q, idx) => {
    const sc = state.answers[idx] ?? 0;
    if (sc >= 3) {
      highItems.push(`${q.titleAr} — شدة مرتفعة (${sc}/4)`);
    } else if (sc <= 1) {
      lowItems.push(`${q.dimensionAr} في البند (${q.id})`);
    }
  });

  const symptomsList = document.getElementById("rep-prominent-symptoms");
  symptomsList.innerHTML = "";
  if (highItems.length > 0) {
    highItems.forEach((text, i) => {
      const li = document.createElement("li");
      li.textContent = `${i + 1}. ${text}.`;
      symptomsList.appendChild(li);
    });
  } else {
    const li = document.createElement("li");
    li.textContent = "لا توجد بنود سجلت شدة مرتفعة (3 أو 4 درجات) خلال السبعة أيام الماضية.";
    symptomsList.appendChild(li);
  }

  document.getElementById("rep-strengths").textContent =
    lowItems.length > 0
      ? `يُظهر المفحوص استقراراً نسبياً وتحكماً جيداً في: ${lowItems.slice(0, 4).join("، ")}.`
      : "يوصى بخطة دعم نفسي وعلاج معرفي سلوكي (CBT / ERP) شاملة لجميع الأبعاد.";

  // ثالثاً: الرأي الإكلينيكي وتنبيهات الأمان والصدق
  const recommendationAr =
    totalScore >= 24
      ? "تشير الدرجة الكلية إلى مستوى مرتفع من الأعراض الوسواسية القهرية، مما يتطلب تقييماً عيادياً شاملاً وخطة تدخل علاجي مكثفة."
      : totalScore >= 16
      ? "تشير الدرجة الكلية إلى أعراض وسواسية قهرية متوسطة الشدة تستدعي المتابعة الإكلينيكية المنتظمة والعلاج المعرفي السلوكي."
      : "تشير الدرجة الكلية إلى مستوى بسيط أو تحت العتبة الإكلينيكية، ويوصى بالمتابعة الدورية عند الحاجة.";

  document.getElementById("rep-summary-ar").innerHTML = `
    <p><strong>التفسير الإكلينيكي:</strong> بلغت الدرجة الكلية الخام <strong>${totalScore}/40</strong> ضمن فئة «<strong>${sev.ar}</strong>». ${recommendationAr}</p>
  `;

  // فحص تنبيهات الصدق (تطابق جميع الإجابات) والتردد السلوكي والشدة القصوى
  const flagsAr = [];
  const flagsEn = [];
  const firstAns = state.answers[0];
  const allIdentical = firstAns !== null && state.answers.every(a => a === firstAns);

  if (allIdentical) {
    flagsAr.push(`ملاحظة صدق التطبيق: تطابق التقدير (${firstAns}) في جميع البنود الـ 10، ويوصى بمراجعة المفحوص للتأكد من دقة الاستجابة.`);
    flagsEn.push(`VALIDITY NOTE: Identical rating (${firstAns}) across all 10 items; clinical review advised.`);
  }
  if (totalScore >= 32) {
    flagsAr.push("تنبيه إكلينيكي هام: الدرجة الكلية تقع في النطاق الشديد جداً (32-40) وتستوجب أولوية المتابعة.");
    flagsEn.push("CLINICAL ALERT: Total score falls in the Extreme range (32-40); priority clinical follow-up recommended.");
  }
  if (profile.maxTime >= 15) {
    flagsAr.push(`مؤشر التردد السلوكي: لوحظ تردد ملحوظ عند البند (${profile.hesitantQ}) بزمن استجابة (${profile.maxTime} ثانية).`);
    flagsEn.push(`RESPONSE LATENCY NOTE: Notable hesitation at Item (${profile.hesitantQ}) (${profile.maxTime}s).`);
  }
  if (flagsAr.length === 0) {
    flagsAr.push("مؤشرات الصدق والتطبيق: استجابات المفحوص متسقة ولا توجد تنبيهات حرجة.");
    flagsEn.push("VALIDITY & SAFETY: Responses appear consistent with no critical alerts.");
  }

  const safetyBox = document.getElementById("rep-safety-flags");
  safetyBox.classList.toggle("has-alert", allIdentical || totalScore >= 32);
  safetyBox.innerHTML = flagsAr.map(f => `<p>• ${f}</p>`).join("");

  document.getElementById("rep-summary-en").innerHTML = `
    <p><strong>Clinical Opinion:</strong> Total raw score is <strong>${totalScore}/40</strong> (<strong>${sev.en}</strong>). Obsessions: <strong>${obsScore}/20</strong>; Compulsions: <strong>${compScore}/20</strong>.</p>
    <p>${flagsEn.join(" | ")}</p>
  `;

  // رابعاً: جدول البنود العشرة
  const tbody = document.getElementById("rep-items-tbody");
  tbody.innerHTML = "";

  YBOCS_QUESTIONS.forEach((q, idx) => {
    const chosenScore = state.answers[idx] ?? 0;
    const chosenOption = q.options.find(o => o.score === chosenScore);
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${q.id}</strong></td>
      <td>
        <strong>${q.titleAr}</strong><br>
        <small style="color: var(--text-muted); font-family: 'Inter', sans-serif;">${q.titleEn}</small>
      </td>
      <td>${chosenOption ? chosenOption.text : "—"}</td>
      <td><strong>${chosenScore} / 4</strong></td>
    `;
    tbody.appendChild(tr);
  });
}

document.getElementById("btn-review-answers").addEventListener("click", () => goToStep(2));
document.getElementById("btn-print-report").addEventListener("click", () => window.print());

document.getElementById("btn-new-session").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state = {
    patient: {
      name: "",
      fileNumber: "",
      age: "",
      gender: "غير محدد / Not specified",
      date: new Date().toISOString().split("T")[0],
      examiner: "",
      referredBy: "عيادة / قسم علم النفس"
    },
    currentQuestionIndex: 0,
    maxUnlockedStep: 0,
    answers: Array(YBOCS_QUESTIONS.length).fill(null),
    responseTimes: Array(YBOCS_QUESTIONS.length).fill(0),
    fontScale: state.fontScale,
    darkMode: state.darkMode
  };
  document.getElementById("patient-form").reset();
  document.getElementById("btn-resume-session").classList.add("hidden");
  goToStep(0);
});

// تهيئة أولية عند فتح الصفحة
window.addEventListener("DOMContentLoaded", () => {
  const hasSaved = loadState();
  if (state.darkMode) document.body.classList.add("dark-mode");
  updateThemeIcon();
  document.documentElement.style.setProperty("--font-scale", state.fontScale);

  if (hasSaved && (state.patient.name || state.answers.some(a => a !== null))) {
    document.getElementById("btn-resume-session").classList.remove("hidden");
  }
});