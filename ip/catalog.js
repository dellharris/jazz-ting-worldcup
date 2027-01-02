// The Catalog record-store interaction (Dell, 2026-12-23).
// Interaction pattern inspired by LUUP (github.com/kqwellnewtothis/LUUP):
// shelf of spines side-on, tap pulls the record out front-facing with the
// vinyl sliding out. Reimplemented light in vanilla JS/CSS for our static
// pages; no LUUP code copied (repo carries no license file).
//
// Flip inspection (Dell, 2026-12-23) retired 2027-01-01. Dell's call now:
// "I want it to go straight to the catalog details page when you click on
// a record. I want the animation translation to be: the record lifts up
// and comes out the sleeve, and then the details page loads immediately."
// So a tap on a wall record, a crate spine, or the endcap plays one short
// lift — a generic black vinyl disc (grooves + gold label, pure CSS)
// rises up out of the top of the sleeve — and the moment the lift
// completes the browser navigates straight to the record page. No held
// inspection, no flip, no second tap, no overlay to get trapped in.
// Reduced motion (or a modified click) keeps plain native navigation.
(function () {
  var reduced = false;
  try {
    reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) { /* default: animate */ }

  var LIFT_MS = 550; // matches the .lift-vinyl CSS transition
  var lifting = false;

  // Back button / bfcache restore must never resurrect a half-lifted
  // record: strip any lift leftovers and re-arm the tap.
  window.addEventListener("pageshow", function () {
    lifting = false;
    document.querySelectorAll(".lift-vinyl").forEach(function (d) { d.remove(); });
    document.querySelectorAll(".lifting").forEach(function (l) { l.classList.remove("lifting"); });
  });

  function el(tag, cls) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    return n;
  }

  // Route through the persistent-player nav (jt-nav.js) when it is
  // live, so following a record never kills the broadcast; the nav
  // itself falls back to a full load if a swap is impossible.
  function go(href) {
    if (window.jtNavigate) { window.jtNavigate(href); }
    else { window.location.href = href; }
  }

  function liftAndGo(link) {
    if (lifting) return; // one lift at a time; extra taps during it are ignored
    lifting = true;
    var href = link.href;
    try {
      var host = link.querySelector(".sleeve") || link;
      var disc = el("span", "lift-vinyl");
      disc.setAttribute("aria-hidden", "true");
      host.appendChild(disc);
      // Next frame: add the class so the CSS transition runs the lift.
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { link.classList.add("lifting"); });
      });
      setTimeout(function () { go(href); }, LIFT_MS);
    } catch (e) {
      // No animation, no trap: go straight to the record page instead.
      try { go(href); } catch (err) { /* index still usable */ }
    }
  }

  document.querySelectorAll("a.spine, a.wall-rec, a.endcap-rec").forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (reduced || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (!link.href) return; // plain native navigation
      e.preventDefault();
      liftAndGo(link);
    });
  });

  var held = document.querySelector(".held");
  if (held) {
    // Work page escape hatch (Dell 2026-12-23): Esc goes back to The
    // Catalog, same as the X in the Jazz Ting Radio menu bar.
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        try { go("https://radio.dellharris.com/ip/"); } catch (err) { /* menu bar X still there */ }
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
