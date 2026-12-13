// 1) Les elements yodhhrou wa9t ta3mel scroll
const elements = document.querySelectorAll(".reveal");

function showElements() {
  elements.forEach(function (element) {
    // ken l'element wsel lel ecran
    if (element.getBoundingClientRect().top < window.innerHeight - 80) {
      element.classList.add("show");

      // 2) les barres mta3 skills yet3abbaw
      element.querySelectorAll(".bar div").forEach(function (bar) {
        bar.style.width = bar.dataset.width;
      });
    }
  });
}

window.addEventListener("scroll", showElements);
showElements();

// 3) Formulaire: yhel l'application email
document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault(); // bech la page ma tet3awedch

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;

  const body = message + "\n\n" + name + " - " + email;

  window.location.href = "mailto:ghanmitayssir2@gmail.com?subject=" +
    encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
});
