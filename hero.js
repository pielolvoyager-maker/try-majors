/* Tryversity v4: motion level (window.TryMotion) and landing hero behaviour. Owned by the hero lane. Loads before app.js. */
(function () {
  "use strict";
  var KEY = "try.motion", LEVELS = ["full", "calm", "off"], root = document.documentElement;
  var mq = null;
  try { mq = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : null; } catch (e) { mq = null; }
  function saved() { try { var v = sessionStorage.getItem(KEY); return LEVELS.indexOf(v) >= 0 ? v : null; } catch (e) { return null; } }
  function osReduced() { return !!(mq && mq.matches); }
  var cur = saved() || (osReduced() ? "calm" : "full");
  root.dataset.motion = cur;

  function apply(level, store) {
    if (LEVELS.indexOf(level) < 0) return;
    var changed = level !== cur;
    cur = level;
    if (store) { try { sessionStorage.setItem(KEY, level); } catch (e) { /* storage blocked: the choice lasts for this page */ } }
    root.dataset.motion = level;
    sync();
    if (changed) { try { window.dispatchEvent(new Event("trymotion")); } catch (e) { /* very old browser */ } }
  }
  window.TryMotion = {
    level: function () { return cur; },
    set: function (level) { chosen = true; apply(level, true); hidePrompt(); },
  };
  var chosen = !!saved();
  // the OS setting changes while nothing is saved: follow it
  if (mq) {
    var onOs = function () { if (!chosen && !saved()) { apply(osReduced() ? "calm" : "full", false); showPrompt(); } };
    if (mq.addEventListener) mq.addEventListener("change", onOs); else if (mq.addListener) mq.addListener(onOs);
  }

  /* ===== The header control: Motion, Full, Calm, Off (a radio group: Tab in, arrows move, Space or Enter picks) ===== */
  var ctl = document.getElementById("motionCtl");
  function radios() { return ctl ? Array.prototype.slice.call(ctl.querySelectorAll("[data-mlevel]")) : []; }
  function sync() {
    radios().forEach(function (b) {
      var on = b.getAttribute("data-mlevel") === cur;
      b.setAttribute("aria-checked", String(on));
      b.tabIndex = on ? 0 : -1;
    });
  }
  if (ctl) {
    ctl.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-mlevel]");
      if (b) window.TryMotion.set(b.getAttribute("data-mlevel"));
    });
    ctl.addEventListener("keydown", function (e) {
      var list = radios(), i = list.indexOf(document.activeElement);
      if (i < 0) return;
      var k = e.key, j = -1;
      if (k === "ArrowRight" || k === "ArrowDown") j = (i + 1) % list.length;
      else if (k === "ArrowLeft" || k === "ArrowUp") j = (i - 1 + list.length) % list.length;
      else if (k === "Home") j = 0;
      else if (k === "End") j = list.length - 1;
      if (j < 0) return;
      e.preventDefault();
      list[j].focus();
      window.TryMotion.set(list[j].getAttribute("data-mlevel"));
    });
  }
  sync();

  /* ===== The prompt on the hero, only when the OS asks for less motion and nothing is saved ===== */
  var prompt = document.getElementById("motionPrompt");
  function hidePrompt() { if (prompt) prompt.hidden = true; }
  function showPrompt() { if (prompt) prompt.hidden = !(osReduced() && !chosen && cur !== "full"); }
  if (prompt) {
    var full = document.getElementById("motionFull"), keep = document.getElementById("motionKeep");
    if (full) full.addEventListener("click", function () {
      window.TryMotion.set("full");
      var b = radios().filter(function (x) { return x.getAttribute("data-mlevel") === "full"; })[0];
      if (b) b.focus();
    });
    if (keep) keep.addEventListener("click", function () {
      window.TryMotion.set(cur);
      var f = document.getElementById("find");
      if (f) f.focus({ preventScroll: true });
    });
    showPrompt();
  }

  /* ===== The hero fills the screen under the header: keep its height in a CSS variable ===== */
  var bar = document.querySelector(".topbar");
  function measure() { if (bar) root.style.setProperty("--tb", bar.offsetHeight + "px"); }
  measure();
  if (bar && window.ResizeObserver) { try { new ResizeObserver(measure).observe(bar); } catch (e) { addEventListener("resize", measure); } }
  else addEventListener("resize", measure);

  /* ===== "How it works" scrolls smoothly unless motion is off ===== */
  var how = document.querySelector(".howlink");
  if (how) how.addEventListener("click", function (e) {
    var t = document.getElementById("how"); if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: cur === "full" ? "smooth" : "auto", block: "start" });
    var h = document.getElementById("howTitle");
    if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  });
})();
