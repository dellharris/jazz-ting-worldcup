// The Catalog record-store interaction (Dell, 2026-12-23).
// Interaction pattern inspired by LUUP (github.com/kqwellnewtothis/LUUP):
// shelf of spines side-on, tap pulls the record out front-facing with the
// vinyl sliding out. Reimplemented light in vanilla JS/CSS for our static
// pages; no LUUP code copied (repo carries no license file).
//
// Flip inspection (Dell, 2026-12-23: tapping a record showed an inspection
// view but "nothing leading to the actual page to get the info... there's
// gotta be an intuitive flip that you do on the vinyl when you're
// inspecting it"): the pull-out is now a held inspection view that stays
// until Dell chooses. Swipe/drag horizontally on the sleeve, double-tap
// it, press F, or tap "Flip it over ↻" and the sleeve flips 3D to its
// back cover — title/artist/year + a big "Open the record →" button to
// the work page (CDJ + details). Flip again to return to the front. A
// plain "Open record page →" button is also visible on the front view,
// so nobody has to discover the gesture.
//
// No-trap rules kept from bb9bad3 (Dell: "Once you tap a spine, I can't
// get out of there. It breaks it."): ✕ button, Esc, and backdrop tap all
// exit and restore the index; pageshow cleans up bfcache restores; one
// inspection at a time; if building the overlay fails we navigate
// straight to the record page instead; and a watchdog auto-dismisses the
// overlay if an "Open" navigation was blocked (e.g. in-app preview
// webview), handing the index back rather than trapping anyone.
(function () {
  var reduced = false;
  try {
    reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) { /* default: animate */ }

  var WATCHDOG_MS = 2200; // still here after Open? navigation was blocked
  var FLIP_DRAG_PX = 42;  // horizontal drag distance that flips the sleeve

  var active = null; // {stage, link, timers:[], done:bool, flipped:bool}

  function cleanup(state) {
    if (!state || state.done) return;
    state.done = true;
    state.timers.forEach(clearTimeout);
    document.removeEventListener("keydown", state.onKey, true);
    if (state.stage && state.stage.parentNode) state.stage.parentNode.removeChild(state.stage);
    document.body.classList.remove("pull-open");
    if (state.link) {
      state.link.classList.remove("pulling");
      try { state.link.focus({ preventScroll: true }); } catch (e) { /* fine */ }
    }
    if (active === state) active = null;
  }

  function dismissAll() { if (active) cleanup(active); }

  // Back button / bfcache restore must never resurrect a stuck overlay.
  window.addEventListener("pageshow", function () {
    dismissAll();
    document.querySelectorAll(".pull-stage").forEach(function (s) { s.remove(); });
    document.querySelectorAll(".pulling").forEach(function (l) { l.classList.remove("pulling"); });
    document.body.classList.remove("pull-open");
  });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function inspect(link, cover, accent, meta) {
    dismissAll(); // one inspection at a time; a second tap resets cleanly
    var href = link.href;
    var state = { stage: null, link: link, timers: [], done: false, onKey: null, flipped: false };
    active = state;

    try {
      var stage = el("div", "pull-stage");
      stage.setAttribute("role", "dialog");
      stage.setAttribute("aria-modal", "true");
      stage.setAttribute("aria-label",
        "Inspecting " + meta.title + " by " + meta.artist +
        ". Flip the sleeve over, or open the record page. Press Escape to go back.");
      if (accent) stage.style.setProperty("--pull-accent", accent);

      var rec = el("div", "pull-rec");
      var vinyl = el("div", "pull-vinyl");
      vinyl.setAttribute("aria-hidden", "true");
      var flip = el("div", "pull-flip");

      var front = el("div", "pull-face pull-front");
      var img = document.createElement("img");
      img.src = cover;
      img.alt = meta.title + " cover art";
      front.appendChild(img);

      var back = el("div", "pull-face pull-back");
      back.appendChild(el("p", "pb-eyebrow", "The Catalog · Jazz Ting Radio"));
      back.appendChild(el("h2", null, meta.title));
      back.appendChild(el("p", "pb-meta",
        meta.artist + (meta.year ? " · " + meta.year : "")));
      var openBig = el("a", "pull-open-big pull-open-link", "Open the record →");
      openBig.href = href;
      back.appendChild(openBig);
      back.appendChild(el("p", "pb-meta", "CDJ, story and credits on the record page."));

      flip.appendChild(front);
      flip.appendChild(back);
      rec.appendChild(vinyl);
      rec.appendChild(flip);

      var controls = el("div", "pull-controls");
      var flipBtn = el("button", "pull-btn pull-flip-btn", "Flip it over ↻");
      flipBtn.type = "button";
      flipBtn.setAttribute("aria-pressed", "false");
      var openBtn = el("a", "pull-btn pull-open-btn pull-open-link", "Open record page →");
      openBtn.href = href;
      controls.appendChild(flipBtn);
      controls.appendChild(openBtn);

      var hint = el("p", "pull-hint", "Swipe or double-tap the sleeve to flip it over.");
      var close = el("button", "pull-close", "×");
      close.type = "button";
      close.setAttribute("aria-label", "Close — back to The Catalog");

      stage.appendChild(rec);
      stage.appendChild(controls);
      stage.appendChild(hint);
      stage.appendChild(close);
      document.body.appendChild(stage);
      document.body.classList.add("pull-open");
      state.stage = stage;

      back.setAttribute("aria-hidden", "true");
      openBig.tabIndex = -1;
      function setFlip(flipped) {
        state.flipped = flipped;
        flip.style.transition = "";
        flip.style.transform = "";
        flip.classList.toggle("flipped", flipped);
        front.setAttribute("aria-hidden", flipped ? "true" : "false");
        back.setAttribute("aria-hidden", flipped ? "false" : "true");
        openBig.tabIndex = flipped ? 0 : -1;
        flipBtn.textContent = flipped ? "Flip back ↻" : "Flip it over ↻";
        flipBtn.setAttribute("aria-pressed", flipped ? "true" : "false");
        hint.textContent = flipped
          ? "That's the back cover — open the record, or flip back."
          : "Swipe or double-tap the sleeve to flip it over.";
      }
      function toggleFlip() { setFlip(!state.flipped); }

      // Exits: ✕, backdrop tap, Esc. Taps on the sleeve/controls never
      // fall through to the backdrop.
      close.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation(); cleanup(state);
      });
      stage.addEventListener("click", function (e) {
        if (e.target === stage) cleanup(state);
      });
      state.onKey = function (e) {
        if (e.key === "Escape") { e.preventDefault(); cleanup(state); }
        else if (e.key === "f" || e.key === "F") { toggleFlip(); }
      };
      document.addEventListener("keydown", state.onKey, true);

      flipBtn.addEventListener("click", function (e) {
        e.stopPropagation(); toggleFlip();
      });

      // Open links navigate natively. Watchdog: if we're still on this
      // page well after the tap, navigation was blocked (preview
      // webview) — dismiss the overlay and hand the index back.
      [openBtn, openBig].forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.stopPropagation();
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
          state.timers.push(setTimeout(function () { cleanup(state); }, WATCHDOG_MS));
        });
      });

      // Flip gestures on the sleeve: horizontal swipe/drag (with the
      // sleeve following the drag) and double-tap.
      var drag = null, suppressNextClick = false, lastTap = 0;
      rec.addEventListener("pointerdown", function (e) {
        // Never hijack taps on the back cover's Open button/link.
        if (e.target.closest && e.target.closest("a,button")) return;
        drag = { id: e.pointerId, x: e.clientX, dx: 0 };
        try { rec.setPointerCapture(e.pointerId); } catch (err) { /* fine */ }
      });
      rec.addEventListener("pointermove", function (e) {
        if (!drag || e.pointerId !== drag.id) return;
        drag.dx = e.clientX - drag.x;
        if (Math.abs(drag.dx) > 6) {
          var base = state.flipped ? 180 : 0;
          var deg = base + Math.max(-180, Math.min(180, drag.dx * 0.45));
          flip.style.transition = "none";
          flip.style.transform = "rotateY(" + deg + "deg)";
        }
      });
      function endDrag(e) {
        if (!drag || e.pointerId !== drag.id) return;
        var dx = drag.dx;
        drag = null;
        if (Math.abs(dx) > 6) suppressNextClick = true; // eat the drag's ghost click only
        if (Math.abs(dx) >= FLIP_DRAG_PX) toggleFlip();
        else setFlip(state.flipped); // snap back
      }
      rec.addEventListener("pointerup", endDrag);
      rec.addEventListener("pointercancel", endDrag);
      rec.addEventListener("click", function (e) {
        e.stopPropagation();
        if (suppressNextClick) { suppressNextClick = false; return; }
        var now = Date.now();
        if (now - lastTap < 350) { lastTap = 0; toggleFlip(); }
        else lastTap = now;
      });

      // Entrance: pull out from where the spine/sleeve sits on the page.
      var from = (link.querySelector(".sleeve") || link).getBoundingClientRect();
      var size = Math.min(window.innerWidth * 0.74, 420);
      var dx = from.left + from.width / 2 - window.innerWidth / 2;
      var dy = from.top + from.height / 2 - window.innerHeight / 2;
      var sx = Math.max(from.width / size, 0.08);
      var sy = Math.max(from.height / size, 0.3);
      rec.style.transform =
        "translate(" + dx + "px," + dy + "px) scale(" + sx + "," + sy + ") rotateY(68deg)";
      link.classList.add("pulling");
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          if (state.done) return;
          stage.classList.add("go");
          rec.style.transform = "translate(0,0) scale(1,1) rotateY(0deg) rotate(-1.4deg)";
          try { flipBtn.focus({ preventScroll: true }); } catch (e) { /* fine */ }
        });
      });
    } catch (e) {
      // No overlay, no trap: go straight to the record page instead.
      cleanup(state);
      try { window.location.href = href; } catch (err) { /* index still usable */ }
    }
  }

  document.querySelectorAll("a.spine, a.wall-rec").forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (reduced || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      var img = link.querySelector("img");
      var cover = link.dataset.cover || (img && img.src);
      if (!cover || !link.href) return; // plain native navigation
      e.preventDefault();
      inspect(link, cover, link.dataset.accent, {
        title: link.dataset.title || "Untitled",
        artist: link.dataset.artist || "Dell Harris",
        year: link.dataset.year || ""
      });
    });
  });

  var held = document.querySelector(".held");
  if (held) {
    // Work page escape hatch (Dell 2026-12-23): Esc goes back to The
    // Catalog, same as the ✕ in the Jazz Ting Radio menu bar.
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !active) {
        try { window.location.href = "https://radio.dellharris.com/ip/"; } catch (err) { /* menu bar ✕ still there */ }
      }
    });
    var toggle = function () {
      // Play/pause only — never intercept navigation or back. Any CDJ
      // error is swallowed so the sleeve tap can't break the page.
      try {
        held.classList.toggle("out");
        var unit = document.getElementById("cdj");
        if (unit && unit.dataset.preview && typeof cdjToggle === "function") {
          cdjToggle();
          held.classList.toggle("playing", unit.classList.contains("playing"));
          if (unit.classList.contains("playing")) held.classList.add("out");
        }
      } catch (e) { /* sleeve still toggled; page stays usable */ }
    };
    held.addEventListener("click", toggle);
    held.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
  }
})();
