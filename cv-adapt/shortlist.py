#!/usr/bin/env python3
"""Keep the postings that match the profile, count what they ask for, compare pay and real access.

  python3 shortlist.py        read postings/all.json, write postings/target.json and print the summary

Job families, excluded titles, skills and the experience limit are in market.toml.
"""
import argparse
import collections
import json
import re
import statistics as st

import common


def family(title):
    market = common.market()
    if re.search(market["titles"]["out_of_scope"], title, re.I):
        return None
    return next((name for name, rule in market["families"].items() if re.search(rule, title, re.I)), None)


def middle(postings):
    pay = [(p["usd"][0] + p["usd"][1]) / 2 for p in postings if p["usd"]]
    return len(pay), st.median(pay) if pay else 0


def main():
    argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter).parse_args()
    market, folder = common.market(), common.folder("postings")
    limit, matching = market["max_years"], []
    # a rule starting with (?-i) is case sensitive: "Go" the language, not the verb
    rules = {k: re.compile(r.removeprefix("(?-i)"), 0 if r.startswith("(?-i)") else re.I) for k, r in market["skills"].items()}
    for p in json.loads((folder / "all.json").read_text()):
        if not (f := family(p["title"])):
            continue
        p["family"] = f
        p["threshold"] = max(p["years"][:2]) if p["years"] else None
        p["skills"] = [k for k, r in rules.items() if r.search(p["text"])]
        matching.append(p)
    kept = [p for p in matching if p["threshold"] is None or p["threshold"] <= limit]
    (folder / "target.json").write_text(json.dumps(kept, ensure_ascii=False, indent=0))
    print(len(matching), "postings of a wanted family,", len(kept), f"asking for {limit} years at most or no number")
    families = {f: [p for p in kept if p["family"] == f] for f in market["families"]}
    for f, postings in families.items():
        n, pay = middle(postings)
        print(f"  {f:10} {len(postings):4} postings, {n:4} with pay, median middle of range {pay:,.0f} $")
    print("access:", collections.Counter(p["access"] for p in kept).most_common())
    for z in market.get("compare", []):
        alone = [p for p in kept if p["zones"] == [z]]
        n, pay = middle(alone)
        print(f"  {z:12} only: {len(alone):4} postings, {n:4} with pay, median {pay:,.0f} $, visa offered {sum(p['visa_yes'] for p in alone)}, refused {sum(p['visa_no'] for p in alone)}")
    print("requirements named (share of postings):")
    for skill, n in collections.Counter(s for p in kept for s in p["skills"]).most_common():
        print(f"  {skill:28} {n / len(kept):5.0%}  " + "  ".join(f"{f} {sum(skill in p['skills'] for p in ps) / max(1, len(ps)):4.0%}" for f, ps in families.items()))


if __name__ == "__main__":
    main()
