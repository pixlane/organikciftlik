// Mobil menü aç/kapa
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });
}

// Yumuşak kaydırma (smooth scroll)
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;

    event.preventDefault();
    targetElement.scrollIntoView({ behavior: "smooth", block: "start" });

    // Mobilde menüyü kapat
    if (mainNav && mainNav.classList.contains("open")) {
      mainNav.classList.remove("open");
    }
  });
});

// Ürün filtreleme (kategoriye göre)
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    productCards.forEach((card) => {
      const category = card.dataset.category;
      if (!filter || filter === "all" || category === filter) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Demo abonelik formu
const subscriptionForm = document.getElementById("subscriptionForm");
const formSuccess = document.getElementById("formSuccess");

if (subscriptionForm) {
  subscriptionForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Basit bir demo validasyonu (tarayıcı default'una ek olarak)
    const formData = new FormData(subscriptionForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();

    if (!name || !email) {
      alert("Lütfen ad soyad ve e-posta alanlarını doldurun.");
      return;
    }

    if (formSuccess) {
      formSuccess.hidden = false;
      formSuccess.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    subscriptionForm.reset();
  });
}

// Footer yıl bilgisi
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear().toString();
}

