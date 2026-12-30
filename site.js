(function () {
  var btn = document.querySelector(".menu-btn");
  var nav = document.querySelector(".nav-mobile");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  var key = "erwinado-register";
  var checks = document.querySelectorAll("button.check");
  var count = document.querySelector("[data-count]");
  var state = {};
  try { state = JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) { state = {}; }
  function paint() {
    var n = 0;
    checks.forEach(function (c) {
      var on = !!state[c.getAttribute("data-id")];
      c.setAttribute("aria-pressed", on ? "true" : "false");
      if (on) n += 1;
    });
    if (count) count.textContent = n + " of " + checks.length + " gathered";
  }
  checks.forEach(function (c) {
    c.addEventListener("click", function () {
      var id = c.getAttribute("data-id");
      state[id] = !state[id];
      try { localStorage.setItem(key, JSON.stringify(state)); } catch (e) {}
      paint();
    });
  });
  paint();

  var topicEl = document.getElementById("topic");
  if (topicEl) {
    var matter = "";
    try { matter = new URLSearchParams(window.location.search).get("matter") || ""; } catch (e) { matter = ""; }
    if (matter === "brief" || matter === "pack" || matter === "nda" || matter === "other") {
      topicEl.value = matter;
    }
  }

  var form = document.getElementById("inquiry");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("name").value;
      var email = document.getElementById("email").value;
      var topic = topicEl ? topicEl.options[topicEl.selectedIndex].text : "";
      var message = document.getElementById("message").value;
      var body = "Name: " + name + "\nEmail: " + email +
        (topic ? "\nTopic: " + topic : "") + "\n\n" + message;
      var note = document.querySelector("[data-sent]");
      if (note) note.hidden = false;
      window.location.href = "mailto:jordanmaldonado376@gmail.com?subject=" +
        encodeURIComponent("Erwinado — " + name) + "&body=" + encodeURIComponent(body);
    });
  }
})();
