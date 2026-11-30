"""Copies recorded narrator clips into public/kgs-voice/<lang>/ and writes public/kgs-voice/manifest.json.

Usage: python3 tools/kgs-voice/install_clips.py <lang> <folder of clips named like en-0001.mp3>
The manifest maps each exact spoken sentence (the key in phrases.json) to its clip file.
"""
import json, os, shutil, sys

lang, src = sys.argv[1], sys.argv[2]
root = os.path.dirname(os.path.abspath(__file__))
phrases = json.load(open(os.path.join(root, 'phrases.json'), encoding='utf-8'))[lang]
out = os.path.join(root, '..', '..', 'public', 'kgs-voice')
os.makedirs(os.path.join(out, lang), exist_ok=True)
man_path = os.path.join(out, 'manifest.json')
manifest = json.load(open(man_path, encoding='utf-8')) if os.path.exists(man_path) else {}
manifest[lang] = {}
missing = []
for x in phrases:
    for ext in ('.mp3', '.m4a', '.ogg'):
        f = os.path.join(src, x['id'] + ext)
        if os.path.exists(f):
            shutil.copyfile(f, os.path.join(out, lang, x['id'] + ext))
            manifest[lang][x['key']] = x['id'] + ext
            break
    else:
        missing.append(x['id'])
json.dump(manifest, open(man_path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(f'{lang}: {len(manifest[lang])} clips installed, {len(missing)} without a clip', missing[:10])
