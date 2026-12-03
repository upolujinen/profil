
console.log("Bienvenue dans mon portfolio !");

const bouton = document.querySelector(".btn");

bouton.addEventListener("click", function () {
  console.log("Bienvenue dans mes projets !");
});

/* =========================
   CONTACT FORM
========================= */

const contactForm =
  document.getElementById("contact-form");

const formStatus =
  document.getElementById("form-status");

contactForm.addEventListener("submit", function (event) {

  event.preventDefault();

  const nom =
    document.getElementById("nom").value;

  const email =
    document.getElementById("email").value;

  const message =
    document.getElementById("message").value;

  const sujet =
    "Message depuis mon portfolio";

  const contenu =
    "Nom : " + nom +
    "\nEmail : " + email +
    "\n\nMessage :\n" + message;

  const destinataire =
    "herman.thyph@gmail.com";

  const lien =
    "mailto:" + destinataire +
    "?subject=" + encodeURIComponent(sujet) +
    "&body=" + encodeURIComponent(contenu);

  formStatus.textContent =
    "Ouverture de votre application email...";

  window.location.href = lien;

});

/* =========================
   SCROLL REVEAL
========================= */

const elementsToReveal = document.querySelectorAll(
  "#apropos, #competences, #projets, #contact, " +
  ".project-card, .skill-card, " +
  ".contact-info, #contact-form"
);

elementsToReveal.forEach(function (element) {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
  function (entries, observer) {

    entries.forEach(function (entry) {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);
      }

    });

  },
  {
    threshold: 0.15
  }
);

elementsToReveal.forEach(function (element) {
  revealObserver.observe(element);
});

