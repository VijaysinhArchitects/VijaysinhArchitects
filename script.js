const STUDIO_EMAIL = "rajghatage8181@gmail.com";
const STUDIO_PHONE = "+91 93709 07434";
const WHATSAPP_NUMBER = "919370907434";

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

// Show the firm's owner alongside the studio introduction.
const introBottom = document.querySelector(".intro-bottom");
if (introBottom) {
  const owner = document.createElement("p");
  owner.className = "studio-owner";
  owner.textContent = "Founded and led by VIJAYSINH DHANRAJ GHATAGE.";
  introBottom.append(owner);
}

// Make phone, WhatsApp, and email details available in the contact section.
const contactCopy = document.querySelector(".contact-copy");
if (contactCopy) {
  const details = document.createElement("p");
  details.className = "contact-details";

  const phoneLink = document.createElement("a");
  phoneLink.href = `tel:${WHATSAPP_NUMBER}`;
  phoneLink.textContent = STUDIO_PHONE;
  details.append(phoneLink, document.createTextNode(" · "));

  const whatsappLink = document.createElement("a");
  whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}`;
  whatsappLink.target = "_blank";
  whatsappLink.rel = "noopener noreferrer";
  whatsappLink.textContent = "WhatsApp";
  details.append(whatsappLink, document.createTextNode(" · "));

  const emailLink = document.createElement("a");
  emailLink.href = `mailto:${STUDIO_EMAIL}`;
  emailLink.textContent = STUDIO_EMAIL;
  details.append(emailLink);
  contactCopy.insertAdjacentElement("afterend", details);
}

const form = document.getElementById("enquiry-form");
if (form) {
  const emailLink = document.createElement("a");
  emailLink.className = "button button-light email-enquiry";
  emailLink.textContent = "Send by email";
  emailLink.href = `mailto:${STUDIO_EMAIL}`;
  emailLink.style.marginTop = "12px";
  emailLink.style.display = "inline-flex";
  form.querySelector("button[type=submit]")?.insertAdjacentElement("afterend", emailLink);

  const buildEnquiry = () => {
    const data = new FormData(form);
    const subject = "New project enquiry — Ghatage's";
    const body = `Name: ${data.get("name") || ""}\nEmail: ${data.get("email") || ""}\nInterested in: ${data.get("interest") || ""}\n\nProject details:\n${data.get("message") || ""}`;
    return { subject, body };
  };

  const updateEmailLink = () => {
    const { subject, body } = buildEnquiry();
    emailLink.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  form.addEventListener("input", updateEmailLink);
  form.addEventListener("change", updateEmailLink);
  updateEmailLink();

  form.addEventListener("submit", event => {
    event.preventDefault();
    const { body } = buildEnquiry();
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}
