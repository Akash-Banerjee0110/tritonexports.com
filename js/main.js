// Triton Exports — small site script

// ===== SETTINGS =====
// 1. The email address quote requests should go to.
var CONTACT_EMAIL = "kailin@tritonexports.com";
// 2. The Formspree form ID (formspree.io). Quote requests are emailed to the
//    Formspree account's email address.
var FORMSPREE_ID = "mpprwlzb";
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
  var button = form.querySelector("button[type=submit]");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var subject = "Quote request: " + (data.get("Business") || data.get("Name") || "website");
    data.append("_subject", subject);
    data.append("_replyto", data.get("Email") || "");

    if (!FORMSPREE_ID) return openEmailApp(data, subject);

    button.disabled = true;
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
        // Backup so no request is lost: open the visitor's email app with everything filled in.
        openEmailApp(data, subject);
      })
      .then(function () { button.disabled = false; });
  });

  function openEmailApp(data, subject) {
    var lines = [];
    data.forEach(function (value, key) {
      if (value && key.charAt(0) !== "_") lines.push(key + ": " + value);
    });
    window.location.href =
      "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n"));
    showStatus("Your email app should open with your request filled in. Just press send, or email us at " + CONTACT_EMAIL + ".");
  }

  function showStatus(msg) {
    status.textContent = msg;
    status.classList.remove("hidden");
  }
}
