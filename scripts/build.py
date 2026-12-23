"""Zero-dependency static build script for Nabila Sharif's portfolio.

Copies site files into `dist/` and flattens `public/` to the root of `dist/`
so URLs like `/resume/Nabila-Sharif-Resume.pdf` and `/images/...` match
Netlify production routing cleanly.

Also generates `dist/assets/js/asset-manifest.js` based on which optional
user-supplied files currently exist in `public/` so missing assets never
trigger browser 404 console errors.
"""

from __future__ import annotations

import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
PUBLIC = ROOT / "public"


def build() -> None:
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir(parents=True, exist_ok=True)

    # 1. Copy core pages and assets
    shutil.copy2(ROOT / "index.html", DIST / "index.html")
    if (ROOT / "projects").is_dir():
        shutil.copytree(ROOT / "projects", DIST / "projects")
    if (ROOT / "assets").is_dir():
        shutil.copytree(ROOT / "assets", DIST / "assets")
    if (ROOT / "_redirects").is_file():
        shutil.copy2(ROOT / "_redirects", DIST / "_redirects")

    # 2. Flatten public/ into dist/ root
    if PUBLIC.is_dir():
        for item in PUBLIC.rglob("*"):
            if item.is_file():
                rel = item.relative_to(PUBLIC)
                dest = DIST / rel
                dest.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(item, dest)

    # 3. Generate asset manifest based on real existing files
    def find_image(stems: tuple[str, ...]) -> tuple[bool, str]:
        images_dir = PUBLIC / "images"
        exts = (".png", ".jpg", ".jpeg", ".webp")
        # Exact preferred filenames first
        for stem in stems:
            for ext in exts:
                candidate = images_dir / f"{stem}{ext}"
                if candidate.is_file():
                    return True, f"/images/{candidate.name}"
        # Fallback: match any photo containing "profile" or "nabila" for the profile slot
        if "profile" in stems and images_dir.is_dir():
            for f in sorted(images_dir.iterdir()):
                if f.is_file() and f.suffix.lower() in exts:
                    name_low = f.name.lower()
                    if any(k in name_low for k in ("profile", "nabila", "photo", "portrait")):
                        safe_name = f"profile{f.suffix.lower()}"
                        shutil.copy2(f, DIST / "images" / safe_name)
                        return True, f"/images/{safe_name}"
        return False, f"/images/{stems[0]}.png"

    profile_ok, profile_path = find_image(("profile",))
    hospital_ok, hospital_path = find_image(("hospital-project",))
    medi_ok, medi_path = find_image(("mediconnect",))
    campus_ok, campus_path = find_image(("campus-hub",))

    resume_file = PUBLIC / "resume" / "Nabila-Sharif-Resume.pdf"
    resume_ok = resume_file.is_file()
    resume_path = "/resume/Nabila-Sharif-Resume.pdf"
    if not resume_ok and (PUBLIC / "resume").is_dir():
        pdfs = sorted((PUBLIC / "resume").glob("*.pdf"))
        if pdfs:
            shutil.copy2(pdfs[0], DIST / "resume" / "Nabila-Sharif-Resume.pdf")
            resume_ok = True

    manifest = {
        "profile": profile_ok,
        "hospital": hospital_ok,
        "mediconnect": medi_ok,
        "campus": campus_ok,
        "resume": resume_ok,
        "resumePath": resume_path,
        "profilePath": profile_path,
        "hospitalPath": hospital_path,
        "mediconnectPath": medi_path,
        "campusPath": campus_path,
    }

    manifest_path = DIST / "assets" / "js" / "asset-manifest.js"
    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest_path.write_text(
        "/* Generated automatically by scripts/build.py */\n"
        f"window.PORTFOLIO_ASSETS = {json.dumps(manifest, indent=2)};\n",
        encoding="utf-8",
    )

    print("Build complete -> dist/")
    print("Detected optional user assets:")
    for key in ("profile", "hospital", "mediconnect", "campus", "resume"):
        status = "FOUND" if manifest[key] else "not yet added (using graceful fallback)"
        print(f"  - {key}: {status}")


if __name__ == "__main__":
    build()
