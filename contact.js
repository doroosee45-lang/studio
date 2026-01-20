document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     FORMULAIRE – VALIDATION
  ========================== */
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      e.stopPropagation();
      form.classList.add("was-validated");
      return;
    }

    // Simulation d’envoi
    alert("✅ Merci ! Votre message a bien été envoyé.\nNous vous répondrons rapidement.");

    form.reset();
    form.classList.remove("was-validated");
    document.getElementById("charCount").textContent = "0/2000";
  });

  /* =========================
     COMPTEUR DE CARACTÈRES
  ========================== */
  const message = document.getElementById("message");
  const charCount = document.getElementById("charCount");
  const maxChars = 2000;

  message.addEventListener("input", () => {
    if (message.value.length > maxChars) {
      message.value = message.value.substring(0, maxChars);
    }
    charCount.textContent = `${message.value.length}/${maxChars}`;
  });

  /* =========================
     CARTE LEAFLET
  ========================== */
  const map = L.map("map").setView([48.8698, 2.3073], 13); // Champs-Élysées

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap"
  }).addTo(map);

  const marker = L.marker([48.8698, 2.3073]).addTo(map);
  marker.bindPopup("<strong>StreamLiveTV</strong><br>Paris, France").openPopup();

  /* =========================
     BOUTON ITINÉRAIRE
  ========================== */
  const directionsBtn = document.getElementById("getDirectionsBtn");

  directionsBtn.addEventListener("click", () => {
    const lat = 48.8698;
    const lng = 2.3073;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, "_blank");
  });

});
