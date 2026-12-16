"""Give every exported text box some horizontal slack.

open-slide's editable PPTX export sizes each text box to the exact ink width of
its text and relies on wrap="none". PowerPoint honours that, but Keynote /
Quick Look re-wrap text to the box width, so the last character of many lines
drops to a new line. Widening each box (anchored by its paragraph alignment)
changes nothing in PowerPoint and leaves room everywhere else.

Usage: python3 humanize/widen_textboxes.py <in.pptx> <out.pptx>
"""

import re
import sys
import zipfile

EMU_PER_PX = 12192000 / 1920  # 1920px canvas -> 16:9 slide width
SLIDE_W = 12192000
SCALE = 0.15  # +15% of the box width
MIN_PAD = int(24 * EMU_PER_PX)  # at least 24 canvas px

SP_RE = re.compile(r"<p:sp>.*?</p:sp>", re.S)
XFRM_RE = re.compile(r'<a:off x="(-?\d+)" y="(-?\d+)"/><a:ext cx="(\d+)" cy="(\d+)"/>')


def widen(sp: str) -> str:
    if 'txBox="1"' not in sp:
        return sp
    m = XFRM_RE.search(sp)
    if not m:
        return sp
    x, y, cx, cy = (int(v) for v in m.groups())
    algn = re.search(r'<a:pPr[^>]*\balgn="(\w+)"', sp)
    align = algn.group(1) if algn else "l"
    extra = max(int(cx * SCALE), MIN_PAD)
    if align == "ctr":
        nx, ncx = x - extra // 2, cx + extra
    elif align == "r":
        nx, ncx = x - extra, cx + extra
    else:
        nx, ncx = x, cx + extra
    # keep the box on the slide without moving the text anchor
    if nx < 0:
        if align == "ctr":
            trim = -nx
            nx, ncx = 0, ncx - 2 * trim
        else:
            ncx += nx
            nx = 0
    if nx + ncx > SLIDE_W:
        over = nx + ncx - SLIDE_W
        if align == "ctr":
            nx, ncx = nx + over, ncx - 2 * over
        else:
            ncx -= over
    if ncx < cx:  # never shrink below the original box
        return sp
    new = f'<a:off x="{nx}" y="{y}"/><a:ext cx="{ncx}" cy="{cy}"/>'
    return sp[: m.start()] + new + sp[m.end():]


def main(src: str, dst: str) -> None:
    zin = zipfile.ZipFile(src)
    zout = zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED)
    changed = 0
    for item in zin.infolist():
        data = zin.read(item.filename)
        if re.fullmatch(r"ppt/slides/slide\d+\.xml", item.filename):
            xml = data.decode("utf-8")
            new = SP_RE.sub(lambda m: widen(m.group(0)), xml)
            changed += sum(1 for a, b in zip(SP_RE.findall(xml), SP_RE.findall(new)) if a != b)
            data = new.encode("utf-8")
        zout.writestr(item, data)
    zout.close()
    print(f"widened {changed} text boxes -> {dst}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
