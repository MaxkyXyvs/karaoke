#!/usr/bin/env python3
"""
Lao Karaoke Data Augmentation Script
Generates realistic Lao-specific chat variants (vowel dropping, phonetic swaps,
stuck words, acronyms, and repetition shorthand) from data/train.jsonl.
"""

import json
import random
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
INPUT_PATH = ROOT / "data" / "train.jsonl"
OUTPUT_PATH = ROOT / "data" / "train_augmented.jsonl"

# Lao-specific phonetic & chat spelling swap rules
SWAP_RULES = [
    ("dee", "di"),
    ("dee", "dii"),
    ("dee", "dy"),
    ("khop", "khob"),
    ("khop", "khawp"),
    ("jai", "chai"),
    ("jao", "chao"),
    ("bor", "bo"),
    ("bor", "baw"),
    ("bor", "br"),
    ("hak", "huk"),
    ("yung", "yang"),
    ("yung", "yh"),
    ("yung", "gnang"),
    ("laew", "leo"),
    ("laew", "laeo"),
    ("laew", "lw"),
    ("khon", "khn"),
    ("pen", "pn"),
    ("der", "dr"),
    ("het", "hed"),
    ("you", "yu"),
    ("you", "u"),
    ("hai", "hy"),
    ("s", "z"),
    ("ou", "u"),
    ("hot", "hrt"),
    ("khit", "kit"),
    ("der", "day"),
    ("de", "day"),
    ("s", "x"),
    ("ah", "a"),
    ("ar", "a"),
    ("oo", "ou"),
    ("oo", "u"),
]

# Exact acronyms / chat shortcuts that Lao speakers commonly use
KNOWN_SHORTCUTS = {
    "ສະບາຍດີ": ["sbd", "sah baiy dee", "sabaidy"],
    "ຂອບໃຈ": ["khrop jai", "khob jai", "khop jai", "khopchai"],
    "ບໍ່ເປັນຫຍັງ": ["bpen yang", "bor pen yung", "bor pen yang", "br pen yh"],
    "ເຈົ້າເຮັດຫຍັງຢູ່": ["jhy", "j h y", "jao h y u", "jao hed yung you"],
    "ຂອບໃຈຫຼາຍໆ": ["khrop jai laiy2", "khob jai laiy2", "khop jai lai2"],
}


def generate_lao_variants(karaoke: str) -> set[str]:
    """Generate realistic Lao karaoke chat variants for a given romanized string."""
    variants = set()
    base = karaoke.strip().lower()
    if not base:
        return variants

    variants.add(base)

    # 1. Single-rule phonetic / chat swaps
    for src, dst in SWAP_RULES:
        if src in base:
            variants.add(base.replace(src, dst))

    # 2. Space removal (stuck-together typing like "kinkhao", "khobjao")
    if " " in base:
        variants.add(base.replace(" ", ""))
        # Also remove hyphens
        variants.add(base.replace("-", ""))
    if "-" in base:
        variants.add(base.replace("-", " "))
        variants.add(base.replace("-", ""))

    # 3. Vowel-dropped casual chat form for multi-char words
    words = base.split()
    if len(words) <= 4:
        shortened = []
        for w in words:
            if len(w) >= 3 and w.isalpha():
                # Keep first letter + consonants (common Lao chat style)
                v = w[0] + re.sub(r"[aeiou]", "", w[1:])
                shortened.append(v if v else w[0])
            else:
                shortened.append(w)
        s_form = " ".join(shortened)
        if s_form != base and len(s_form) >= 2:
            variants.add(s_form)

    # 4. Initials shortcut for 2+ word phrases (e.g. "jao het yung" -> "jhy")
    if len(words) >= 2 and all(w and w[0].isalpha() for w in words):
        initials = "".join(w[0] for w in words)
        if len(initials) >= 2:
            variants.add(initials)
            variants.add(" ".join(w[0] for w in words))

    return variants


# Synthetic Lao chat rhyme families (consonant + rhyme ending)
RHYME_CONSONANTS = [
    ("ກ", "k"), ("ຂ", "kh"), ("ຄ", "kh"), ("ງ", "ng"), ("ຈ", "j"),
    ("ສ", "s"), ("ຊ", "s"), ("ດ", "d"), ("ຕ", "t"), ("ຖ", "th"),
    ("ທ", "th"), ("ນ", "n"), ("ບ", "b"), ("ປ", "p"), ("ພ", "ph"),
    ("ຝ", "f"), ("ມ", "m"), ("ຢ", "y"), ("ລ", "l"), ("ວ", "v"), ("ຮ", "h"),
]

RHYME_ENDINGS = [
    ("ອກ", ["rk", "ok", "ork", "awk"]),
    ("ອດ", ["rt", "rd", "ot", "od"]),
    ("ອນ", ["rn", "on", "orn", "awn"]),
    ("ອງ", ["rng", "ong", "orng"]),
    ("ອບ", ["rp", "rb", "op", "ob"]),
    ("ອມ", ["rm", "om", "orm"]),
    ("າຍ", ["ai", "aiy", "ay"]),
    ("ວຍ", ["uay", "uai"]),
    ("ຽນ", ["ien", "ian"]),
    ("ຽກ", ["iek", "iak"]),
    ("ຽວ", ["iao", "iew"]),
    ("ື", ["ue", "eu"]),
    ("າະ", ["c"]),
]


def main():
    random.seed(42)
    if not INPUT_PATH.exists():
        raise FileNotFoundError(f"Missing {INPUT_PATH}")

    raw_rows = [json.loads(line) for line in INPUT_PATH.read_text(encoding="utf-8").splitlines() if line.strip()]
    seen = set()
    augmented = []

    def add_row(direction: str, style: str, inp: str, target: str):
        key = (direction, inp.strip().lower(), target.strip())
        if not inp.strip() or not target.strip() or key in seen:
            return
        seen.add(key)
        augmented.append({
            "direction": direction,
            "style": style,
            "input": inp.strip(),
            "target": target.strip(),
        })

    for row in raw_rows:
        direction = row["direction"]
        style = row.get("style", "chat")
        inp = row["input"]
        target = row["target"]

        add_row(direction, style, inp, target)

        # Generate variants depending on direction
        if direction == "lao_to_karaoke":
            lao_text = inp
            kar_text = target
            for v in generate_lao_variants(kar_text):
                # Add reverse direction so the model learns to decode EVERY noisy chat spelling back to Lao!
                add_row("karaoke_to_lao", "chat-aug", v, lao_text)
            for sc in KNOWN_SHORTCUTS.get(lao_text, []):
                add_row("karaoke_to_lao", "slang-aug", sc, lao_text)
        elif direction == "karaoke_to_lao":
            kar_text = inp
            lao_text = target
            for v in generate_lao_variants(kar_text):
                add_row("karaoke_to_lao", "chat-aug", v, lao_text)

    # Add systematic Lao chat rhyme family examples (e.g. drk/dok -> ດອກ, nrn/non -> ນອນ, etc.)
    for c_lao, c_rom in RHYME_CONSONANTS:
        for e_lao, e_roms in RHYME_ENDINGS:
            word_lao = c_lao + e_lao
            for e_rom in e_roms:
                add_row("karaoke_to_lao", "rhyme-aug", c_rom + e_rom, word_lao)
            add_row("lao_to_karaoke", "rhyme-aug", word_lao, c_rom + e_roms[0])

    with OUTPUT_PATH.open("w", encoding="utf-8") as f:
        for r in augmented:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")

    print(f"Loaded {len(raw_rows)} seed rows -> Generated {len(augmented)} augmented rows in {OUTPUT_PATH}")


if __name__ == "__main__":
    main()
