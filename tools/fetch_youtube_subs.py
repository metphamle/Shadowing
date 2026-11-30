#!/usr/bin/env python3
"""Tải phụ đề YouTube thật (kèm mốc thời gian) cho mọi video trong data/clips.json.

Chạy trên máy mở được YouTube, trong thư mục gốc của repo:
    python3 -m pip install -U yt-dlp
    python3 tools/fetch_youtube_subs.py

Kết quả: subs/<videoId>.<lang>.json, mỗi file là danh sách {start, end, text}.
Ưu tiên phụ đề do người làm; không có thì lấy phụ đề tự động (ghi "kind": "auto").
"""
import json, pathlib, re, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "subs"


def parse_vtt(text):
    def secs(t):
        p = t.replace(",", ".").split(":")
        if len(p) == 2:
            p = ["0"] + p
        return round(int(p[0]) * 3600 + int(p[1]) * 60 + float(p[2]), 3)
    cues, last = [], None
    for block in re.split(r"\n\s*\n", text):
        m = re.search(r"((?:\d+:)?\d+:\d+[.,]\d+)\s+-->\s+((?:\d+:)?\d+:\d+[.,]\d+)", block)
        if not m:
            continue
        lines = [re.sub(r"<[^>]+>", "", l).strip() for l in block[m.end():].strip().splitlines()]
        line = " ".join(l for l in lines if l).strip()
        if not line or line == last:
            continue
        last = line
        cues.append({"start": secs(m.group(1)), "end": secs(m.group(2)), "text": line})
    return cues


def fetch(vid, lang):
    with tempfile.TemporaryDirectory() as d:
        for kind, flag in (("manual", "--write-subs"), ("auto", "--write-auto-subs")):
            cmd = [sys.executable, "-m", "yt_dlp", "--skip-download", flag, "--sub-langs", f"{lang}.*,{lang}",
                   "--sub-format", "vtt", "-o", f"{d}/%(id)s.%(ext)s", f"https://www.youtube.com/watch?v={vid}"]
            subprocess.run(cmd, capture_output=True, text=True)
            files = sorted(pathlib.Path(d).glob(f"{vid}*.vtt"), key=lambda f: (len(f.name), f.name))
            if files:
                return kind, parse_vtt(files[0].read_text(encoding="utf-8", errors="replace"))
    return None, []


def main():
    clips = json.loads((ROOT / "data" / "clips.json").read_text(encoding="utf-8"))
    vids = {}
    for c in clips:
        vids.setdefault(c["source"]["videoId"], c["lang"])
    OUT.mkdir(exist_ok=True)
    ok = 0
    for i, (vid, lang) in enumerate(vids.items(), 1):
        out = OUT / f"{vid}.{lang}.json"
        if out.exists():
            ok += 1
            continue
        kind, cues = fetch(vid, lang)
        print(f"[{i}/{len(vids)}] {vid} {lang}: {kind or 'KHÔNG CÓ'} {len(cues)} dòng", flush=True)
        if cues:
            out.write_text(json.dumps({"videoId": vid, "lang": lang, "kind": kind, "cues": cues}, ensure_ascii=False), encoding="utf-8")
            ok += 1
    print(f"Xong: {ok}/{len(vids)} video có phụ đề, lưu trong {OUT}")


if __name__ == "__main__":
    main()
