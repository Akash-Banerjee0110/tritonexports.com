// Triton Exports — small site script

// ===== SETTINGS (edit these two lines) =====
// 1. The email address quote requests should go to.
var CONTACT_EMAIL = "kailin@tritonexports.com";
// 2. Optional: a free Formspree form ID (https://formspree.io) so quotes arrive
//    by email without opening the visitor's mail app. Leave "" to skip.
var FORMSPREE_ID = "";
// ============================================

// Mobile menu
var toggle = document.querySelector(".nav-toggle");
var nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

// Footer year
document.querySelectorAll("[data-year]").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

// Email links
document.querySelectorAll("[data-email]").forEach(function (el) {
  el.textContent = CONTACT_EMAIL;
  el.href = "mailto:" + CONTACT_EMAIL;
});

// Quote form
var form = document.getElementById("quote-form");
if (form) {
  var status = document.getElementById("form-status");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = new FormData(form);

    if (FORMSPREE_ID) {
      fetch("https://formspree.io/f/" + FORMSPREE_ID, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }
      })
        .then(function (res) {
          if (!res.ok) throw new Error();
          form.reset();
          showStatus("Thank you. We received your request and will be in touch with a quote soon.");
        })
        .catch(function () {
          showStatus("Something went wrong. Please email us at " + CONTACT_EMAIL + ".");
        });
      return;
    }

    // No form service set up: open the visitor's email app with the details filled in.
    var lines = [];
    data.forEach(function (value, key) {
      if (value) lines.push(key + ": " + value);
    });
    var subject = "Quote request from " + (data.get("Business") || data.get("Name") || "website");
    window.location.href =
      "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n"));
    showStatus("Your email app should open with your request filled in. Just press send.");
  });

  function showStatus(msg) {
    status.textContent = msg;
    status.classList.remove("hidden");
  }
}
