// Jazz Ting Radio — persistent-player in-page navigation (Dell, 2027-01-01).
//
// The problem this solves: every page used to rebuild the player from
// scratch, so the broadcast died on every click. Now, on pages that
// carry the catalog player block, same-site clicks swap the page
// content in place — the player bar, the SoundCloud widget iframe, the
// queue sheet and the LISTEN LIVE pill are never reloaded, never
// removed, and never moved (moving an iframe reloads it — verified in
// Chromium), so the music keeps playing while Dell moves around.
//
// How it works:
//   * The player block is a contiguous tail of <body> that starts at
//     #jt-live. A swap replaces only the body children BEFORE it with
//     the fetched page's pre-player children. The tail is untouched.
//   * Scripts inside the swapped region are re-created so they run
//     (hero video assembly, catalog.js lift, cdj.js, page widgets);
//     the player script itself lives in the tail and never re-runs.
//     The fetched page's reveal/send script (it ships inside the
//     player block) is extracted and re-run for the new content.
//   * Head identity follows the page: title, description, canonical,
//     og/twitter metas, JSON-LD, page styles and the cdj stylesheet.
//   * History: pushState on forward nav, scroll saved per URL and
//     restored on popstate. Any fetch/parse/family failure falls back
//     to a normal full navigation — the user is never trapped.
//
// Families: a swap only happens when the destination carries the same
// player family as the current page. The catalog family is the block
// above (#jt-sc + .jt-player + #jtq). The homepage is a different
// family on purpose: its broadcast widget is the visible in-page
// radio embed, nested inside a content section, so its nodes cannot
// survive a content swap unmoved — the engine stays inert there
// (native navigation, exactly as before) until the homepage player is
// restructured into a persistent tail block. The /player/ console is
// likewise its own surface and always loads fully.
(function () {
  "use strict";
  if (window.__jtNav) return;
  window.__jtNav = true;

  function familyOf(doc) {
    if (doc.querySelector("#jt-sc") && doc.querySelector(".jt-player") && doc.querySelector("#jtq")) return "catalog";
    if (doc.querySelector("#scRadioPlayer") && doc.querySelector(".player-bar")) return "home";
    return null;
  }

  if (familyOf(document) !== "catalog") return;

  var cache = {};   // url -> fetched HTML string (server copy, pristine)
  var scrolls = {}; // url -> scrollY when last left
  var busy = false;
  var currentUrl = location.href;

  function getHtml(url) {
    if (Object.prototype.hasOwnProperty.call(cache, url)) return Promise.resolve(cache[url]);
    return fetch(url, { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) return null;
      var ct = r.headers.get("content-type") || "";
      if (ct.indexOf("text/html") === -1) return null;
      return r.text();
    }).then(function (t) {
      if (t) cache[url] = t;
      return t;
    }).catch(function () { return null; });
  }

  function headKey(el) {
    return el.tagName + "|" + (el.getAttribute("name") || el.getAttribute("property") ||
      el.getAttribute("rel") || el.getAttribute("type") || "");
  }

  var HEAD_SYNC = "meta[name='description'],link[rel='canonical'],meta[property^='og:']," +
    "meta[name^='twitter:'],script[type='application/ld+json']";

  function syncHead(nd, targetUrl) {
    document.title = nd.title;
    // Identity metas / canonical / JSON-LD.
    var seen = {};
    Array.prototype.forEach.call(nd.head.querySelectorAll(HEAD_SYNC), function (el) {
      var k = headKey(el);
      seen[k] = true;
      var cur = null;
      Array.prototype.forEach.call(document.head.querySelectorAll(HEAD_SYNC), function (c) {
        if (!cur && headKey(c) === k) cur = c;
      });
      var clone = document.importNode(el, true);
      if (cur) cur.parentNode.replaceChild(clone, cur);
      else document.head.appendChild(clone);
    });
    Array.prototype.slice.call(document.head.querySelectorAll(HEAD_SYNC)).forEach(function (c) {
      if (!seen[headKey(c)]) c.parentNode.removeChild(c);
    });
    // Page <style>: catalog pages carry exactly one; retitle its text
    // in place (per-page palette vars live there).
    var nStyle = nd.head.querySelector("style");
    var cStyle = document.head.querySelector("style");
    if (nStyle && cStyle) cStyle.textContent = nStyle.textContent;
    else if (nStyle && !cStyle) document.head.appendChild(document.importNode(nStyle, true));
    // Stylesheet links: keep the common set, add/remove page-specific
    // ones (cdj.css) by resolved URL.
    function resolvedSet(root) {
      var s = {};
      Array.prototype.forEach.call(root.querySelectorAll("link[rel='stylesheet']"), function (l) {
        try { s[new URL(l.getAttribute("href"), targetUrl).href] = l; } catch (e) { /* ignore */ }
      });
      return s;
    }
    var want = resolvedSet(nd.head);
    var have = {};
    Array.prototype.forEach.call(document.head.querySelectorAll("link[rel='stylesheet']"), function (l) {
      try { have[l.href] = l; } catch (e) { /* ignore */ }
    });
    Object.keys(want).forEach(function (u) {
      if (!have[u]) {
        var nl = document.createElement("link");
        nl.rel = "stylesheet";
        nl.href = u;
        document.head.appendChild(nl);
      }
    });
    Object.keys(have).forEach(function (u) {
      if (!want[u]) have[u].parentNode.removeChild(have[u]);
    });
  }

  function makeScript(old, base) {
    var s = document.createElement("script");
    for (var i = 0; i < old.attributes.length; i++) {
      var a = old.attributes[i];
      if (a.name !== "src") s.setAttribute(a.name, a.value);
    }
    var src = old.getAttribute("src");
    if (src) {
      try { s.src = new URL(src, base).href; } catch (e) { s.src = src; }
      s.async = false; // run in document order, like the deferred originals
    } else {
      s.textContent = old.textContent;
    }
    return s;
  }

  function swapBody(nd, targetUrl) {
    var anchor = document.getElementById("jt-live");
    var nAnchor = nd.getElementById("jt-live");
    if (!anchor || !nAnchor || !anchor.parentNode) return false;

    // The fetched page's reveal/send script ships inside its player
    // block; pull it out so the new content gets its behavior.
    var reveal = null;
    Array.prototype.forEach.call(nd.querySelectorAll("script"), function (s) {
      if (!s.getAttribute("src") && s.textContent.indexOf("send-btn") > -1) reveal = s;
    });

    // Collect the fetched pre-player children.
    var frag = document.createDocumentFragment();
    var c = nd.body.firstChild;
    while (c && c !== nAnchor) {
      var nxt = c.nextSibling;
      frag.appendChild(c);
      c = nxt;
    }
    // Re-create the swapped region's scripts so they execute.
    Array.prototype.slice.call(frag.querySelectorAll("script")).forEach(function (s) {
      s.parentNode.replaceChild(makeScript(s, targetUrl), s);
    });

    // Replace the current pre-player children. The player tail —
    // #jt-live, .jt-player, #jtq and every script after them — is
    // never removed, moved or re-created.
    while (anchor.previousSibling) anchor.parentNode.removeChild(anchor.previousSibling);
    anchor.parentNode.insertBefore(frag, anchor);

    if (reveal) document.body.appendChild(makeScript(reveal, targetUrl));
    return true;
  }

  function navigate(url, opts) {
    opts = opts || {};
    var target;
    try { target = new URL(url, location.href); } catch (e) { return Promise.resolve(false); }
    if (target.origin !== location.origin) { location.href = target.href; return Promise.resolve(false); }
    if (busy) return Promise.resolve(false);
    if (target.href === currentUrl && opts.push !== false) return Promise.resolve(true);
    busy = true;
    scrolls[currentUrl] = window.scrollY || window.pageYOffset || 0;
    return getHtml(target.href).then(function (html) {
      if (!html) throw new Error("fetch");
      var nd = new DOMParser().parseFromString(html, "text/html");
      if (familyOf(nd) !== "catalog" || !nd.getElementById("jt-live")) throw new Error("family");
      if (opts.push !== false) history.pushState({ jt: 1 }, "", target.href);
      currentUrl = target.href;
      syncHead(nd, target.href);
      if (!swapBody(nd, target.href)) throw new Error("swap");
      if (typeof opts.scroll === "number") window.scrollTo(0, opts.scroll);
      else if (target.hash) {
        var t = null;
        try { t = document.querySelector(target.hash); } catch (e) { /* bad selector */ }
        if (t) t.scrollIntoView();
        else window.scrollTo(0, 0);
      } else window.scrollTo(0, 0);
      try { document.dispatchEvent(new CustomEvent("jt:swap", { detail: { url: target.href } })); } catch (e) { /* older browser */ }
      busy = false;
      return true;
    }).catch(function () {
      busy = false;
      location.href = target.href; // never trap the user
      return false;
    });
  }

  window.jtNavigate = navigate;

  document.addEventListener("click", function (e) {
    if (e.defaultPrevented) return; // catalog.js lift already owns record taps
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = (e.target && e.target.closest) ? e.target.closest("a[href]") : null;
    if (!a) return;
    if (a.target && a.target !== "_self") return;
    if (a.hasAttribute("download")) return;
    if (a.getAttribute("data-jt-nav") === "off") return;
    var raw = a.getAttribute("href");
    if (!raw || raw.charAt(0) === "#") return;
    var u;
    try { u = new URL(a.href); } catch (err) { return; }
    if (u.origin !== location.origin) return;
    if (u.protocol !== "http:" && u.protocol !== "https:") return;
    if (u.pathname === location.pathname && u.search === location.search) return; // hash-only
    if (u.pathname.indexOf("/player/") === 0 || u.pathname.indexOf("/dashboard") === 0) return;
    e.preventDefault();
    navigate(u.href);
  });

  window.addEventListener("popstate", function () {
    if (location.href === currentUrl) return;
    var y = Object.prototype.hasOwnProperty.call(scrolls, location.href) ? scrolls[location.href] : 0;
    navigate(location.href, { push: false, scroll: y });
  });
})();
