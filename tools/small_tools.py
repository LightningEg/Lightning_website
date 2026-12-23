"""Write the Arabic Small Tools pages from the English ones, and check that they agree.

    python tools/small_tools.py          # write ar/small-tools.html and ar/align.html
    python tools/small_tools.py --check  # list the pages that are out of date; change nothing

small-tools.html and align.html are edited by hand. Every sentence there carries data-i="key" (data-a="key" for an
aria-label, data-alt="key" for an image), and its Egyptian Arabic is below under the same key. The shape, links and script are the same on both.
tools/site_check.py runs the check. Bump VERSION when css/small-tools.css or js/small-tools.js changes.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VERSION = "20261223-9"
SITE = "https://lightningeg.com/"
PAGES = ["small-tools.html", "align.html"]

# title, description, card alt
HEADS = {
    "small-tools.html": ("أدوات صغيرة: حتى المشاكل الصغيرة تستاهل برنامج",
                         "مكتبة أدوات صغيرة وببلاش، والكود بتاعها متاح للكل: خد واحدة، غيّر فيها، وخليها بتاعتك.",
                         "حتى المشاكل الصغيرة تستاهل برنامج"),
    "align.html": ("Align: خلّي عاداتك لعبة، بنظام",
                   "Align بيربط قيمك بعاداتك: مبادئ ومؤشرات وسلسلة عادات وتوكيدات، وتقييم واحد صريح كل ليلة. ببلاش على أندرويد ومن غير حساب.",
                   "إزاي تبقى الشخص اللي عايز تكونه، بنظام؟"),
}
CRUMBS = {"Home": "الرئيسية", "Small Tools": "أدوات صغيرة"}

AR = {
    'name': 'أدوات صغيرة',
    'n1': 'المميزات',
    'n2': 'المجتمع',
    'n3': '<bdi lang="en">For Geeks</bdi>',
    'h1': 'حتى المشاكل الصغيرة تستاهل برنامج.',
    'many': 'مشاكل عند ملايين',
    'few': 'مشاكل عندك إنت بس',
    'price': 'تكلفة عمله',
    'cost': 'عمل برنامج محتاج إيه',
    'mins': 'كل أداة بتوفر كام دقيقة في اليوم',
    'hrs': 'عمل الأداة بياخد كام ساعة',
    'fine': 'مثال للتوضيح، مش توقّع، ومحسوب على إن كل أداة بتوفر زي الأولى. النقط الكبيرة ساعات بتفضل لك، والصغيرة راحت في عمل الأداة اللي بعدها، والخط الأبيض أداة واحدة لوحدها.',
    's1': 'إزاي تبقى الشخص اللي عايز تكونه، بنظام؟',
    's2': 'ابدأ باللي بتؤمن بيه.',
    's3': 'كل مبدأ بيدوّر على دليل.',
    's4': 'وبعدين لازم حاجة تحرّكهم.',
    's5': 'كل عادة بتجرّ اللي بعدها.',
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
    's18': 'قيّم اتعاملت إزاي مع كل مؤشر، من 1 لـ 5. أقل من دقيقة. <b>دوس على النقط وقيّم يومك</b>، والجزء اللي جاي هيحسب بأرقامك.',
    's19': 'الطاقة بتخص الصحة والطموح، فكل واحد بياخد نصها. <b>عرض</b> العمود هو عدد التقييمات اللي وراه، و<b>طوله</b> هو كانت كويسة قد إيه.',
    's20': 'النقط بتلاقي مستوى واحد. ده هو <b>المتوسط المرجّح</b>: العمود العريض بيشد أكتر من الرفيع.',
    'sEnd': 'مبادئ ومؤشرات وعادات، ورقم واحد صريح كل ليلة. ده Align كله. ببلاش، وبيفضل على موبايلك.',
    'get': 'نزّل Align لأندرويد',
    'see': 'شوف الكود',
    'p1': 'دي مكتبة أدوات صغيرة بعملها بالذكاء الاصطناعي. كل واحدة بتحل مشكلة واحدة من مشاكل كل يوم. ببلاش، وتقدر تغيّر فيها لحد ما تناسبك.',
    'first': 'اتعرف على أول واحدة، Align',
    'mine': 'واحدة من مشاكلي',
    'tailA': 'مشاكل كتير مترتبة من الأكبر للأصغر. كل ما عمل البرامج يرخص، المشاكل الصغيرة والشخصية بتنوّر، لحد واحدة من مشاكلي.',
    'libH': 'فعملت تطبيق لواحدة من مشاكلي.',
    'libP': 'كنت بقرر عايز أبقى مين، وعلى يوم التلات أكون نسيت. مفيش شركة كانت هتعمل تطبيق لحاجة زي دي. بالذكاء الاصطناعي، قدرت أعمله أنا.',
    'lead': 'تطبيق أندرويد بيحوّل الشخص اللي عايز تكونه لحاجات بتعملها النهارده.',
    'openA': 'شوف بيشتغل إزاي',
    'dayA': 'يوم مع Align في أربع شاشات',
    'm1': 'الصبح',
    'm1b': 'اقرا عايز تبقى مين.',
    'm2': 'خلال اليوم',
    'm2b': 'اعمل كام عادة يوصّلوك.',
    'm3': 'بالليل',
    'm3b': 'قيّم يومك من 1 لـ 5.',
    'm4': 'بعد شهر',
    'm4b': 'شوف إنت بتقرّب ولا لأ.',
    'real': 'شاشات حقيقية ببيانات للمثال. التطبيق بالإنجليزي، ببلاش ومن غير حساب، وأيامك بتفضل على موبايلك.',
    'ownH': 'مشكلتك مختلفة. خليها بتاعتك.',
    'ownP': 'محدش عنده نفس مشكلتك الصغيرة بالظبط، فكل أداة هنا نقطة بداية. جرّب على دي، كلها أربع سطور.',
    'ownB': 'ولو أداة بجد، نزّل الكود وقول للذكاء الاصطناعي عايز إيه يتغيّر. أنا كمان بعملهم كده.',
    'p2': 'ده اللي أداة صغيرة واحدة ممكن ترجّعهولك. اصرف نصه في عمل اللي بعدها، وبعد شوية كل أداة هتوفر وقت للتانية.',
    'endH': 'الأداة الجاية تحل إيه؟',
    'me': 'أنا شغال في المالية. أغلب مشاكلي الصغيرة عمرها ما كانت هتستاهل وقت شركة. دلوقتي كفاية إنها تستاهل كام سهرة مني. لو فيه حاجة صغيرة بتاكل من يومك، قولّي.',
    't1': 'ابقى الشخص اللي عايز تكونه، يوم بيوم.',
    't2': 'مشكلتك الصغيرة',
    't2b': 'اكتبلي:',
    'back': 'Align، ارجع لأدوات صغيرة',
    's6': 'جهّز الرد قبل ما الحجة تيجي.',
    's17': '<b>التوكيد</b> هو المبدأ بكلامك إنت. Align بيعمل من كل واحد بوستر من نور، وتقراهم بالراحة، واحد واحد.',
    'u1': 'مش النهارده. تعبت.',
    'u2': 'هبدأ من أول الأسبوع.',
    'u3': 'اللي أعرفه كفاية.',
    'q1': '<b>أنا بحافظ</b> <b>على جسمي</b> <b>وعقلي.</b>',
    'q2': '<b>اللي ببدأه</b> <b>بخلّصه.</b>',
    'q3': '<b>أنا دايمًا</b> <b>عايز أفهم</b> <b>أكتر.</b>',
    'says': 'تلات حجج، وكل واحدة قصادها توكيد',
    'a1': 'Align: بوستر من نور عليه كلمة Health وجملة I protect my body and my mind',
    'a2': 'Align: عادات اليوم وسلسلة الصبح، والتأمل والتمرين خلصوا',
    'a3': 'Align: حلقة نور حوالين كلمة Stress، وتحتها مقياس من 1 لـ 5',
    'a4': 'Align: متوسط مرجّح 3.45 على 30 يوم، ورقم لكل مبدأ',
    'growH': 'عشر دقايق في اليوم يعني 61 ساعة في السنة.',
    'growT': 'ساعة تفضل لك في سنة، من 12 أداة',
    'pays': 'من الشهر 9 بيفضل لك أكتر من أداة واحدة لوحدها.',
    'skip': 'روح للمحتوى',
    'n4': 'الخصوصية',
    'made': 'اتعمل في مصر.',
    'play': 'شغّل القصة',
    'rail': 'فصول القصة',
}


def with_version(html):
    return re.sub(r"((?:css|js)/small-tools\.(?:css|js))\?v=[^\"]*", rf"\1?v={VERSION}", html)


def arabic(html, name):
    """The Arabic page for an English one."""
    title, desc, alt = HEADS[name]
    address = name.removesuffix(".html")
    missing = sorted(set(re.findall(r'data-(?:i|a|alt)="(\w+)"', html)) - set(AR))
    if missing:
        raise SystemExit(f"{name}: no Arabic for {', '.join(missing)}")
    html = re.sub(r'(<(\w+)\b[^>]*\bdata-i="(\w+)"[^>]*>).*?(</\2>)', lambda m: m[1] + AR[m[3]] + m[4], html, flags=re.S)
    html = re.sub(r'<img[^>]*\bdata-alt="(\w+)"[^>]*>', lambda m: re.sub(r' alt="[^"]*"', f' alt="{AR[m[1]]}"', m[0]), html)
    html = re.sub(r'<[^>]*\bdata-a="(\w+)"[^>]*>', lambda m: re.sub(r'aria-label="[^"]*"', f'aria-label="{AR[m[1]]}"', m[0]), html)
    html = html.replace('<html lang="en" dir="ltr"', '<html lang="ar-EG" dir="rtl"', 1)
    html = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", html)
    html = re.sub(r'(<meta property="og:title" content=")[^"]*', rf"\g<1>{title}", html)
    html = re.sub(r'(<meta (?:name|property)="(?:og:)?description" content=")[^"]*', rf"\g<1>{desc}", html)
    html = re.sub(r'(<meta property="og:image:alt" content=")[^"]*', rf"\g<1>{alt}", html)
    html = re.sub(r"(assets/small-tools/[a-z-]+)\.jpg", r"\1-ar.jpg", html)
    html = html.replace(f'rel="canonical" href="{SITE}{address}"', f'rel="canonical" href="{SITE}ar/{address}"')
    html = html.replace(f'property="og:url" content="{SITE}{address}"', f'property="og:url" content="{SITE}ar/{address}"')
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
            page = page.removesuffix(".html")
            text = text.replace(SITE + page, f"{SITE}ar/{page}")
        return match[1] + text.replace(f'"item": "{SITE}"', f'"item": "{SITE}ar/"') + match[3]

    html = re.sub(r'(<script type="application/ld\+json">)(.*?)(</script>)', ld, html, flags=re.S)
    html = re.sub(r'<a id="lang"[^>]*>.*?</a>', f'<a id="lang" class="lang-switch" href="../{address}" lang="en" hreflang="en">English</a>', html)
    # same folder for pages that have an Arabic twin, one up for everything else
    def link(match):
        target = match[2]
        if re.match(r"(?:[a-z]+:|#|\.\./)", target) or target.split("#")[0] in {"./", "small-tools", "align", "features", "community", "privacy"}:
            return match[0]
        return f'{match[1]}="../{target}"'
    html = re.sub(r'\b(href|src)="([^"]+)"', link, html)
    return re.sub(r"<!-- (?:Small Tools|Align):.*?-->", f"<!-- Written by tools/small_tools.py from {name}. Do not edit it here. -->", html, count=1)


def build():
    """(path, text as it should be) for all four pages."""
    for name in PAGES:
        english = with_version((ROOT / name).read_text(encoding="utf-8"))
        yield ROOT / name, english
        yield ROOT / "ar" / name, arabic(english, name)


def stale():
    return [(p, t) for p, t in build() if not p.exists() or p.read_text(encoding="utf-8") != t]


def errors():
    return [f"{p.relative_to(ROOT).as_posix()}: out of date (run python tools/small_tools.py)" for p, _ in stale()]


def main():
    if "--check" in sys.argv:
        found = errors()
        print("\n".join(found) or "Small Tools: every page is up to date")
        return 1 if found else 0
    pages = stale()
    for path, text in pages:
        path.write_text(text, encoding="utf-8")
    print(f"Small Tools: {len(pages)} pages written")
    return 0


if __name__ == "__main__":
    sys.exit(main())
