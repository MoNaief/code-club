// 1. الوضع الليلي وحفظ الاختيار
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("codeClubTheme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  if (themeToggle) themeToggle.textContent = "☀️";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    localStorage.setItem("codeClubTheme", isDark ? "dark" : "light");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
  });
}

// 2. قائمة التنقل المتجاوبة للجوال
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// 3. عرض بطاقات الفعاليات من مصفوفة
const eventsData = [
  {
    title: "ورشة HTML",
    time: "الأحد 4:00 م",
    location: "معمل 102",
  },
  {
    title: "تحدي CSS",
    time: "الثلاثاء 4:00 م",
    location: "معمل 104",
  },
  {
    title: "تطبيق JS",
    time: "الخميس 3:00 م",
    location: "قاعة النشاط",
  },
];

const eventsContainer = document.getElementById("eventsContainer");
if (eventsContainer) {
  eventsContainer.innerHTML = eventsData
    .map(
      (event) => `
      <article class="event-card">
        <h3>${event.title}</h3>
        <p class="event-meta">الموعد: ${event.time}</p>
        <p class="event-meta">المكان: ${event.location}</p>
      </article>
    `
    )
    .join("");
}

// 4. إظهار وإخفاء الأسئلة الشائعة
const faqQuestions = document.querySelectorAll(".faq-question");
faqQuestions.forEach((btn) => {
  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    const answer = btn.nextElementSibling;
    const icon = btn.querySelector(".faq-icon");

    btn.setAttribute("aria-expanded", String(!expanded));
    if (answer) answer.hidden = expanded;
    if (icon) icon.textContent = expanded ? "+" : "−";
  });
});

// 5. التحقق من صحة نموذج الانضمام
const joinForm = document.getElementById("joinForm");
if (joinForm) {
  joinForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("studentName");
    const emailInput = document.getElementById("studentEmail");
    const trackInput = document.getElementById("trackSelect");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const trackError = document.getElementById("trackError");
    const formSuccess = document.getElementById("formSuccess");

    nameError.textContent = "";
    emailError.textContent = "";
    trackError.textContent = "";
    formSuccess.textContent = "";

    let isValid = true;

    if (!nameInput.value.trim() || nameInput.value.trim().length < 3) {
      nameError.textContent = "يرجى إدخال الاسم الكامل (3 أحرف على الأقل).";
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      emailError.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
      isValid = false;
    }

    if (!trackInput.value) {
      trackError.textContent = "يرجى اختيار المسار المطلوب.";
      isValid = false;
    }

    if (isValid) {
      formSuccess.textContent = `تم تسجيل طلبك بنجاح يا ${nameInput.value.trim()}!`;
      joinForm.reset();
    }
  });
}
