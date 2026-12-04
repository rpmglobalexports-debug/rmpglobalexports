#!/usr/bin/env python3
"""
Submit one or more URLs to IndexNow (Bing, Yandex, and other participating
search engines) so they get crawled fast instead of waiting for a scheduled
recrawl.

Usage:
    python3 scripts/indexnow_submit.py https://rpmglobalexports.com/blogs/new-post.html
    python3 scripts/indexnow_submit.py url1 url2 url3 ...

Run this once after pushing any new or changed page (a new blog post, a
fixed redirect, an updated product page). No API key/account needed beyond
the key file already published at the site root.
"""
import json
import sys
import urllib.request

HOST = "rpmglobalexports.com"
KEY = "2767a5c7033e5840d35aafcc084040ae"
KEY_LOCATION = f"https://{HOST}/{KEY}.txt"
ENDPOINT = "https://api.indexnow.org/indexnow"


def submit(urls):
    payload = {
        "host": HOST,
        "key": KEY,
        "keyLocation": KEY_LOCATION,
        "urlList": urls,
    }
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        ENDPOINT,
        data=data,
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            print(f"Submitted {len(urls)} URL(s). Status: {resp.status}")
            body = resp.read().decode("utf-8", errors="ignore")
            if body.strip():
                print(body)
    except urllib.error.HTTPError as e:
        print(f"HTTP error {e.code}: {e.reason}")
        print(e.read().decode("utf-8", errors="ignore"))
        sys.exit(1)
    except Exception as e:
        print(f"Request failed: {e}")
        sys.exit(1)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    urls = sys.argv[1:]
    for u in urls:
        if not u.startswith(f"https://{HOST}") and not u.startswith(f"http://{HOST}"):
            print(f"Warning: {u} is not on {HOST} — IndexNow submissions must match the key's host.")
    submit(urls)
