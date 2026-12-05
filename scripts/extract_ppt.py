#!/usr/bin/env python3
"""Extract text from the KD Express PPTX for content review.

This script is intentionally read-only against the PPTX. It prints slide text so
editors can compare seeded website copy with the source deck.
"""
from pathlib import Path
from zipfile import ZipFile
import re
import sys
import xml.etree.ElementTree as ET

ppt = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("KD_Express_Lao.pptx")
ns = {"a": "http://schemas.openxmlformats.org/drawingml/2006/main"}
with ZipFile(ppt) as zf:
    slides = sorted(
        [name for name in zf.namelist() if re.match(r"ppt/slides/slide\d+\.xml$", name)],
        key=lambda name: int(re.search(r"(\d+)", name).group(1)),
    )
    for index, name in enumerate(slides, start=1):
        root = ET.fromstring(zf.read(name))
        texts = [node.text.strip() for node in root.findall(".//a:t", ns) if node.text and node.text.strip()]
        print(f"--- slide {index} ---")
        print(" | ".join(texts))
