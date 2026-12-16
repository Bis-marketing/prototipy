(function () {
  // Шапка становится плотной после первого экрана
  var top = document.querySelector(".top"), hero = document.querySelector(".hero");
  function onScroll() { top.classList.toggle("is-solid", window.scrollY > hero.offsetHeight - 80); }
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  // Кнопка услуги подставляет её в форму
  var sel = document.getElementById("tool");
  document.querySelectorAll("[data-tool]").forEach(function (b) {
    b.addEventListener("click", function () {
      // в списке стоят неразрывные пробелы, поэтому сравниваем без них
      var norm = function (t) { return t.replace(/\s+/g, " ").trim(); };
      var want = norm(b.getAttribute("data-tool"));
      Array.prototype.forEach.call(sel.options, function (o, i) { if (norm(o.textContent) === want) sel.selectedIndex = i; });
    });
  });

  // Форма (демо)
  document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!this.checkValidity()) { this.reportValidity(); return; }
    document.getElementById("ok").hidden = false;
  });

  // Появление при прокрутке
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { threshold: .1 });
    document.querySelectorAll(".quote blockquote, .metod__in, .ruled, .path, .card, .gift__in, .about__in, .review, .form, .kontakty").forEach(function (el) {
      el.classList.add("rv"); io.observe(el);
    });
  }
})();
