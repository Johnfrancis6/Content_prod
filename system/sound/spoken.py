#!/usr/bin/env python3
"""A4 spoken form of a script line (stage 07): lexicon letters/numbers, then every number in words.

Card 07: `lines.json` > `spoken` is the text sent to the voice model, numbers in words and lexicon applied.
The script is never changed. Rules (General American, the narrator's accent):
- years 1900–2099 after a month, 'in', 'fiscal', 'from', 'late', 'early', 'back in', 'year', or alone as a
  four-digit number 1990–2030: 1993 → nineteen ninety-three, 2000 → two thousand, 2007 → two thousand seven,
  2012 → twenty twelve, 2026 → twenty twenty-six;
- money: $215.9 billion → two hundred fifteen point nine billion dollars, $1.25 billion → one point two five
  billion dollars, $5 million → five million dollars, 'a $200 million advance' → 'a two hundred million dollar
  advance' (after 'a', the amount is an adjective);
- a money range keeps one unit: $30 to $40 billion → thirty to forty billion dollars (008);
- percent: 86% → eighty-six percent, 89.7% → eighty-nine point seven percent;
- 42,000 → forty-two thousand; 7.5 million → seven point five million (003);
- a day before its month is said as a date: 30 November → the thirtieth of November (006);
- 3D → three D; any other whole number → cardinal (30 days → thirty days).
`python3 system/sound/spoken.py --script script.json --lexicon channel/lexicon.tsv` prints every line it changes.
"""
import argparse, json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from qwen_takes import lexicon, speak, script_lines  # noqa: E402

ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()


def cardinal(n):
    n = int(n)
    if n < 20:
        return ONES[n]
    if n < 100:
        return TENS[n // 10] + ("-" + ONES[n % 10] if n % 10 else "")
    if n < 1000:
        return ONES[n // 100] + " hundred" + (" " + cardinal(n % 100) if n % 100 else "")
    for size, word in ((10 ** 9, "billion"), (10 ** 6, "million"), (1000, "thousand")):
        if n >= size:
            return cardinal(n // size) + " " + word + (" " + cardinal(n % size) if n % size else "")


def year(n):
    n = int(n)
    if 2000 <= n <= 2009:
        return "two thousand" + (" " + ONES[n - 2000] if n > 2000 else "")
    hi, lo = divmod(n, 100)
    return cardinal(hi) + " " + (cardinal(lo) if lo >= 10 else ("oh " + ONES[lo] if lo else "hundred"))


def decimal(intpart, frac):
    return f"{cardinal(intpart)} point {' '.join(ONES[int(d)] for d in frac)}"


ORD = {1: "first", 2: "second", 3: "third", 5: "fifth", 8: "eighth", 9: "ninth", 12: "twelfth", 20: "twentieth", 30: "thirtieth"}
MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December"


def ordinal(n):
    n = int(n)
    if n in ORD:
        return ORD[n]
    return cardinal(n) + "th" if n < 20 else TENS[n // 10] + "-" + ordinal(n % 10)


def numbers_in_words(text):
    def money(m):
        whole, frac, scale = m.group(1).replace(",", ""), m.group(2), m.group(3)
        if frac and set(frac) == {"0"}:
            frac = None  # "$26.0 billion" is said "twenty-six billion dollars"; the screen keeps the written form
        unit = "dollar" if text[max(0, m.start() - 2):m.start()] == "a " else "dollars"
        if frac and len(frac) == 2 and not scale:
            # a price: "$73.85" -> "seventy-three dollars and eighty-five cents"
            return f"{cardinal(whole)} {unit} and {cardinal(str(int(frac)))} cents"
        num = decimal(whole, frac) if frac else cardinal(whole)
        return f"{num}{(' ' + scale) if scale else ''} {unit}"
    text = re.sub(rf"\b([1-9]|[12]\d|3[01]) ({MONTHS})\b", lambda m: f"the {ordinal(m.group(1))} of {m.group(2)}", text)
    # 008: a range has one unit, at the end: '$30 to $40 billion' -> 'thirty to forty billion dollars'
    text = re.sub(r"\$(\d+(?:\.\d+)?) (to|or) (?=\$\d[\d.,]*\s(?:million|billion|trillion))", r"\1 \2 ", text)
    text = re.sub(r"\$(\d[\d,]*)(?:\.(\d+))?(?:\s(million|billion|trillion))?", money, text)
    text = re.sub(r"(\d+)(?:\.(\d+))?\s?%", lambda m: (decimal(m.group(1), m.group(2)) if m.group(2) else cardinal(m.group(1))) + " percent", text)
    text = re.sub(r"\b3D\b", "three D", text)
    # 003 (2026-12-17): '42,000' was said 'forty-two,zero' and '7.5 million' 'seven.five million'
    text = re.sub(r"\b\d{1,3}(?:,\d{3})+\b", lambda m: cardinal(m.group(0).replace(",", "")), text)
    text = re.sub(r"\b(\d+)\.(\d+)\b", lambda m: decimal(m.group(1), m.group(2)), text)
    text = re.sub(r"\b(19\d\d|20\d\d)\b", lambda m: year(m.group(1)), text)
    text = re.sub(r"\b\d+\b", lambda m: cardinal(m.group(0)), text)
    return text[:1].upper() + text[1:]


def spoken(text, lex):
    """The text sent to the model: lexicon (letters and numbers only), then numbers in words."""
    return numbers_in_words(speak(text, lex))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--script", required=True)
    ap.add_argument("--lexicon", required=True)
    a = ap.parse_args()
    lex = lexicon(a.lexicon)
    for l in script_lines(a.script):
        s = spoken(l["text"], lex)
        if s != l["text"]:
            print(f"{l['id']}: {s}")


if __name__ == "__main__":
    main()
