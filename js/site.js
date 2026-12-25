/* siddharthsatpathy.com
   The pages work without this file. It does one thing: gives each moving
   figure a pause button, and stops a figure that is off screen. */
(function () {
  "use strict";

  var figures = document.querySelectorAll("svg.anim");
  if (!figures.length) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var ICON_PAUSE = '<svg viewBox="0 0 10 10" aria-hidden="true" focusable="false"><path d="M2 1h2v8H2zM6 1h2v8H6z" fill="currentColor"/></svg>';
  var ICON_PLAY = '<svg viewBox="0 0 10 10" aria-hidden="true" focusable="false"><path d="M2 1l7 4-7 4z" fill="currentColor"/></svg>';

  Array.prototype.forEach.call(figures, function (svg) {
    var button = document.createElement("button");
    var stopped = false;      // chosen by the visitor
    var hidden = false;       // scrolled out of view

    function apply() {
      svg.classList.toggle("paused", stopped || hidden);
      button.setAttribute("aria-label", stopped ? "Play this animation" : "Pause this animation");
      button.innerHTML = stopped ? ICON_PLAY : ICON_PAUSE;
    }

    button.type = "button";
    button.className = "motion-toggle";
    button.addEventListener("click", function () {
      stopped = !stopped;
      apply();
    });
    svg.parentNode.appendChild(button);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        hidden = !entries[0].isIntersecting;
        apply();
      }).observe(svg);
    }
    apply();
  });
})();
