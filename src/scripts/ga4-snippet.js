// Google Analytics 4, kept light. This is the body of the inline script that
// src/components/Analytics.astro puts on each page when a measurement ID is set;
// it runs with two values given to it: id (the "G-..." ID) and hosts (the live
// site's hostnames). Plain ES5-style JavaScript on purpose: it is not bundled.
if (hosts.indexOf(location.hostname) !== -1) {
  var w = window, d = document;
  w.dataLayer = w.dataLayer || [];
  var gtag = (w.gtag = function () { w.dataLayer.push(arguments); });
  gtag("js", new Date());
  gtag("config", id);

  // Fetch Google's tag only once the page has finished loading (or on a tracked tap).
  var loaded = false;
  var load = function () {
    if (loaded) return;
    loaded = true;
    var s = d.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    d.head.appendChild(s);
  };
  var later = function () {
    if (w.requestIdleCallback) w.requestIdleCallback(load, { timeout: 2000 });
    else setTimeout(load, 1);
  };
  if (d.readyState === "complete") later();
  else w.addEventListener("load", later);

  // For page code: window.trackEvent && window.trackEvent("generate_lead", { method: "whatsapp" })
  w.trackEvent = function (name, params) {
    load();
    gtag("event", name, params || {});
  };

  var kinds = [
    ["call_click", /^tel:/i],
    ["whatsapp_click", /^(whatsapp:|https?:\/\/(wa\.me|(api|web|chat)\.whatsapp\.com)\/)/i],
    ["email_click", /^mailto:/i],
    ["directions_click", /^https?:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|maps\.google\.|(www\.)?google\.[a-z.]+\/maps)/i],
  ];
  // Where on the page the link sits: data-track-location if set, else the nearest landmark or id.
  var where = function (el) {
    var t = el.closest("[data-track-location]");
    if (t) return t.getAttribute("data-track-location");
    var s = el.closest("header,footer,nav,[id]");
    return s ? s.id || s.tagName.toLowerCase() : "page";
  };
  d.addEventListener(
    "click",
    function (e) {
      var a = e.target && e.target.closest && e.target.closest("a[href]");
      if (!a) return;
      for (var i = 0; i < kinds.length; i++) {
        if (kinds[i][1].test(a.href)) {
          w.trackEvent(kinds[i][0], { link_location: where(a) });
          return;
        }
      }
    },
    true
  );
}
