const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const filters = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-card");
const newsletterForm = document.getElementById("newsletterForm");
const newsletterMessage = document.getElementById("newsletterMessage");
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("show"));
  });
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const selected = button.dataset.filter;

    products.forEach((product) => {
      const visible = selected === "all" || product.dataset.category === selected;
      product.style.display = visible ? "grid" : "none";
    });
  });
});

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(newsletterForm);
    const email = String(formData.get("email") || "").trim();

    if (!email || !email.includes("@")) {
      newsletterMessage.textContent = "Please enter a valid email address.";
      newsletterMessage.style.color = "#ff8f8f";
      return;
    }

    newsletterMessage.textContent = "Thanks for subscribing! Your 10% discount code is on the way.";
    newsletterMessage.style.color = "#41d7b7";
    newsletterForm.reset();
  });
}
