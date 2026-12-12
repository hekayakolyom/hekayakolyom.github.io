#!/usr/bin/env python3
"""بيحدّث sw.js: قائمة الملفات اللي بتتخزن أوفلاين + رقم النسخة.

شغّله بعد أي إضافة أو تغيير في ملفات الموقع:
    python3 _tools/build_sw.py
لو الملفات اتغيرت (صور/أصوات/صفحات)، رقم النسخة بيتغير لوحده، والموبايل
بينزّل النسخة الجديدة أوتوماتيك.
"""
import hashlib, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SW = ROOT / 'sw.js'
SKIP_TOP = {'README.md', '.nojekyll', 'sw.js', '.gitignore',
            'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'}
TYPES = {'.html', '.css', '.js', '.png', '.jpg', '.jpeg', '.svg', '.webp',
         '.mp3', '.woff2', '.webmanifest', '.ico', '.json'}


SKIP_EXT = {'.jpg', '.jpeg'}  # الصور القديمة اتشالت، مفيش داعي تتحفظ أوفلاين


def collect():
    files = []
    for p in sorted(ROOT.rglob('*')):
        if p.is_dir() or '.git' in p.parts:
            continue
        rel = p.relative_to(ROOT).as_posix()
        if rel in SKIP_TOP or rel.startswith('_tools/'):
            continue
        if p.suffix.lower() in TYPES and p.suffix.lower() not in SKIP_EXT:
            files.append((rel, p.stat().st_size))
    return files


def main():
    files = collect()
    h = hashlib.sha1()
    for rel, size in files:
        h.update(f'{rel}:{size}\n'.encode())
    version = 'h' + h.hexdigest()[:10]

    src = SW.read_text(encoding='utf-8')
    src = re.sub(r"const VERSION = '[^']*';", f"const VERSION = '{version}';", src, count=1)
    listing = '[\n' + ',\n'.join(f"'{rel}'" for rel, _ in files) + '\n]'
    src = re.sub(r'const PRECACHE = \[.*?\];', 'const PRECACHE = ' + listing + ';', src, count=1, flags=re.S)
    SW.write_text(src, encoding='utf-8')
    total = sum(s for _, s in files)
    print(f'sw.js: {len(files)} ملف، {total/1048576:.1f} ميجا، نسخة {version}')


if __name__ == '__main__':
    main()
