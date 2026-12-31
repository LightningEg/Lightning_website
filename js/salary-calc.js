/* Net salary calculator (net-salary-calculator.html, EN and AR; guideline B08).
   The rules and the sum live here once; tools/salary_calc.py is the reference and CI fails if the two disagree.
   Income tax: Law 91/2005 as amended by Law 7/2024. Social insurance: Law 148/2019 (limits rise 15% each January;
   the employee's share rose from 11% to 11.5% in 2027 and rises again every seven years, article 19). */
(function () {
  "use strict";
  var RULES = {
    2025: { min: 2300, max: 14500, rate: 0.11 },
    2026: { min: 2700, max: 16700, rate: 0.11 },
    2027: { min: 3200, max: 19300, rate: 0.115 }
  };
  var EXEMPTION = 20000;          // personal exemption, a year
  var FUND = 0.0005;              // Martyrs' Fund, of gross
  var BANDS = [[40000, 0], [55000, 0.10], [70000, 0.15], [200000, 0.20], [400000, 0.225], [1200000, 0.25], [Infinity, 0.275]];
  // Above 600,000 taxable a year the lower bands are lost: every band below the starting rate is charged at it.
  var TIERS = [[1200000, 0.25], [900000, 0.225], [800000, 0.20], [700000, 0.15], [600000, 0.10]];

  function half(x) { return Math.floor(x + 0.5); }

  function yearTax(taxable) {
    if (taxable <= 0) return 0;
    var floor = 0, i;
    for (i = 0; i < TIERS.length; i++) if (taxable > TIERS[i][0]) { floor = TIERS[i][1]; break; }
    var tax = 0, lo = 0;
    for (i = 0; i < BANDS.length; i++) {
      var hi = BANDS[i][0], rate = Math.max(BANDS[i][1], floor);
      if (taxable > lo) tax += (Math.min(taxable, hi) - lo) * rate;
      lo = hi;
    }
    return tax;
  }

  // gross: monthly EGP. Returns whole EGP that add up: net + insurance + tax = gross.
  function calc(gross, year) {
    var r = RULES[year];
    var ins = Math.min(Math.max(gross, r.min), r.max) * r.rate;
    var taxable = gross * 12 - ins * 12 - EXEMPTION;
    var tax = yearTax(taxable) / 12 + gross * FUND;
    var insR = half(ins), taxR = half(tax);
    return { gross: gross, year: year, insurance: insR, tax: taxR, net: gross - insR - taxR, rules: r };
  }

  // What was typed, in either kind of digits: "٬" and "," group thousands, "٫" and "." mark the decimals.
  function parse(s) {
    s = String(s).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/٫/g, ".").replace(/[^0-9.]/g, "");
    var v = Math.round(parseFloat(s));
    return isFinite(v) && v > 0 ? Math.min(v, 10000000) : 0;
  }

  var api = { RULES: RULES, calc: calc, parse: parse };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; return; }
  if (typeof document === "undefined") return;

  // ---- The page ----
  var root = document.querySelector("[data-salary-calc]");
  if (!root) return;
  var ar = document.documentElement.lang.indexOf("ar") === 0;
  var nf = new Intl.NumberFormat(ar ? "ar-EG" : "en-US", { maximumFractionDigits: 0 });
  var yf = new Intl.NumberFormat(ar ? "ar-EG" : "en-US", { useGrouping: false });
  var rf = new Intl.NumberFormat(ar ? "ar-EG" : "en-US", { style: "percent", maximumFractionDigits: 1 });
  function n(x) { return nf.format(x); }
  function y(x) { return yf.format(x); }
  var T = ar ? {
    kept: function (v) { return v + " ليك"; },
    insMax: function (r, yr) { return rf.format(r.rate) + " من " + n(r.max) + "، الحد الأقصى في " + y(yr) + "."; },
    insMin: function (r, yr) { return rf.format(r.rate) + " من " + n(r.min) + "، الحد الأدنى في " + y(yr) + "."; },
    insAll: function (r) { return rf.format(r.rate) + " من مرتبك كله."; },
    same: function (p) { return "زي " + y(p) + " بالظبط."; },
    less: "حدود التأمينات زادت.",
    rate: function (r) { return "نسبة التأمينات بقت " + rf.format(r.rate) + "."; },
    pct: function (p) { return n(p) + "٪ من الإجمالي"; },
    line: function (i, t) { return "بيتخصم منه " + n(i) + " تأمينات و" + n(t) + " ضرايب كل شهر."; },
    minus: "−"
  } : {
    kept: function (v) { return "Kept " + v; },
    insMax: function (r, yr) { return rf.format(r.rate) + " of " + n(r.max) + ", the " + yr + " maximum."; },
    insMin: function (r, yr) { return rf.format(r.rate) + " of " + n(r.min) + ", the " + yr + " minimum."; },
    insAll: function (r) { return rf.format(r.rate) + " of your whole salary."; },
    same: function (p) { return "The same as in " + p + "."; },
    less: "The insurance limits went up.",
    rate: function (r) { return "The insurance rate is now " + rf.format(r.rate) + "."; },
    pct: function (p) { return p + "% of your gross"; },
    line: function (i, t) { return n(i) + " insurance and " + n(t) + " tax come off each month."; },
    minus: "−"
  };

  var input = root.querySelector("[data-gross]");
  var seg = root.querySelectorAll("[data-year]");
  var year = new Date() >= new Date(2027, 0, 1) ? 2027 : 2026;

  function set(name, text) {
    document.querySelectorAll('[data-out="' + name + '"]').forEach(function (el) { el.textContent = text; });
  }
  function render() {
    var g = parse(input.value);
    seg.forEach(function (b) { b.setAttribute("aria-pressed", String(+b.dataset.year === year)); });
    set("year", y(year)); set("prev", y(year - 1));
    set("rate", rf.format(RULES[year].rate)); set("min", n(RULES[year].min)); set("max", n(RULES[year].max));
    if (!g) return;
    var c = calc(g, year), p = calc(g, year - 1), diff = c.net - p.net;
    set("gross", n(g)); set("net", n(c.net)); set("ins", n(c.insurance)); set("tax", n(c.tax));
    set("pct", T.pct(Math.round(c.net / g * 100)));
    set("line", T.line(c.insurance, c.tax));
    set("insnote", g >= c.rules.max ? T.insMax(c.rules, year) : g <= c.rules.min ? T.insMin(c.rules, year) : T.insAll(c.rules));
    set("diff", diff === 0 ? n(0) : (diff < 0 ? T.minus : "+") + n(Math.abs(diff)));
    set("diffnote", diff === 0 ? T.same(year - 1) : c.rules.rate > p.rules.rate ? T.rate(c.rules) : T.less);
    var bar = root.querySelector("[data-stack]");
    if (bar) {
      var parts = { net: c.net, ins: c.insurance, tax: c.tax };
      bar.querySelectorAll("[data-part]").forEach(function (el) {
        var v = parts[el.dataset.part];
        el.style.flex = String(v); el.hidden = v <= 0;
        if (el.dataset.part === "net") el.textContent = T.kept(n(c.net));
      });
      bar.setAttribute("aria-label", bar.dataset.label.replace("{gross}", n(g)).replace("{net}", n(c.net)).replace("{ins}", n(c.insurance)).replace("{tax}", n(c.tax)));
    }
  }
  input.addEventListener("input", render);
  input.addEventListener("blur", function () { var g = parse(input.value); if (g) input.value = n(g); });
  seg.forEach(function (b) { b.addEventListener("click", function () { year = +b.dataset.year; render(); }); });
  render();
})();
