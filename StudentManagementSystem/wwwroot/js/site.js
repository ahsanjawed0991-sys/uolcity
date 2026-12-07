/* Small progressive enhancements for the Student Management System. */
(function () {
  "use strict";

  // Auto-dismiss success / warning toasts after 6 seconds.
  document.querySelectorAll("[data-auto-dismiss]").forEach(function (el) {
    window.setTimeout(function () {
      el.style.transition = "opacity .4s ease";
      el.style.opacity = "0";
      window.setTimeout(function () { el.remove(); }, 420);
    }, 6000);
  });

  // Confirm before destructive POST forms.
  document.querySelectorAll("form[data-confirm]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      if (!window.confirm(form.getAttribute("data-confirm"))) {
        event.preventDefault();
      }
    });
  });

  // Highlight the nav link matching the current controller.
  var path = window.location.pathname.split("/").filter(Boolean);
  var controller = (path[0] || "Home").toLowerCase();
  document.querySelectorAll(".app-navbar .nav-link[data-controller]").forEach(function (link) {
    if (link.getAttribute("data-controller").toLowerCase() === controller) {
      link.classList.add("active");
    }
  });
})();
