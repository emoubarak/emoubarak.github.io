#!/usr/bin/env python3
"""Collect engineering postings from the public APIs of careers pages (Ashby, Greenhouse, Lever). Free, no key.

  python3 collect.py            download (raw archive in postings/raw/<date>/), then analyze
  python3 collect.py --replay   analyze the last archive without network

The companies to read and the titles to keep are in market.toml. Output: postings/all.json.
"""
import argparse
import collections
import concurrent.futures as cf
import datetime as dt
import gzip
import html
import json
import re
import sys
import urllib.request as ur

import common

API = {"a": "https://api.ashbyhq.com/posting-api/job-board/{}?includeCompensation=true",
       "g": "https://boards-api.greenhouse.io/v1/boards/{}/jobs?content=true",
       "l": "https://api.lever.co/v0/postings/{}?mode=json"}
BOARDS = {"a": "ashby", "g": "greenhouse", "l": "lever"}


def fetch(url):
    try:
        with ur.urlopen(ur.Request(url, headers={"User-Agent": "cv-adapt/1.0"}), timeout=40) as r:
            return r.read()
    except (OSError, ValueError):
        return None


def download():
    folder = common.folder("postings", "raw", dt.date.today().isoformat())
    pages = [(kind, company, API[kind].format(company)) for kind, board in BOARDS.items()
             for company in sorted(set(common.market()["companies"].get(board, "").split()))]
    read = 0
    with cf.ThreadPoolExecutor(16) as pool:
        for (kind, company, _), body in zip(pages, pool.map(lambda p: fetch(p[2]), pages)):
            if body:
                read += 1
                (folder / f"{kind}-{company}.json.gz").write_bytes(gzip.compress(body))
    if rates := fetch("https://api.frankfurter.dev/v1/latest?base=USD"):
        (folder / "rates.json").write_bytes(rates)
    print(f"{read} careers pages read out of {len(pages)} tried")
    return folder


def plain(h):
    return re.sub(r"\s+", " ", re.sub("<[^>]+>", " ", html.unescape(html.unescape(h or "")))).strip()


def normalize(folder):
    out = {}
    for f in sorted(folder.glob("*.json.gz")):
        k, o = f.name[:-8].split("-", 1)
        j = json.loads(gzip.decompress(f.read_bytes()))
        for x in (j if isinstance(j, list) else j.get("jobs", [])):
            if k == "a":
                r = dict(title=x["title"], locations=[x.get("location") or ""] + [s.get("location") or "" for s in x.get("secondaryLocations") or []],
                         remote=bool(x.get("isRemote")), mode=x.get("workplaceType") or "", url=x["jobUrl"],
                         pay=(x.get("compensation") or {}).get("compensationTierSummary") or "", text=x.get("descriptionPlain") or "", date=(x.get("publishedAt") or "")[:10])
            elif k == "g":
                l = (x.get("location") or {}).get("name") or ""
                r = dict(title=x["title"], locations=[l], remote="remote" in l.lower(), mode="", url=x["absolute_url"], pay="", text=plain(x.get("content")), date=(x.get("first_published") or x.get("updated_at") or "")[:10])
            else:
                c = x.get("categories") or {}
                s = x.get("salaryRange") or {}
                r = dict(title=x["text"], locations=c.get("allLocations") or [c.get("location") or ""], remote=x.get("workplaceType") == "remote", mode=x.get("workplaceType") or "", url=x["hostedUrl"],
                         pay=f"{s.get('currency')} {s.get('min')} - {s.get('max')}" if s.get("min") and "year" in (s.get("interval") or "") else "",
                         text=(x.get("descriptionPlain") or "") + " " + " ".join(plain(q.get("content")) for q in x.get("lists") or []) + " " + (x.get("additionalPlain") or ""), date=dt.datetime.fromtimestamp(x["createdAt"] / 1000, dt.timezone.utc).date().isoformat() if x.get("createdAt") else "")
            r["company"] = o
            out[r["url"]] = r
    return list(out.values())


SYMBOLS = {"US$": "USD", "CA$": "CAD", "C$": "CAD", "S$": "SGD", "A$": "AUD", "$": "USD", "€": "EUR", "£": "GBP"}
AMOUNT = re.compile(r"(?P<d>US\$|CA\$|C\$|S\$|A\$|\$|€|£|\b(?:USD|CAD|SGD|AUD|EUR|GBP|CHF)\s?\$?)\s?(?P<a>\d{2,3}(?:[.,]\d{3})+|\d{2,3}(?:\.\d)?\s?[kK])(?:\.00)?(?P<s>\s?(?:USD|CAD|SGD|AUD|EUR|GBP|CHF))?")


def amounts(t, locations, rates):
    """Plausible yearly salaries in USD, from the currency of the text; a bare "$" is CAD or SGD when the job is only there."""
    l = " ".join(locations).lower()
    v = []
    for m in AMOUNT.finditer(t):
        dv = (m["s"] or "").strip() or SYMBOLS.get(m["d"].strip(), m["d"].strip(" $"))
        if m["d"].strip() == "$" and not m["s"]:
            if re.search(r"canada|toronto|vancouver|montreal", l) and not re.search(r"united states|\busa?\b|san francisco|new york|, ca\b", l): dv = "CAD"
            elif "singapore" in l and "united states" not in l: dv = "SGD"
        a = m["a"].replace(" ", "")
        n = float(a[:-1]) * 1000 if a[-1] in "kK" else float(re.sub(r"[.,]", "", a))
        if 40000 <= n <= 900000:
            v.append((round(n / rates.get(dv, 1)), dv, m.start()))
    return v


VISA_WORD = re.compile(r"\bvisas?\b|sponsor|work authori[sz]ation|authori[sz]ed to work|right to work|h-?1b", re.I)
NOT_VISA = re.compile(r"export|employer[- ]sponsored|company[- ]sponsored|paid sponsorship|sponsorship partner|sponsorships team|engineer - sponsorships|mastercard|visa inc|sponsorships? (?:team|deal|sales|manager)|executive sponsor|project sponsor|sponsors? and|event", re.I)
VISA_NO = re.compile(r"sponsorship (?:is |are )?(?:currently )?not |unable to sponsor|independently authori|(?:\bnot|unable|cannot|can't|can’t|don't|don’t|doesn't|won't|won’t)\b[^.]{0,45}(?:sponsor|visa)|\bno\b[^.]{0,15}(?:sponsor|visa)|without[^.]{0,40}sponsor|must (?:be |have )[^.]{0,30}(?:authori|right to work)")
VISA_SURE = re.compile(r"do sponsor (?:visas|and take over)|happy to sponsor|we can sponsor visas")
VISA_YES = re.compile(r"(?:\bwe|\bdo|\bcan|\bwill|offer|provide|happy|able)\b[^.]{0,50}sponsor|sponsorship (?:is |are )?(?:available|offered|provided|supported)|^\W*visa sponsorships?\W*$|(?:^| \. )\W*visa sponsorships?\W*(?: \. |$)|sponsor visas|visa (?:support|assistance|sponsorship)|(?:sponsor|provide|offer)[^.]{0,20} visa")


def visa_sentences(t):
    """Sentences about work visas: find the word, then take the sentence around it (fast)."""
    out = []
    for m in VISA_WORD.finditer(t):
        a = max(t.rfind(c, max(0, m.start() - 160), m.start()) for c in ".;•!\n") + 1 or max(0, m.start() - 160)
        ends = [i for i in (t.find(c, m.end(), m.end() + 160) for c in ".;•!\n") if i >= 0]
        p = t[a:min(ends) if ends else m.end() + 160].strip()
        if p not in out and not NOT_VISA.search(p) and not re.search(r"visa, |and VISA\b", p):
            out.append(p)
    return out[:6]


ZONES = dict(usa=r"united states|\busa?\b|san francisco|new york|seattle|austin|boston|palo alto|mountain view|, (?:ca|ny|wa|tx|ma|co|il)\b|north america|americas",
             canada=r"canada|toronto|vancouver|montreal|ottawa|north america", singapore=r"singapore|apac", uk=r"london|united kingdom|\buk\b", switzerland=r"zurich|zürich|switzerland|geneva",
             france=r"france|paris", europe=r"europe|emea|\beu\b|berlin|munich|amsterdam|dublin|madrid|barcelona|lisbon|stockholm|germany|spain|ireland|netherlands|poland|portugal",
             australia=r"australia|sydney|melbourne", emirates=r"dubai|abu dhabi|emirates", india=r"india|bangalore|bengaluru", japan=r"tokyo|japan")


def analyze(folder):
    market = common.market()
    keep, drop = (re.compile(market["titles"][k], re.I) for k in ("keep", "drop"))
    home = market["home"]
    reachable = re.compile(home["remote"], re.I)
    rates = json.loads((folder / "rates.json").read_text())["rates"] if (folder / "rates.json").exists() else {}
    rates["USD"] = 1
    postings = [p for p in normalize(folder) if p["company"] not in market["companies"].get("skip", [])]
    kept = [p for p in postings if keep.search(p["title"]) and not drop.search(p["title"])]
    for p in kept:
        text, where = p["text"], " | ".join(p["locations"]).lower()
        pay = amounts(p["pay"], p["locations"], rates) or amounts(text, p["locations"], rates)
        p["usd"] = [min(x[0] for x in pay), max(x[0] for x in pay)] if pay else None
        p["currencies"] = sorted({x[1] for x in pay})
        p["years"] = [int(a) for a in re.findall(r"(\d{1,2})\s?\+?\s*(?:or more |(?:-|–|to)\s*\d+\+? )?years", text) if int(a) <= 15][:4]
        p["visa"] = visa_sentences(text)
        visa = " . ".join(p["visa"]).lower()
        p["visa_no"] = bool(VISA_NO.search(visa)) and not VISA_SURE.search(visa)
        p["visa_yes"] = not p["visa_no"] and bool(VISA_YES.search(visa))
        on_site = p["mode"].lower() in ("hybrid", "onsite", "on-site") or bool(re.search(r"hybrid|on-?site", where))
        p["remote"] = remote = (p["remote"] or "remote" in where) and not on_site
        p["zones"] = zones = [z for z, rule in ZONES.items() if re.search(rule, where)]
        # several zones and one salary range: it often holds for the United States only, to read on the posting
        p["check_pay"] = bool(p["usd"]) and len(zones) > 1
        p["stale"] = bool(p["date"]) and (dt.date.fromisoformat(folder.name) - dt.date.fromisoformat(p["date"])).days > 120
        p["access"] = ("remote_from_home" if remote and reachable.search(where) else "on_site_home" if home["zone"] in zones else "visa_offered" if p["visa_yes"]
                       else "visa_refused" if p["visa_no"] else "remote_elsewhere" if remote else zones[0] if len(zones) == 1 and zones[0] in home.get("open", []) else "to_check")
    (common.folder("postings") / "all.json").write_text(json.dumps(kept, ensure_ascii=False, indent=0))
    print(len({p["company"] for p in postings}), "companies,", len(postings), "postings,", len(kept), "kept by title,", sum(bool(p["usd"]) for p in kept), "with a salary")
    print(collections.Counter(p["access"] for p in kept).most_common())
    print(collections.Counter(z for p in kept for z in p["zones"]).most_common())


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("--replay", action="store_true")
    if a.parse_args().replay:
        archives = sorted(x for x in common.folder("postings", "raw").iterdir() if x.is_dir())
        analyze(archives[-1] if archives else sys.exit("no archive yet: run without --replay"))
    else:
        analyze(download())


if __name__ == "__main__":
    main()
