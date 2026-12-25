"""Reference for the net salary calculator (net-salary-calculator.html, EN and AR; js/salary-calc.js).

    python tools/salary_calc.py              check the script and the pages against this file (CI runs it)
    python tools/salary_calc.py 20000 2026   print one salary

Income tax: Law 91/2005 as amended by Law 7/2024 (40,000 zero band, 20,000 personal exemption, the lower bands
lost above 600,000 taxable). Social insurance: Law 148/2019, 11% of the wage between the year's minimum and maximum,
which rise 15% each January. Martyrs' Fund: 0.05% of gross. Change a rule here and in js/salary-calc.js together.
"""
import json, math, re, subprocess, sys
from pathlib import Path

RULES = {2025: (2300, 14500, 0.11), 2026: (2700, 16700, 0.11), 2027: (3200, 19300, 0.11)}
EXEMPTION, FUND = 20000, 0.0005
BANDS = [(40000, 0), (55000, 0.10), (70000, 0.15), (200000, 0.20), (400000, 0.225), (1200000, 0.25), (math.inf, 0.275)]
TIERS = [(1200000, 0.25), (900000, 0.225), (800000, 0.20), (700000, 0.15), (600000, 0.10)]
EXAMPLE = (20000, 2026)  # the figures written into the pages


def half(x):
    return math.floor(x + 0.5)


def year_tax(taxable):
    if taxable <= 0:
        return 0
    floor = next((rate for limit, rate in TIERS if taxable > limit), 0)
    tax, lo = 0, 0
    for hi, rate in BANDS:
        if taxable > lo:
            tax += (min(taxable, hi) - lo) * max(rate, floor)
        lo = hi
    return tax


def calc(gross, year):
    lo, hi, rate = RULES[year]
    ins = min(max(gross, lo), hi) * rate
    tax = year_tax(gross * 12 - ins * 12 - EXEMPTION) / 12 + gross * FUND
    ins_r, tax_r = half(ins), half(tax)
    return {"insurance": ins_r, "tax": tax_r, "net": gross - ins_r - tax_r}


SALARIES = [500, 2500, 2700, 3000, 5000, 7500, 8000, 10000, 12500, 15000, 16700, 19300, 20000, 25000, 30000,
            45000, 50000, 55000, 60000, 65000, 70000, 75000, 80000, 100000, 150000, 250000]

# What a person may type, and the salary it means.
TYPED = {"15000.5": 15001, "15,000": 15000, "١٥٠٠٠٫٥": 15001, "١٥٬٠٠٠": 15000, "١٥٬٠٠٠٫٢٥": 15000, "": 0, "abc": 0}


def check():
    errors = []
    js = ("const c=require('./js/salary-calc.js');console.log(JSON.stringify("
          + json.dumps(list(TYPED)) + ".map(c.parse)));")
    read = json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True).stdout)
    for (typed, want), have in zip(TYPED.items(), read):
        if have != want:
            errors.append(f"js/salary-calc.js: {typed!r} is read as {have}, not {want}")
    js = ("const c=require('./js/salary-calc.js');const out={};for(const y of [2025,2026,2027])for(const g of "
          + json.dumps(SALARIES) + ")out[y+':'+g]=c.calc(g,y);console.log(JSON.stringify(out));")
    got = json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True).stdout)
    for year in RULES:
        for g in SALARIES:
            want, have = calc(g, year), got[f"{year}:{g}"]
            if any(want[k] != have[k] for k in want):
                errors.append(f"js/salary-calc.js: {g} in {year} gives {have}, the reference {want}")
    # The figures the pages show before the script runs (crawlers read them) must be the example's.
    g, year = EXAMPLE
    c, p = calc(g, year), calc(g, year - 1)
    want = {"gross": g, "net": c["net"], "ins": c["insurance"], "tax": c["tax"], "diff": abs(c["net"] - p["net"])}
    for page, digits in (("net-salary-calculator.html", "0123456789"), ("ar/net-salary-calculator.html", "٠١٢٣٤٥٦٧٨٩")):
        html = Path(page).read_text(encoding="utf-8")
        for name, value in want.items():
            shown = re.findall(rf'data-out="{name}"[^>]*>([^<]*)<', html)
            if not shown:
                errors.append(f"{page}: no data-out=\"{name}\"")
            for s in shown:
                s = "".join(str(digits.index(ch)) for ch in s if ch in digits)
                if int(s or 0) != value:
                    errors.append(f"{page}: {name} shows {s}, the reference {value}")
    return errors


if __name__ == "__main__":
    if len(sys.argv) == 3:
        print(calc(int(sys.argv[1]), int(sys.argv[2])))
        sys.exit()
    errs = check()
    print("\n".join(errs) or f"salary calculator: {len(SALARIES) * len(RULES)} salaries agree, pages match")
    sys.exit(1 if errs else 0)
