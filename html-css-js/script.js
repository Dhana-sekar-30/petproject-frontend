const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(sec => {
    const top = sec.offsetTop - 140;
    if (scrollY >= top) current = sec.id;
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});


const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  header.style.boxShadow =
    window.scrollY > 40
      ? "0 15px 35px rgba(0,0,0,.15)"
      : "0 10px 30px rgba(0,0,0,.08)";
});


document.querySelectorAll(".gallery img").forEach(img => {
  img.addEventListener("mouseenter", () => img.style.transform = "scale(1.08)");
  img.addEventListener("mouseleave", () => img.style.transform = "scale(1)");
});

const revealItems = document.querySelectorAll(
  ".card, .price-card, .timeline li, .contact input, .contact textarea"
);

const revealOnScroll = () => {
  const trigger = window.innerHeight / 1.2;
  revealItems.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
      el.style.transition = "0.6s ease";
    }
  });
};

revealItems.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(40px)";
});
window.addEventListener("scroll", revealOnScroll);

document.getElementById("runAdsBtn").addEventListener("click", () => {
  document.getElementById("pricing")
    .scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll(".price-card").forEach(card => {
  card.addEventListener("click", () => {

    const plan = card.dataset.plan;
    const amount = card.dataset.amount;

    if (!plan || !amount) {
      alert("Plan data missing!");
      return;
    }

    localStorage.setItem("plan", plan);
    localStorage.setItem("amount", amount);

    document.querySelectorAll(".price-card")
      .forEach(c => c.classList.remove("active"));
    card.classList.add("active");

    setTimeout(() => {
      window.location.href = "payment.html";
    }, 400);
  });
});

const contactForm = document.querySelector(".contact");
if (contactForm) {
  const inputs = contactForm.querySelectorAll("input, textarea");
  const sendBtn = contactForm.querySelector("button");

  sendBtn.addEventListener("click", () => {
    let valid = true;

    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.style.border = "2px solid red";
        input.classList.add("shake");
        valid = false;
      } else {
        input.style.border = "2px solid #4CAF50";
      }
    });

    if (valid) {
      showSuccess("Message sent successfully 🐾");
      inputs.forEach(i => (i.value = ""));
    } else {
      showError("Please fill all fields");
    }
  });
}

const payBtn = document.getElementById("payBtn");
if (payBtn) {
  payBtn.addEventListener("click", () => {
    payBtn.innerText = "Processing...";
    payBtn.disabled = true;

    setTimeout(() => {
      const plan = localStorage.getItem("plan");
      const amount = localStorage.getItem("amount");

      showSuccess(
        `Payment Successful ✅\n\nPlan: ${plan}\nAmount: ₹${amount}\n\nYour ad campaign is now live 🚀`
      );

      localStorage.clear();
      payBtn.innerText = "Proceed to Pay";
      payBtn.disabled = false;

      setTimeout(() => (window.location.href = "index.html"), 2500);
    }, 1800);
  });
}

function showSuccess(msg) {
  alert(msg);
}

function showError(msg) {
  alert(msg);
}

