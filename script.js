const logoStylesheet = document.createElement("link");
logoStylesheet.rel = "stylesheet";
logoStylesheet.href = "logo.css";
document.head.append(logoStylesheet);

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
    const name = data.get("name") || "";
    const email = data.get("email") || "";
    const interest = data.get("interest") || "";
    const message = data.get("message") || "";

    const subject = "New project enquiry — Vijaysinh Architects";
    const body = `Name: ${name}\nEmail: ${email}\nInterested in: ${interest}\n\nProject details:\n${message}`;

    const whatsappText = `Hello Vijaysinh Architects,\n\nName: ${name}\nEmail: ${email}\nInterested in: ${interest}\n\nProject details:\n${message}`;

    const modal = document.createElement("div");
    modal.className = "enquiry-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Choose enquiry method");
    modal.innerHTML = `
      <div class="enquiry-modal-card">
        <button class="enquiry-modal-close" type="button" aria-label="Close">×</button>
        <p class="eyebrow">YOUR ENQUIRY IS READY</p>
        <h3>How would you like to send it?</h3>
        <p class="enquiry-modal-copy">Choose WhatsApp for the quickest response, or email for a detailed conversation.</p>
        <div class="enquiry-actions">
          <a class="enquiry-action whatsapp-action" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}" target="_blank" rel="noopener">
            <span>Send on WhatsApp</span><strong>Fastest response ↗</strong>
          </a>
          <a class="enquiry-action email-action" href="mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}">
            <span>Send by Email</span><strong>Detailed enquiry ↗</strong>
          </a>
        </div>
      </div>
    `;

    document.body.append(modal);

    const closeModal = () => {
      modal.remove();
      form.reset();
    };

    modal.querySelector(".enquiry-modal-close").addEventListener("click", closeModal);
    modal.addEventListener("click", event => {
      if (event.target === modal) closeModal();
    });

    modal.querySelectorAll(".enquiry-action").forEach(link => {
      link.addEventListener("click", () => {
        setTimeout(closeModal, 250);
      });
    });
  });
}
