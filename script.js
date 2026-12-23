/* ==========================================================
   IVORY BLOOM — Wedding Website Bundle
   Edit the CONFIG block below, then you're done.
   ========================================================== */

const CONFIG = {
  // Wedding date and time (YYYY-MM-DDTHH:MM:SS) — used by the countdown and "Add to calendar"
  weddingDate: "2027-06-12T16:00:00",
  eventTitle: "Amelia & Noah's Wedding",
  eventLocation: "The Willow Garden Estate, 24 Lakeview Road",

  // RSVP form: paste your Formspree (or similar) endpoint here, e.g. "https://formspree.io/f/xxxxxx"
  // Leave empty to run in demo mode (the form shows the thank-you message but sends nothing).
  formEndpoint: "",

  // Default theme: "ivory" | "blush" | "midnight"
  defaultTheme: "ivory",

  // Set to false to hide the color-theme dots from your guests' view
  showThemeSwitcher: true,
};

/* ---------- THEME ---------- */
function applyTheme(name) {
  if (name === "ivory") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", name);
  document.querySelectorAll(".theme-switch button").forEach(b =>
    b.classList.toggle("on", b.dataset.theme === name));
  try { localStorage.setItem("ib-theme", name); } catch (e) {}
}

(function initTheme() {
  let saved = CONFIG.defaultTheme;
  try { saved = localStorage.getItem("ib-theme") || saved; } catch (e) {}
  applyTheme(saved);
})();

document.addEventListener("DOMContentLoaded", () => {
  /* Theme switcher dots */
  const sw = document.querySelector("[data-theme-switch]");
  if (sw) {
    if (!CONFIG.showThemeSwitcher) { sw.remove(); }
    else {
      const themes = [
        ["ivory", "#7d8f69"],
        ["blush", "#c98a8f"],
        ["midnight", "#1c1f2b"],
      ];
      sw.className = "theme-switch";
      sw.innerHTML = themes.map(([n, c]) =>
        `<button type="button" data-theme="${n}" aria-label="${n} theme" title="${n}" style="background:${c}"></button>`
      ).join("");
      sw.querySelectorAll("button").forEach(b =>
        b.addEventListener("click", () => applyTheme(b.dataset.theme)));
      let cur = CONFIG.defaultTheme;
      try { cur = localStorage.getItem("ib-theme") || cur; } catch (e) {}
      applyTheme(cur);
    }
  }

  /* Mobile menu */
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav ul");
  if (toggle && menu) {
    toggle.addEventListener("click", () => menu.classList.toggle("open"));
    menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
  }

  /* Countdown */
  const cd = document.getElementById("countdown");
  if (cd) {
    const target = new Date(CONFIG.weddingDate).getTime();
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = String(v).padStart(2, "0"); };
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      set("cd-days", Math.floor(diff / 864e5));
      set("cd-hours", Math.floor(diff % 864e5 / 36e5));
      set("cd-mins", Math.floor(diff % 36e5 / 6e4));
      set("cd-secs", Math.floor(diff % 6e4 / 1e3));
    };
    tick();
    setInterval(tick, 1000);
  }

  /* RSVP forms (works on index.html and rsvp.html) */
  document.querySelectorAll(".rsvp-box").forEach(box => {
    const form = box.querySelector("form");
    if (!form) return;
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const btn = form.querySelector("button[type=submit]");
      const label = btn.textContent;
      btn.disabled = true; btn.textContent = "Sending…";
      const data = Object.fromEntries(new FormData(form).entries());
      try {
        if (CONFIG.formEndpoint) {
          const res = await fetch(CONFIG.formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify(data),
          });
          if (!res.ok) throw new Error("Request failed");
        } else {
          await new Promise(r => setTimeout(r, 600)); // demo mode
        }
        const attending = data.attending === "yes";
        const t = box.querySelector(".thanks");
        t.querySelector("h3").textContent = attending ? "We can't wait to see you!" : "You'll be missed";
        t.querySelector("p").textContent = attending
          ? "Thank you for your RSVP. More details will follow soon."
          : "Thank you for letting us know. We'll be thinking of you on the day.";
        box.classList.add("sent");
      } catch (err) {
        btn.disabled = false; btn.textContent = label;
        alert("Sorry, something went wrong. Please try again.");
      }
    });
  });

  /* Add to calendar (.ics) */
  document.querySelectorAll("[data-add-to-calendar]").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      const start = new Date(CONFIG.weddingDate);
      const end = new Date(start.getTime() + 8 * 36e5);
      const fmt = d => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      const ics = [
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ivory Bloom//Wedding//EN",
        "BEGIN:VEVENT",
        "UID:" + Date.now() + "@ivorybloom",
        "DTSTAMP:" + fmt(new Date()),
        "DTSTART:" + fmt(start), "DTEND:" + fmt(end),
        "SUMMARY:" + CONFIG.eventTitle,
        "LOCATION:" + CONFIG.eventLocation,
        "END:VEVENT", "END:VCALENDAR",
      ].join("\r\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
      a.download = "wedding.ics";
      a.click();
      URL.revokeObjectURL(a.href);
    });
  });
});
