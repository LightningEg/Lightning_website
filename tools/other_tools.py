"""Write the Arabic Other Tools pages from the English ones, and check that they agree.

    python tools/other_tools.py          # write ar/other-tools.html and ar/align.html
    python tools/other_tools.py --check  # list the pages that are out of date; change nothing

other-tools.html and align.html are edited by hand. Every sentence there carries data-i="key" (or data-a="key" for
an aria-label), and its Egyptian Arabic is below under the same key. The shape, links and script are the same on both.
tools/site_check.py runs the check. Bump VERSION when css/other-tools.css or js/other-tools.js changes.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VERSION = "20261223-5"
SITE = "https://lightningeg.com/"
PAGES = ["other-tools.html", "align.html"]

# title, description, card alt
HEADS = {
    "other-tools.html": ("أدوات تانية: حتى المشاكل الصغيرة تستاهل برنامج",
                         "مكتبة أدوات صغيرة وببلاش، والكود بتاعها متاح للكل: خد واحدة، غيّر فيها، وخليها بتاعتك.",
                         "حتى المشاكل الصغيرة تستاهل برنامج"),
    "align.html": ("Align: خلّي عاداتك لعبة، بنظام",
                   "Align بيربط قيمك بعاداتك: مبادئ ومؤشرات وسلسلة عادات وتوكيدات، وتقييم واحد صريح كل ليلة. ببلاش على أندرويد ومن غير حساب.",
                   "إزاي تبقى الشخص اللي عايز تكونه، بنظام؟"),
}
CRUMBS = {"Home": "الرئيسية", "Other Tools": "أدوات تانية"}

AR = {
    'name': 'أدوات تانية',
    'n1': 'المميزات',
    'n2': 'المجتمع',
    'n3': '<bdi lang="en">For Geeks</bdi>',
    'h1': 'حتى المشاكل الصغيرة تستاهل برنامج.',
    'p1': 'زمان أي برنامج كان محتاج فريق وميزانية، فكان بيتعمل للمشاكل اللي عند ملايين. دلوقتي شخص واحد ومعاه الذكاء الاصطناعي يقدر يعمل أداة لمشكلته هو. ودي أدواتي أنا. خُد واحدة، وغيّر فيها لحد ما تناسبك.',
    'tailA': 'مشاكل كتير مترتبة من الأكبر للأصغر. كل ما عمل البرامج يرخص، المشاكل الصغيرة والشخصية بتنوّر، لحد المشكلة اللي اتعمل لها Align.',
    'many': 'مشاكل عند ملايين',
    'few': 'مشاكل عندك إنت بس',
    'price': 'تكلفة عمله',
    'cost': 'عمل برنامج محتاج إيه',
    'p2': 'نص الوقت ده يروح في عمل الأداة الصغيرة اللي بعدها. في الأول هيفضل لك وقت أقل، وبعدين كل أداة هتوفر وقت للتانية.',
    'mins': 'كل أداة بتوفر كام دقيقة في اليوم',
    'hrs': 'عمل الأداة بياخد كام ساعة',
    'fine': 'مثال للتوضيح، مش توقّع، ومحسوب على إن كل أداة بتوفر زي الأولى. النقط الكبيرة ساعات بتفضل لك، والصغيرة راحت في عمل الأداة اللي بعدها، والخط الأبيض أداة واحدة لوحدها.',
    'libH': 'المكتبة',
    'libP': 'أداة واحدة لحد دلوقتي. كل أداة بتبدأ بمشكلة صغيرة قابلتني، وبيبقى لها مكانها.',
    'lead': 'خلّي عاداتك لعبة.',
    'cov': 'قرر عايز تبقى مين، واطمن على الشخص ده كل ليلة.',
    'openA': 'افتح Align',
    'd1': 'المشكلة الصغيرة',
    'd1b': 'عارف عايز تبقى مين، وعلى يوم التلات بتكون نسيت.',
    'd2': 'بتعمل إيه',
    'd2b': 'بتربط قيمك بعاداتك، وبتطلب منك تقييم واحد صريح كل ليلة.',
    'd3': 'تقدر تغيّر إيه',
    'd3b': 'مبادئك ومؤشراتك وعاداتك والألوان من التطبيق، وأي حاجة تانية من الكود.',
    'd4': 'بتشتغل على إيه',
    'd4b': 'أندرويد. من غير حساب، وأيامك بتفضل على موبايلك.',
    'ownH': 'خليها بتاعتك.',
    'ownP': 'محدش عنده نفس مشكلتك الصغيرة بالظبط. عشان كده كل أداة هنا نقطة بداية. جرّب: الأداة دي أربع سطور.',
    'o1': 'خُدها',
    'o1b': 'نزّل الأداة أو بص على الكود. الاتنين ببلاش.',
    'o2': 'غيّرها',
    'o2b': 'عدّل سطر بنفسك، أو قول للذكاء الاصطناعي عايز إيه يتغيّر.',
    'o3': 'ورّيهالي',
    'o3b': 'ابعتلي نسختك، عشان اللي بعدك يبدأ من مكان أبعد.',
    'howH': 'بحب الأنظمة. وبحبها تبقى حلوة كمان.',
    'me': 'أنا شغال في المالية. أغلب مشاكلي الصغيرة عمرها ما كانت هتستاهل وقت شركة. دلوقتي كفاية إنها تستاهل كام سهرة مني.',
    'r1': 'أداة واحدة لمشكلة واحدة',
    'r1b': 'لو محتاجة كتالوج، يبقى دول أداتين.',
    'r2': 'الحسبة باينة',
    'r2b': 'أي رقم بتشوفه تقدر ترجع لأصله في اللي إنت كتبته.',
    'r3': 'معمولة بالذكاء الاصطناعي، وقدام الكل',
    'r3b': 'الكود متاح للكل، وكل تعديل عليه كمان.',
    'r4': 'شكلها يستاهل',
    'r4b': 'الأداة اللي بتحب تفتحها هي اللي بتكمّل معاك.',
    'endH': 'إيه الحاجة الصغيرة اللي بتاخد عشر دقايق من يومك؟',
    'endP': 'اكتبلي. الأداة الجاية ممكن تبدأ من هنا.',
    's1': 'إزاي تبقى الشخص اللي عايز تكونه، بنظام؟',
    's2': 'ابدأ باللي بتؤمن بيه.',
    's3': 'كل مبدأ بيدوّر على دليل.',
    's4': 'وبعدين لازم حاجة تحرّكهم.',
    's5': 'كل عادة بتجرّ اللي بعدها.',
    's6': 'قولها قبل ما اليوم يبدأ.',
    's7': 'بالليل، رقم واحد لكل مؤشر.',
    's8': 'كل تقييم بيتحسب مرة واحدة.',
    's9': 'شيل الحيطان.',
    's10': 'نفس النقط. بس دلوقتي مترتبة.',
    's11': 'خلّي عاداتك لعبة.',
    's12': 'انزل لتحت. الصورة بتبدأ مش واضحة عند الكل.',
    's13': '<b>المبدأ</b> قيمة عايز تعيش بيها، بكلامك إنت. اختار كام واحد. التلاتة دول مثال.',
    's14': '<b>المؤشر</b> هو يومك كان عامل إزاي: الضغط والطاقة والتركيز. كل مبدأ بيدوّر على المؤشرات اللي تبيّن إنه عايش. وفيه مؤشرات بتخص مبدأين.',
    's15': '<b>العادة</b> هي اللي بتعمله فعلًا. اربطها بالمؤشرات اللي بتأثر فيها، وعشر دقايق هدوء الصبح هيوصّلوك للشخص اللي عايز تكونه.',
    's16': '<b>سلسلة العادات</b> بتبدأ بحاجة بتعملها أصلًا. بعد ما تصحى، تأمّل. بعدها اتمرّن. بعدها اقرا. مش محتاج تفتكر غير أول واحدة.',
    's17': '<b>التوكيد</b> هو المبدأ في جملة بتقراها لنفسك. Align بيعمل من كل جملة بوستر، واحد واحد، وبعدين يوريك الفرق بين الأيام اللي قريتها فيها والأيام التانية.',
    's18': 'قيّم اتعاملت إزاي مع كل مؤشر، من 1 لـ 5. أقل من دقيقة. <b>دوس على النقط وقيّم يومك</b>، والجزء اللي جاي هيحسب بأرقامك.',
    's19': 'الطاقة بتخص الصحة والطموح، فكل واحد بياخد نصها. <b>عرض</b> العمود هو عدد التقييمات اللي وراه، و<b>طوله</b> هو كانت كويسة قد إيه.',
    's20': 'النقط بتلاقي مستوى واحد. ده هو <b>المتوسط المرجّح</b>: العمود العريض بيشد أكتر من الرفيع.',
    'sEnd': 'مبادئ ومؤشرات وعادات، ورقم واحد صريح كل ليلة. ده Align كله. ببلاش، وبيفضل على موبايلك.',
    'get': 'نزّل Align لأندرويد',
    'see': 'شوف الكود',
    'q1': 'أنا بحافظ على جسمي وعقلي.',
    'q2': 'اللي ببدأه بخلّصه.',
    'q3': 'أنا دايمًا عايز أفهم أكتر.',
    'growH': 'عشر دقايق في اليوم يعني 61 ساعة في السنة.',
    'growT': 'ساعة تفضل لك في سنة، من 12 أداة',
    'pays': 'من الشهر 9 بيفضل لك أكتر من أداة واحدة لوحدها.',
    'says': 'تلات توكيدات للمثال',
    'skip': 'روح للمحتوى',
    'n4': 'الخصوصية',
    'made': 'اتعمل في مصر.',
    'play': 'شغّل القصة',
    'rail': 'فصول القصة',
}


def with_version(html):
    return re.sub(r"((?:css|js)/other-tools\.(?:css|js))\?v=[^\"]*", rf"\1?v={VERSION}", html)


def arabic(html, name):
    """The Arabic page for an English one."""
    title, desc, alt = HEADS[name]
    missing = sorted(set(re.findall(r'data-[ia]="(\w+)"', html)) - set(AR))
    if missing:
        raise SystemExit(f"{name}: no Arabic for {', '.join(missing)}")
    html = re.sub(r'(<(\w+)\b[^>]*\bdata-i="(\w+)"[^>]*>).*?(</\2>)', lambda m: m[1] + AR[m[3]] + m[4], html, flags=re.S)
    html = re.sub(r'<[^>]*\bdata-a="(\w+)"[^>]*>', lambda m: re.sub(r'aria-label="[^"]*"', f'aria-label="{AR[m[1]]}"', m[0]), html)
    html = html.replace('<html lang="en" dir="ltr"', '<html lang="ar-EG" dir="rtl"', 1)
    html = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", html)
    html = re.sub(r'(<meta property="og:title" content=")[^"]*', rf"\g<1>{title}", html)
    html = re.sub(r'(<meta (?:name|property)="(?:og:)?description" content=")[^"]*', rf"\g<1>{desc}", html)
    html = re.sub(r'(<meta property="og:image:alt" content=")[^"]*', rf"\g<1>{alt}", html)
    html = re.sub(r"(assets/other-tools/[a-z-]+)\.jpg", r"\1-ar.jpg", html)
    html = html.replace(f'rel="canonical" href="{SITE}{name}"', f'rel="canonical" href="{SITE}ar/{name}"')
    html = html.replace(f'property="og:url" content="{SITE}{name}"', f'property="og:url" content="{SITE}ar/{name}"')
    html = html.replace('value="Walk more"', 'value="اتمشى أكتر"')

    def ld(match):
        data = json.loads(match[2])
        for node in data["@graph"]:
            for key, value in (("name", title), ("description", desc)):
                if key in node and node["@type"] != "SoftwareApplication":
                    node[key] = value
            if node["@type"] == "SoftwareApplication":
                node["description"] = desc
            if "inLanguage" in node:
                node["inLanguage"] = "ar-EG"
            for item in node.get("itemListElement", []):
                item["name"] = CRUMBS.get(item["name"], item["name"])
        text = json.dumps(data, ensure_ascii=False)
        for page in PAGES:
            text = text.replace(SITE + page, f"{SITE}ar/{page}")
        return match[1] + text.replace(f'"item": "{SITE}"', f'"item": "{SITE}ar/index.html"') + match[3]

    html = re.sub(r'(<script type="application/ld\+json">)(.*?)(</script>)', ld, html, flags=re.S)
    html = re.sub(r'<a id="lang"[^>]*>.*?</a>', f'<a id="lang" class="lang-switch" href="../{name}" lang="en" hreflang="en">English</a>', html)
    # same folder for pages that have an Arabic twin, one up for everything else
    def link(match):
        target = match[2]
        if re.match(r"(?:[a-z]+:|#|\.\./)", target) or target.split("#")[0] in {*PAGES, "index.html", "features.html", "community.html", "privacy.html"}:
            return match[0]
        return f'{match[1]}="../{target}"'
    html = re.sub(r'\b(href|src)="([^"]+)"', link, html)
    return re.sub(r"<!-- (?:Other Tools|Align):.*?-->", f"<!-- Written by tools/other_tools.py from {name}. Do not edit it here. -->", html, count=1)


def build():
    """(path, text as it should be) for all four pages."""
    for name in PAGES:
        english = with_version((ROOT / name).read_text(encoding="utf-8"))
        yield ROOT / name, english
        yield ROOT / "ar" / name, arabic(english, name)


def stale():
    return [(p, t) for p, t in build() if not p.exists() or p.read_text(encoding="utf-8") != t]


def errors():
    return [f"{p.relative_to(ROOT).as_posix()}: out of date (run python tools/other_tools.py)" for p, _ in stale()]


def main():
    if "--check" in sys.argv:
        found = errors()
        print("\n".join(found) or "Other Tools: every page is up to date")
        return 1 if found else 0
    pages = stale()
    for path, text in pages:
        path.write_text(text, encoding="utf-8")
    print(f"Other Tools: {len(pages)} pages written")
    return 0


if __name__ == "__main__":
    sys.exit(main())
