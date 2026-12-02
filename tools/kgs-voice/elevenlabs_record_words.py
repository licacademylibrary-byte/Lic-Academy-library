# Records single-word lines (letter names, picture words): each word is said at the end of a short carrier sentence,
# the full sentence is checked with ElevenLabs Scribe (context makes the check reliable), then the word is cut out
# using ElevenLabs' own character timings. Up to 3 tries per word, alternating carrier sentences.
import json, re, sys, base64, uuid, difflib, subprocess, urllib.request
OUT = sys.argv[1]; IDS = sys.argv[2].split(','); VOICE = 'xpCw6Yn8B4V3UX75ltal'
lines = {l['id']: l for l in json.load(open('/home/user/Hussein-nejmeh/library-app/tools/kgs-voice/phrases.json'))['ar']}
LETTERS = set('ألف باء تاء ثاء جيم حاء خاء دال ذال راء زاي سين شين صاد ضاد طاء ظاء عين غين فاء قاف كاف لام ميم نون هاء واو ياء'.split())
LEADS = {True: ['اِسْمُ هَذَا الْحَرْفِ: ', 'هَذَا هُوَ حَرْفُ: ', 'اِسْمَعْ جَيِّدًا، هَذَا الْحَرْفُ: '],
         False: ['اُنْظُرْ إِلَى الصُّورَةِ: ', 'هَذِهِ الصُّورَةُ اسْمُهَا: ', 'اِسْمَعْ جَيِّدًا: ']}
def norm(s):
    s = re.sub(r'[ً-ْٰـ]', '', s)
    for a, b in (('أ','ا'),('إ','ا'),('آ','ا'),('ة','ه'),('ى','ي')): s = s.replace(a, b)
    return re.sub(r'[^ء-ي ]', ' ', s).split()
def post(url, body, ctype):
    req = urllib.request.Request(url, data=body, headers={'xi-api-key': 'proxy-injected', 'Content-Type': ctype})
    for k in range(5):
        try: return json.load(urllib.request.urlopen(req, timeout=120))
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503): import time; time.sleep(5 * (k + 1)); continue
            raise
def tts(text):
    return post(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128',
                json.dumps({'text': text, 'model_id': 'eleven_v3', 'language_code': 'ar'}).encode(), 'application/json')
def scribe(raw):
    b = '----' + uuid.uuid4().hex
    head = (f'--{b}\r\nContent-Disposition: form-data; name="model_id"\r\n\r\nscribe_v1\r\n--{b}\r\nContent-Disposition: form-data; name="language_code"\r\n\r\nara\r\n'
            f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="a.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n').encode()
    return post('https://api.elevenlabs.io/v1/speech-to-text', head + raw + f'\r\n--{b}--\r\n'.encode(), f'multipart/form-data; boundary={b}')['text']
for i in IDS:
    l = lines[i]; word = l['say'].strip().rstrip('.!؟'); letter = l['key'].strip() in LETTERS
    target = norm(word)[0]; best = None
    for k, lead in enumerate(LEADS[letter]):
        d = tts(lead + word + '.'); raw = base64.b64decode(d['audio_base64'])
        heard = scribe(raw); words = norm(heard)
        ok = bool(words) and difflib.SequenceMatcher(None, words[-1], target).ratio() >= 0.75
        if not best or ok: best = (ok, heard, d, raw, len(lead))
        if ok: break
    ok, heard, d, raw, nlead = best
    al = d.get('normalized_alignment') or d['alignment']
    chars, starts, ends = al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']
    joined = ''.join(chars); pos = joined.rfind(word[:3]); pos = pos if pos >= 0 else min(nlead, len(starts) - 1)
    t0 = max(0, starts[pos] - 0.06); t1 = ends[-1] + 0.15
    subprocess.run(['ffmpeg','-v','error','-y','-i','pipe:0','-ss',f'{t0:.3f}','-to',f'{t1:.3f}','-af','afade=t=in:d=0.02,areverse,silenceremove=start_periods=1:start_threshold=-50dB,afade=t=in:d=0.03,areverse,adelay=60',
                    '-ac','1','-ar','24000','-b:a','48k', f'{OUT}/{i}.mp3'], input=raw, check=True)
    rec = {'id': i, 'word': l['key'], 'ok': ok, 'tries': k + 1, 'heard_in_sentence': heard, 'cut': [round(t0, 2), round(t1, 2)]}
    open(f'{OUT}/words.jsonl', 'a').write(json.dumps(rec, ensure_ascii=False) + '\n'); print(i, l['key'], 'OK' if ok else 'CHECK', k + 1, '|', heard, flush=True)
