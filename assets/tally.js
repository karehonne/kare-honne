// data-count の数を「正」の字で描く（例：12 → 正正丅）
(function () {
  var parts = ["", "一", "丅", "下", "止"];
  document.querySelectorAll(".tally[data-count]").forEach(function (el) {
    var n = parseInt(el.getAttribute("data-count"), 10) || 0;
    el.textContent = "正".repeat(Math.floor(n / 5)) + parts[n % 5];
    el.setAttribute("aria-hidden", "true");
  });
})();
