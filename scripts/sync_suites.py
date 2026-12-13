#!/usr/bin/env python3
"""
PrepSelf Suite Synchronization Tool
Synchronizes compiled bundles and updated static material from standalone scratch repositories
into prepself/suites/ with uniform canonicals, robots tags, GA4 tracking, and noscript backlinks.
"""

import sys
import shutil
import re
import pathlib

# Ensure UTF-8 output on Windows consoles
if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

PREPSELF_ROOT = pathlib.Path(__file__).resolve().parent.parent
SCRATCH_ROOT = PREPSELF_ROOT.parent
SUITES_ROOT = PREPSELF_ROOT / "suites"

GA_SNIPPET = """  <!-- Google Analytics Tracking (G-B0Z2G21W4F) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-B0Z2G21W4F"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-B0Z2G21W4F');
  </script>"""

NOSCRIPT_SNIPPET = """<noscript><div style="padding:14px;background:#1E293B;color:#F8FAFC;text-align:center;font-size:13px;font-family:sans-serif">JavaScript is required to run this interactive exam suite. Return to <a href="../../study-modules.html" style="color:#60A5FA;text-decoration:underline">PrepSelf 27 Master Suites</a> or <a href="../../index.html" style="color:#60A5FA;text-decoration:underline">Homepage</a>.</div></noscript>"""

ROBOTS_TAG = '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">'

DIST_SUITES = [
    ("bank-quant-repo", "bank-quant"),
    ("bank-reasoning-master", "bank-reasoning-master"),
    ("banking-awareness-master", "banking-awareness-master"),
    ("computer-awareness-master", "computer-awareness-master"),
    ("cuet-master-india", "cuet-master-india"),
    ("defence-exams-india", "defence-exams-india"),
    ("engineering-entrance-master", "engineering-entrance-master"),
    ("english-master", "english-master"),
    ("general-awareness-master", "general-awareness-master"),
    ("general-science-teaching-master", "general-science-teaching-master"),
    ("geography-of-india", "geography-of-india"),
    ("gs2-master", "gs2-master"),
    ("gs3-master", "gs3-master"),
    ("gs4-master", "gs4-master"),
    ("india-n-world", "india-n-world"),
    ("law-entrance-master", "law-entrance-master"),
    ("mba-entrance-master", "mba-entrance-master"),
    ("neet-master", "neet-master"),
    ("professional-certifications-india", "professional-certifications-india"),
    ("rrb-master-india", "rrb-master-india"),
    ("ssc-master-india", "ssc-master-india"),
    ("up-teacher-master", "up-teacher-master"),
    ("upprpb-master", "upprpb-master"),
    ("uppsc-ro-aro-master", "uppsc-ro-aro-master"),
    ("upsssc-pet-master", "upsssc-pet-master"),
]


def clean_and_stamp_html(html_path: pathlib.Path, canonical_url: str, is_error_page: bool = False):
    """Ensures canonical, robots, GA4 snippet, noscript tag, and removes dummy AdSense."""
    content = html_path.read_text(encoding="utf-8", errors="ignore")

    # 1. Remove placeholder AdSense
    content = re.sub(r'\s*<!-- Google AdSense -->\s*<script[^>]*adsbygoogle[^>]*></script>', '', content)
    content = re.sub(r'\s*<script[^>]*ca-pub-X+[^>]*></script>', '', content)

    if not is_error_page:
        # 2. Canonical tag
        canon_match = re.search(r'<link\s+rel=["\']canonical["\']\s+href=["\']([^"\']+)["\']', content, re.I)
        if canon_match:
            content = content.replace(canon_match.group(0), f'<link rel="canonical" href="{canonical_url}"')
        else:
            if "</head>" in content:
                content = content.replace("</head>", f'    <link rel="canonical" href="{canonical_url}">\n</head>', 1)

        # 3. Robots meta tag
        if 'name="robots"' not in content and "name='robots'" not in content:
            if "</head>" in content:
                content = content.replace("</head>", f'    {ROBOTS_TAG}\n</head>', 1)

    # 4. GA4 tracking
    if "G-B0Z2G21W4F" not in content:
        if "</head>" in content:
            content = content.replace("</head>", f"{GA_SNIPPET}\n</head>", 1)

    # 5. Noscript tag inside body
    if "<noscript>" not in content:
        body_idx = content.find("<body")
        if body_idx != -1:
            body_close = content.find(">", body_idx)
            if body_close != -1:
                content = content[:body_close+1] + "\n    " + NOSCRIPT_SNIPPET + content[body_close+1:]

    html_path.write_text(content, encoding="utf-8")


def sync_dist_suite(src_repo_name: str, suite_name: str):
    """Sync a Vite/React repo whose build output is in dist/."""
    src_dist = SCRATCH_ROOT / src_repo_name / "dist"
    dst_suite = SUITES_ROOT / suite_name

    if not src_dist.exists():
        print(f"[SKIP] Source dist not found: {src_dist}")
        return

    print(f"[*] Syncing dist suite: {src_repo_name} -> suites/{suite_name}")
    dst_suite.mkdir(parents=True, exist_ok=True)

    # 1. Clean obsolete files in dst_suite/assets (and root non-dot files removed from src_dist)
    src_assets = src_dist / "assets"
    dst_assets = dst_suite / "assets"
    if src_assets.exists() and dst_assets.exists():
        src_asset_names = {p.name for p in src_assets.iterdir() if p.is_file()}
        for old_file in list(dst_assets.iterdir()):
            if old_file.is_file() and old_file.name not in src_asset_names:
                print(f"  - Removing obsolete asset: {old_file.name}")
                old_file.unlink()

    src_root_files = {p.name for p in src_dist.iterdir() if p.is_file()}
    for old_root in list(dst_suite.iterdir()):
        if old_root.is_file() and not old_root.name.startswith(".") and old_root.name not in src_root_files:
            print(f"  - Removing obsolete root file: {old_root.name}")
            old_root.unlink()

    # 2. Recursively copy all files in src_dist (assets/, data/, fonts/, root files, etc.)
    for f in src_dist.rglob("*"):
        if f.is_file():
            rel = f.relative_to(src_dist)
            if any(part.startswith(".") for part in rel.parts):
                continue
            target = dst_suite / rel
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(f, target)

    # 3. Clean and stamp index.html (and 404.html if present)
    canon = f"https://prepself.in/suites/{suite_name}/"
    clean_and_stamp_html(dst_suite / "index.html", canon)
    if (dst_suite / "404.html").exists():
        clean_and_stamp_html(dst_suite / "404.html", canon, is_error_page=True)
    print(f"  [OK] Synchronized and stamped suites/{suite_name}/")


def sync_editorial_hub():
    """Sync daily-editorial-hub static files."""
    src = SCRATCH_ROOT / "daily-editorial-hub"
    dst = SUITES_ROOT / "daily-editorial-hub"
    print(f"[*] Syncing daily-editorial-hub -> suites/daily-editorial-hub")
    dst.mkdir(parents=True, exist_ok=True)

    for fname in ["index.html", "sw.js"]:
        if (src / fname).exists():
            shutil.copy2(src / fname, dst / fname)

    for dirname in ["css", "js", "data"]:
        src_dir = src / dirname
        dst_dir = dst / dirname
        if src_dir.exists():
            dst_dir.mkdir(parents=True, exist_ok=True)
            for f in src_dir.rglob("*"):
                if f.is_file() and not any(p.startswith(".") for p in f.relative_to(src_dir).parts):
                    rel = f.relative_to(src_dir)
                    target = dst_dir / rel
                    target.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copy2(f, target)

    canon = "https://prepself.in/suites/daily-editorial-hub/"
    clean_and_stamp_html(dst / "index.html", canon)
    print("  [OK] Synchronized and stamped suites/daily-editorial-hub")


def sync_history_of_india():
    """Sync history-of-india multi-page curriculum."""
    src = SCRATCH_ROOT / "history-of-india"
    dst = SUITES_ROOT / "history-of-india"
    print(f"[*] Syncing history-of-india -> suites/history-of-india")
    dst.mkdir(parents=True, exist_ok=True)

    for h in src.glob("*.html"):
        shutil.copy2(h, dst / h.name)

    if (src / "README.md").exists():
        shutil.copy2(src / "README.md", dst / "README.md")

    for dirname in ["assets", "css", "data", "js"]:
        src_dir = src / dirname
        dst_dir = dst / dirname
        if src_dir.exists():
            dst_dir.mkdir(parents=True, exist_ok=True)
            for f in src_dir.rglob("*"):
                if f.is_file() and not any(p.startswith(".") for p in f.relative_to(src_dir).parts):
                    rel = f.relative_to(src_dir)
                    target = dst_dir / rel
                    target.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copy2(f, target)

    for h in dst.glob("*.html"):
        if h.name == "index.html":
            canon = "https://prepself.in/suites/history-of-india/"
        else:
            canon = f"https://prepself.in/suites/history-of-india/{h.name}"
        clean_and_stamp_html(h, canon)

    print(f"  [OK] Synchronized and stamped {len(list(dst.glob('*.html')))} HTML pages in suites/history-of-india")


def main():
    print("=== PrepSelf Suites Sync & Integration Tool ===")
    for src_repo, suite_name in DIST_SUITES:
        sync_dist_suite(src_repo, suite_name)
    sync_editorial_hub()
    sync_history_of_india()
    print("\n✅ All 27 suites synchronized and stamped.")


if __name__ == "__main__":
    main()
