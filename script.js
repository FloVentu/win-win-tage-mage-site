// ===== Utilitaires simples =====
function isUserLogged() {
  return localStorage.getItem("userLogged") === "true";
}
function isAdminLogged() {
  return localStorage.getItem("adminLogged") === "true";
}
function getCurrentUserEmail() {
  return localStorage.getItem("currentUserEmail") || null;
}

// ===== Année dynamique dans le footer =====
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ===== Menu mobile (burger) =====
const burgerBtn = document.getElementById("burgerBtn");
const mainNav = document.querySelector(".main-nav");

if (burgerBtn && mainNav) {
  burgerBtn.addEventListener("click", () => {
    if (window.innerWidth >= 768) return;
    mainNav.classList.toggle("nav-open");
  });
}

// ===== FAQ accordéon =====
const faqQuestions = document.querySelectorAll(".faq-question");
faqQuestions.forEach((btn) => {
  btn.addEventListener("click", () => {
    const answer = btn.nextElementSibling;
    const isOpen = answer.style.display === "block";
    answer.style.display = isOpen ? "none" : "block";

    const icon = btn.querySelector(".faq-icon");
    if (icon) icon.textContent = isOpen ? "▼" : "▲";
  });
});

// ===== Formulaire de contact =====
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.textContent =
      "Merci pour ton message ! Je te réponds rapidement.";
    contactForm.reset();
  });
}

// ===== Calculateur d'offres (Offres) =====
(function initPricingCalculator() {
  const hoursRange = document.getElementById("hoursRange");
  const scoreRange = document.getElementById("scoreRange");
  if (!hoursRange || !scoreRange) return;

  const hoursValueSpan = document.getElementById("hoursValue");
  const scoreValueSpan = document.getElementById("scoreValue");
  const resHours = document.getElementById("resHours");
  const baseHoursCostSpan = document.getElementById("baseHoursCost");
  const totalHoursCostSpan = document.getElementById("totalHoursCost");
  const successFeeSpan = document.getElementById("successFee");
  const totalCostSpan = document.getElementById("totalCost");

  const HOURLY_RATE = 15;

  function formatEuro(v) {
    return (
      v.toLocaleString("fr-FR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }) + " €"
    );
  }

  function calculateSuccessFee(score) {
    let fee = 0;
    // 300–349 : 1 €/pt
    if (score > 299) {
      const pts = Math.min(score, 349) - 299;
      if (pts > 0) fee += pts * 1;
    }
    // 350–399 : 1,5 €/pt
    if (score > 349) {
      const pts = Math.min(score, 399) - 349;
      if (pts > 0) fee += pts * 1.5;
    }
    // 400–600 : 2 €/pt
    if (score > 399) {
      const pts = score - 399;
      if (pts > 0) fee += pts * 2;
    }
    return fee;
  }

  function updateCalculator() {
    const hours = parseInt(hoursRange.value, 10);
    const score = parseInt(scoreRange.value, 10);
    const baseCost = hours * HOURLY_RATE;
    const successFee = calculateSuccessFee(score);
    const total = baseCost + successFee;

    if (hoursValueSpan) hoursValueSpan.textContent = hours;
    if (scoreValueSpan) scoreValueSpan.textContent = score;
    if (resHours) resHours.textContent = hours;
    if (baseHoursCostSpan) baseHoursCostSpan.textContent = formatEuro(baseCost);
    if (totalHoursCostSpan) totalHoursCostSpan.textContent = formatEuro(baseCost);
    if (successFeeSpan) successFeeSpan.textContent = formatEuro(successFee);
    if (totalCostSpan) totalCostSpan.textContent = formatEuro(total);
  }

  updateCalculator();
  hoursRange.addEventListener("input", updateCalculator);
  scoreRange.addEventListener("input", updateCalculator);
})();

// ===== Test blanc (Ressources) =====
(function initTestBlanc() {
  const testIntro = document.getElementById("testIntro");
  const startBtn = document.getElementById("startTestBtn");
  const testContainer = document.getElementById("testContainer");
  const timerSpan = document.getElementById("timer");
  const questionContainer = document.getElementById("questionContainer");
  const nextQuestionBtn = document.getElementById("nextQuestionBtn");
  const resultsContainer = document.getElementById("resultsContainer");
  const scoreResult = document.getElementById("scoreResult");
  const correctionsList = document.getElementById("correctionsList");
  const hoursRecommendation = document.getElementById("hoursRecommendation");

  if (
    !testIntro ||
    !startBtn ||
    !testContainer ||
    !timerSpan ||
    !questionContainer ||
    !nextQuestionBtn ||
    !resultsContainer ||
    !scoreResult ||
    !correctionsList ||
    !hoursRecommendation
  ) {
    return;
  }

  const questionBank = [
    // LOGIQUE (6)
    {
      category: "logique",
      question: "Si A implique non-B, et si B est vrai, alors :",
      options: [
        "A est vrai",
        "A est faux",
        "A peut être vrai ou faux",
        "La proposition n’a pas de sens",
      ],
      correctIndex: 1,
    },
    {
      category: "logique",
      question:
        "3 personnes A, B, C font des déclarations.\nA : « B ment ». B : « C dit la vérité ». C : « A ment ». Une seule personne dit la vérité. Qui dit vrai ?",
      options: ["A", "B", "C", "Impossible à déterminer"],
      correctIndex: 2,
    },
    {
      category: "logique",
      question:
        "Si l’énoncé « Si P alors Q » est faux, quelle situation est nécessairement vraie ?",
      options: [
        "P est vrai et Q est faux",
        "P est faux et Q est vrai",
        "P et Q sont faux",
        "P et Q sont vrais",
      ],
      correctIndex: 0,
    },
    {
      category: "logique",
      question:
        "On sait que A implique B, B implique C et C implique non-A. Que peut-on affirmer ?",
      options: [
        "A est vrai",
        "A est faux",
        "B est forcément vrai",
        "C est forcément faux",
      ],
      correctIndex: 1,
    },
    {
      category: "logique",
      question:
        "Parmi les propositions suivantes, laquelle est logiquement équivalente à « non (A ou B) » ?",
      options: [
        "non A ou non B",
        "non A et non B",
        "A et B",
        "non A ou B",
      ],
      correctIndex: 1,
    },
    {
      category: "logique",
      question:
        "Si tous les candidats admis ont au moins 350 au Tage Mage et que Paul a 360, que peut-on affirmer ?",
      options: [
        "Paul n’est pas admis",
        "Paul est forcément admis",
        "Paul peut être admis ou non",
        "L’information est contradictoire",
      ],
      correctIndex: 2,
    },

    // CALCUL (6)
    {
      category: "calcul",
      question:
        "Un prix augmente de 25 %, puis diminue de 20 %. La variation totale est :",
      options: ["0 %", "+2 %", "-2 %", "+4 %"],
      correctIndex: 1,
    },
    {
      category: "calcul",
      question:
        "Une entreprise augmente son CA de 20 %, puis le réduit de 20 %. Le résultat final est :",
      options: ["Inchangé", "Supérieur de 4 %", "Inférieur de 4 %", "Inférieur de 2 %"],
      correctIndex: 2,
    },
    {
      category: "calcul",
      question:
        "La moyenne de 5 nombres est 18. Si on retire un nombre égal à 30, la nouvelle moyenne vaut :",
      options: ["12", "15", "16,5", "17"],
      correctIndex: 2,
    },
    {
      category: "calcul",
      question:
        "On note S = 1 + 1/2 + 1/3 + 1/4 + 1/5. Laquelle est la plus proche de S ?",
      options: ["1,8", "2,1", "2,3", "2,7"],
      correctIndex: 0,
    },
    {
      category: "calcul",
      question:
        "Un étudiant passe de 230 à 275 au Tage Mage. En pourcentage, sa progression est de :",
      options: ["+15 %", "+19,6 %", "+23 %", "+45 %"],
      correctIndex: 1,
    },
    {
      category: "calcul",
      question:
        "Si 3x = 2y et y = 12, alors x vaut :",
      options: ["6", "8", "10", "18"],
      correctIndex: 1,
    },

    // CONDITIONS MINIMALES (5)
    {
      category: "conditions",
      question:
        "Si exactement deux des affirmations suivantes sont vraies :\n1) A est vrai.\n2) B est faux.\n3) C est vrai.\nQuelle combinaison est possible ?",
      options: [
        "A vrai, B vrai, C vrai",
        "A vrai, B faux, C faux",
        "A faux, B faux, C vrai",
        "A faux, B vrai, C vrai",
      ],
      correctIndex: 2,
    },
    {
      category: "conditions",
      question:
        "Dans une entreprise : tous les directeurs sont cadres. Certains cadres ne sont pas titulaires. Tous les titulaires ne sont pas directeurs. Que peut-on déduire ?",
      options: [
        "Tous les titulaires sont cadres",
        "Tous les directeurs sont titulaires",
        "Certains cadres ne sont ni directeurs ni titulaires",
        "Tous les cadres sont directeurs",
      ],
      correctIndex: 2,
    },
    {
      category: "conditions",
      question:
        "On sait que : si X est vrai alors Y est faux. Si Y est vrai alors Z est vrai. Si Z est faux alors X est vrai. Quelle situation est possible ?",
      options: [
        "X vrai, Y vrai, Z vrai",
        "X faux, Y vrai, Z vrai",
        "X vrai, Y faux, Z vrai",
        "X faux, Y faux, Z faux",
      ],
      correctIndex: 2,
    },
    {
      category: "conditions",
      question:
        "Parmi les affirmations suivantes, une seule peut être vraie :\n1) Il pleut.\n2) Il fait beau.\n3) Il neige.\nLaquelle peut être vraie si les deux autres sont fausses ?",
      options: ["1 seulement", "2 seulement", "3 seulement", "1 ou 3"],
      correctIndex: 1,
    },
    {
      category: "conditions",
      question:
        "Si aucun candidat n’a moins de 200, et que certains ont plus de 350, que peut-on affirmer ?",
      options: [
        "Tous les candidats ont plus de 350",
        "Au moins un candidat a entre 200 et 350",
        "Tous les candidats ont entre 200 et 350",
        "Il n’y a pas assez d’informations",
      ],
      correctIndex: 1,
    },

    // VERBAL (4)
    {
      category: "verbal",
      question: "TAGE MAGE est à ÉPREUVE ce que PRÉPARATION est à :",
      options: ["EXAMEN", "ENTRAÎNEMENT", "RÉSULTAT", "QUESTION"],
      correctIndex: 1,
    },
    {
      category: "verbal",
      question: "Complète l’analogie : PRUDENT : IMPRUDENT = LOGIQUE : ...",
      options: ["ALOGIQUE", "ILLOGIQUE", "NON LOGIQUE", "ANTILOGIQUE"],
      correctIndex: 1,
    },
    {
      category: "verbal",
      question:
        "Trouve l’intrus : INÉLUCTABLE – FATAL – INEXORABLE – ÉVITABLE",
      options: ["INEXORABLE", "FATAL", "ÉVITABLE", "INÉLUCTABLE"],
      correctIndex: 2,
    },
    {
      category: "verbal",
      question:
        "Choisis le mot le plus proche de « parcimonieux » :",
      options: ["Généreux", "Mesuré", "Dépensier", "Impulsif"],
      correctIndex: 1,
    },
  ];

  const QUESTIONS_PER_TEST = 15;
  const TEST_DURATION = 15 * 60;

  let selectedQuestions = [];
  let currentQuestionIndex = 0;
  let answers = [];
  let timeLeft = TEST_DURATION;
  let timerId = null;

  function shuffle(arr) {
    return arr
      .map((v) => ({ value: v, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ value }) => value);
  }

  function pickQuestions() {
    const logicQ = questionBank.filter((q) => q.category === "logique");
    const calcQ = questionBank.filter((q) => q.category === "calcul");
    const condQ = questionBank.filter((q) => q.category === "conditions");
    const verbQ = questionBank.filter((q) => q.category === "verbal");

    const result = [];
    result.push(...shuffle(logicQ).slice(0, 5));
    result.push(...shuffle(calcQ).slice(0, 5));
    result.push(...shuffle(condQ).slice(0, 3));
    result.push(...shuffle(verbQ).slice(0, 2));

    return shuffle(result).slice(0, QUESTIONS_PER_TEST);
  }

  function displayQuestion() {
    const q = selectedQuestions[currentQuestionIndex];
    questionContainer.innerHTML = `
      <h3>Question ${currentQuestionIndex + 1} / ${QUESTIONS_PER_TEST}</h3>
      <p>${q.question.replace(/\n/g, "<br>")}</p>
      ${q.options
        .map(
          (opt, i) => `
        <label>
          <input type="radio" name="answer" value="${i}">
          ${opt}
        </label>`
        )
        .join("")}
    `;
  }

  function updateTimerDisplay() {
    const min = Math.floor(timeLeft / 60);
    const sec = timeLeft % 60;
    timerSpan.textContent = `${min}:${sec.toString().padStart(2, "0")}`;
  }

  function startTimer() {
    updateTimerDisplay();
    timerId = setInterval(() => {
      timeLeft -= 1;
      updateTimerDisplay();
      if (timeLeft <= 0) {
        clearInterval(timerId);
        finishTest();
      }
    }, 1000);
  }

  function nextQuestion() {
    const selected = document.querySelector("input[name='answer']:checked");
    answers.push(selected ? parseInt(selected.value, 10) : null);

    currentQuestionIndex += 1;
    if (currentQuestionIndex >= QUESTIONS_PER_TEST) {
      finishTest();
    } else {
      displayQuestion();
    }
  }

  function finishTest() {
    if (timerId) clearInterval(timerId);
    testContainer.style.display = "none";
    showResults();
  }

  function showResults() {
    let score = 0;
    correctionsList.innerHTML = "";
    selectedQuestions.forEach((q, i) => {
      const correct = q.correctIndex;
      const user = answers[i];
      const isCorrect = user === correct;
      if (isCorrect) score += 1;

      const correctText = q.options[correct];
      correctionsList.innerHTML += `
        <p>
          <strong>Q${i + 1} :</strong> ${isCorrect ? "✔️" : "❌"}<br>
          Réponse correcte : <em>${correctText}</em>
        </p>
      `;
    });

    scoreResult.textContent = score;
    let rec = "";
    if (score <= 5) {
      rec =
        "Tu sembles avoir une grosse marge de progression. Une fourchette de 20 à 40 heures peut être pertinente.";
    } else if (score <= 9) {
      rec =
        "Les bases sont là mais encore instables : 15 à 20 heures de travail encadré peuvent bien t’aider.";
    } else if (score <= 12) {
      rec =
        "Bon niveau global. 10 à 15 heures ciblées sur tes faiblesses peuvent suffire.";
    } else {
      rec =
        "Très bon niveau sur ce test difficile. 5 à 10 heures d’ajustement fin peuvent suffire pour viser un excellent score.";
    }

    hoursRecommendation.textContent = rec;
    resultsContainer.style.display = "block";
  }

  startBtn.addEventListener("click", () => {
    testIntro.style.display = "none";
    testContainer.style.display = "block";
    selectedQuestions = pickQuestions();
    currentQuestionIndex = 0;
    answers = [];
    timeLeft = TEST_DURATION;
    displayQuestion();
    startTimer();
  });

  nextQuestionBtn.addEventListener("click", nextQuestion);
})();

// ===== Bouton "Entraînement complet" (ressources) =====
(function initFullTrainingButton() {
  const btn = document.getElementById("fullTrainingBtn");
  if (!btn) return;
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    if (isUserLogged()) {
      window.location = "winner.html";
    } else {
      window.location = "login.html";
    }
  });
})();

// ===== Gestion comptes & login élèves/admin =====
function getUsers() {
  return JSON.parse(localStorage.getItem("users") || "[]");
}
function saveUsers(list) {
  localStorage.setItem("users", JSON.stringify(list));
}

// LOGIN ÉLÈVE
const userLoginForm = document.getElementById("userLoginForm");
if (userLoginForm) {
  userLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("userEmail").value.trim();
    const pwd = document.getElementById("userPassword").value.trim();
    const errorEl = document.getElementById("userLoginError");

    const users = getUsers();
    const u = users.find((x) => x.email === email && x.password === pwd);
    if (!u) {
      errorEl.textContent = "Identifiants incorrects ou compte non approuvé.";
      return;
    }
    localStorage.setItem("userLogged", "true");
    localStorage.setItem("currentUserEmail", email);
    window.location = "winner.html";
  });
}

// LOGIN ADMIN
const adminLoginForm = document.getElementById("adminLoginForm");
if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("adminEmail").value.trim();
    const pwd = document.getElementById("adminPassword").value.trim();
    const errorEl = document.getElementById("adminLoginError");

    const savedEmail = localStorage.getItem("adminEmail");
    const savedPwd = localStorage.getItem("adminPwd");

    if (!savedEmail || !savedPwd) {
      // première fois
      localStorage.setItem("adminEmail", email);
      localStorage.setItem("adminPwd", pwd);
    } else {
      if (email !== savedEmail || pwd !== savedPwd) {
        errorEl.textContent = "Identifiants incorrects.";
        return;
      }
    }
    localStorage.setItem("adminLogged", "true");
    window.location = "admin.html";
  });
}

// Redirection sécurité
if (window.location.pathname.endsWith("winner.html") && !isUserLogged()) {
  window.location = "login.html";
}
if (window.location.pathname.endsWith("admin.html") && !isAdminLogged()) {
  window.location = "admin-login.html";
}

// LOGOUT
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("userLogged");
    localStorage.removeItem("currentUserEmail");
    window.location = "login.html";
  });
}
const adminLogout = document.getElementById("adminLogout");
if (adminLogout) {
  adminLogout.addEventListener("click", () => {
    localStorage.removeItem("adminLogged");
    window.location = "admin-login.html";
  });
}

// ===== Chat stocké local (lié au user) =====
function getChatMessages() {
  return JSON.parse(localStorage.getItem("chatMessages") || "[]");
}
function saveChatMessages(list) {
  localStorage.setItem("chatMessages", JSON.stringify(list));
}

// Côté élève
const chatForm = document.getElementById("chatForm");
if (chatForm) {
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const subject = document.getElementById("chatSubject").value.trim();
    const message = document.getElementById("chatMessage").value.trim();
    const email = getCurrentUserEmail() || "inconnu";

    if (!subject || !message) return;

    const msgs = getChatMessages();
    msgs.push({
      subject,
      message,
      date: new Date().toISOString(),
      userEmail: email,
    });
    saveChatMessages(msgs);

    document.getElementById("chatSubject").value = "";
    document.getElementById("chatMessage").value = "";
    renderChatHistory();
  });

  function renderChatHistory() {
    const msgs = getChatMessages();
    const email = getCurrentUserEmail();
    const container = document.getElementById("chatHistory");
    if (!container) return;
    const filtered = msgs.filter((m) => m.userEmail === email);
    container.innerHTML = filtered
      .map(
        (m) => `
      <p>
        <strong>${m.subject}</strong><br>
        ${m.message}<br>
        <small>${new Date(m.date).toLocaleString("fr-FR")}</small>
      </p>`
      )
      .join("");
  }
  renderChatHistory();
}

// Côté admin
const adminChatContainer = document.getElementById("adminChatContainer");
if (adminChatContainer) {
  const msgs = getChatMessages();
  adminChatContainer.innerHTML = msgs
    .map(
      (m) => `
    <div class="admin-message">
      <strong>${m.subject}</strong> – <em>${m.userEmail}</em><br>
      <p>${m.message}</p>
      <small>${new Date(m.date).toLocaleString("fr-FR")}</small>
    </div>`
    )
    .join("");
}

// ===== Gestion utilisateurs (admin) =====
const createUserForm = document.getElementById("createUserForm");
if (createUserForm) {
  createUserForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("newUserEmail").value.trim();
    const password = document.getElementById("newUserPassword").value.trim();
    const name = document.getElementById("newUserName").value.trim();
    const targets = document.getElementById("newUserTargets").value.trim();

    const users = getUsers();
    if (users.find((u) => u.email === email)) {
      alert("Un compte existe déjà pour cet e-mail.");
      return;
    }

    users.push({
      email,
      password,
      name,
      targets,
      hoursDone: 0,
      nextLesson: null,
    });
    saveUsers(users);
    createUserForm.reset();
    renderAdminUserList();
    alert("Compte créé. Envoie l'e-mail et le mot de passe à l'élève.");
  });

  function renderAdminUserList() {
    const users = getUsers();
    const list = document.getElementById("adminUserList");
    if (!list) return;
    list.innerHTML = users
      .map(
        (u, idx) => `
      <button class="admin-user-item" data-index="${idx}">
        ${u.name || u.email} – ${u.targets || ""}
      </button>`
      )
      .join("");

    list.querySelectorAll(".admin-user-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-index"), 10);
        renderAdminUserDetail(idx);
      });
    });
  }

  function renderAdminUserDetail(index) {
    const users = getUsers();
    const u = users[index];
    const detail = document.getElementById("adminUserDetail");
    if (!u || !detail) return;
    detail.innerHTML = `
      <p><strong>Nom :</strong> ${u.name || "—"}</p>
      <p><strong>Email :</strong> ${u.email}</p>
      <p><strong>École / score visés :</strong> ${u.targets || "—"}</p>
      <p><strong>Heures faites :</strong> ${u.hoursDone || 0} h</p>
      <p><strong>Prochain cours :</strong> ${
        u.nextLesson ? new Date(u.nextLesson).toLocaleString("fr-FR") : "—"
      }</p>
    `;
  }

  renderAdminUserList();
}

// ===== Gestion sessions (calendrier simple admin + affichage user) =====
function getSessions() {
  return JSON.parse(localStorage.getItem("sessions") || "[]");
}
function saveSessions(s) {
  localStorage.setItem("sessions", JSON.stringify(s));
}

const addSessionForm = document.getElementById("addSessionForm");
if (addSessionForm) {
  addSessionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("sessionUserEmail").value.trim();
    const date = document.getElementById("sessionDate").value;
    const time = document.getElementById("sessionTime").value;
    if (!email || !date || !time) return;

    const dt = new Date(`${date}T${time}:00`);
    const sessions = getSessions();
    sessions.push({ email, datetime: dt.toISOString() });
    saveSessions(sessions);
    addSessionForm.reset();
    renderSessionList();
  });

  function renderSessionList() {
    const sessions = getSessions().sort(
      (a, b) => new Date(a.datetime) - new Date(b.datetime)
    );
    const container = document.getElementById("sessionList");
    if (!container) return;
    container.innerHTML = sessions
      .map(
        (s) => `
      <p>
        ${new Date(s.datetime).toLocaleString("fr-FR")} – ${s.email}
      </p>`
      )
      .join("");
  }
  renderSessionList();
}

// Côté élève : afficher prochain cours
(function initUserNextLesson() {
  if (!window.location.pathname.endsWith("winner.html")) return;
  const email = getCurrentUserEmail();
  const sessions = getSessions()
    .filter((s) => s.email === email)
    .sort((a, b) => new Date(a.datetime) - new Date(b.datetime));
  const next = sessions.find((s) => new Date(s.datetime) > new Date());
  const dashNext = document.getElementById("dashNextLesson");
  if (dashNext && next) {
    dashNext.textContent = new Date(next.datetime).toLocaleString("fr-FR");
  }
})();

// ===== Espace Winner : onglets + sous-tests + todo basique =====
(function initWinnerUI() {
  if (!window.location.pathname.endsWith("winner.html")) return;

  // Navigation onglets
  const buttons = document.querySelectorAll(".winner-nav button[data-tab]");
  const tabs = document.querySelectorAll(".winner-tab");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-tab");
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      tabs.forEach((section) => {
        if (section.id === "tab-" + tab) section.classList.add("active");
        else section.classList.remove("active");
      });
    });
  });

  // Afficher nom / objectifs si dispo
  const email = getCurrentUserEmail();
  const users = getUsers();
  const user = users.find((u) => u.email === email);
  if (user) {
    const nameEl = document.getElementById("winnerUserName");
    const targetScoreEl = document.getElementById("dashTargetScore");
    const schoolsEl = document.getElementById("dashSchools");
    const hoursEl = document.getElementById("dashHoursDone");
    if (nameEl) nameEl.textContent = user.name || user.email;
    if (targetScoreEl) targetScoreEl.textContent = user.targetScore || "—";
    if (schoolsEl) schoolsEl.textContent = user.targets || "—";
    if (hoursEl) hoursEl.textContent = user.hoursDone || 0;
  }

  // TODO très simple (localStorage par utilisateur)
  function todoKey(type) {
    return `todo_${type}_${email}`;
  }
  function getTodo(type) {
    return JSON.parse(localStorage.getItem(todoKey(type)) || "[]");
  }
  function saveTodo(type, list) {
    localStorage.setItem(todoKey(type), JSON.stringify(list));
  }

  function renderTodo(type, listEl) {
    const items = getTodo(type);
    listEl.innerHTML = items
      .map(
        (item, index) => `
      <li data-index="${index}">
        <label>
          <input type="checkbox" ${item.done ? "checked" : ""}>
          <span>${item.text}</span>
        </label>
      </li>`
      )
      .join("");

    listEl.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      cb.addEventListener("change", () => {
        const li = cb.closest("li");
        const idx = parseInt(li.getAttribute("data-index"), 10);
        const current = getTodo(type);
        current[idx].done = cb.checked;
        saveTodo(type, current);
      });
    });
  }

  const todoWeekList = document.getElementById("todoWeekList");
  const todoRegularList = document.getElementById("todoRegularList");
  const todoWeekForm = document.getElementById("todoWeekForm");
  const todoRegularForm = document.getElementById("todoRegularForm");

  if (todoWeekList && todoWeekForm) {
    renderTodo("week", todoWeekList);
    todoWeekForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("todoWeekInput");
      if (!input.value.trim()) return;
      const items = getTodo("week");
      items.push({ text: input.value.trim(), done: false });
      saveTodo("week", items);
      input.value = "";
      renderTodo("week", todoWeekList);
    });
  }
  if (todoRegularList && todoRegularForm) {
    renderTodo("regular", todoRegularList);
    todoRegularForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("todoRegularInput");
      if (!input.value.trim()) return;
      const items = getTodo("regular");
      items.push({ text: input.value.trim(), done: false });
      saveTodo("regular", items);
      input.value = "";
      renderTodo("regular", todoRegularList);
    });
  }
})();
