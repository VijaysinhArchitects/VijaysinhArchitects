const logoStylesheet = document.createElement("link");
logoStylesheet.rel = "stylesheet";
logoStylesheet.href = "logo.css";
document.head.append(logoStylesheet);

const STUDIO_EMAIL = "rajghatage8181@gmail.com";
const STUDIO_PHONE = "+91 93709 07434";

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  }));
}

const introBottom = document.querySelector(".intro-bottom");
if (introBottom) {
  const owner = document.createElement("p");
  owner.className = "studio-owner";
  owner.textContent = "Founded and led by VIJAYSINH DHANRAJ GHATAGE.";
  introBottom.append(owner);
}

const contactCopy = document.querySelector(".contact-copy");
if (contactCopy) {
  const details = document.createElement("p");
  details.className = "contact-details";

  const phoneLink = document.createElement("a");
  phoneLink.href = "tel:+919370907434";
  phoneLink.textContent = `Contact: ${STUDIO_PHONE}`;
  details.append(phoneLink, document.createTextNode(" · "));

  const emailLink = document.createElement("a");
  emailLink.href = `mailto:${STUDIO_EMAIL}`;
  emailLink.textContent = `Email: ${STUDIO_EMAIL}`;
  details.append(emailLink);
  contactCopy.insertAdjacentElement("afterend", details);
}

const form = document.getElementById("enquiry-form");
if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = "New project enquiry — Ghatage's";
    const body = `Name: ${data.get("name") || ""}\nEmail: ${data.get("email") || ""}\nInterested in: ${data.get("interest") || ""}\n\nProject details:\n${data.get("message") || ""}`;
    window.location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
