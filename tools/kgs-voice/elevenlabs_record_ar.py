# Records every Arabic KGS narrator line with the ElevenLabs teacher voice, checks each by transcription, retries bad takes.
import json, os, re, sys, subprocess, difflib, threading, urllib.request, numpy as np
from concurrent.futures import ThreadPoolExecutor
OUT = sys.argv[1]; VOICE = 'xpCw6Yn8B4V3UX75ltal'
lines = json.load(open('/home/user/Hussein-nejmeh/library-app/tools/kgs-voice/phrases.json'))['ar']
only = set(sys.argv[2].split(',')) if len(sys.argv) > 2 else None
from faster_whisper import WhisperModel
asr = WhisperModel('base', compute_type='int8'); asr_lock = threading.Lock()
def norm(s):
    s = re.sub(r'[ً-ْٰـ]', '', s)
    for a, b in (('أ','ا'),('إ','ا'),('آ','ا'),('ة','ه'),('ى','ي')): s = s.replace(a, b)
    return re.sub(r'[^ء-ي]', '', s)
def tts(text):
    body = json.dumps({'text': text, 'model_id': 'eleven_v3', 'language_code': 'ar'}).encode()
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_128', data=body,
        headers={'xi-api-key': 'proxy-injected', 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=120) as r: return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503): import time; time.sleep(5 * (attempt + 1)); continue
            raise RuntimeError(f'{e.code} {e.read()[:300]}')
    raise RuntimeError('gave up')
def check(raw, text):
    pcm = subprocess.run(['ffmpeg','-v','error','-i','pipe:0','-f','f32le','-ac','1','-ar','16000','-'], input=raw, capture_output=True).stdout
    with asr_lock:
        segs, _ = asr.transcribe(np.frombuffer(pcm, np.float32), language='ar')
        heard = ''.join(x.text for x in segs)
    return difflib.SequenceMatcher(None, norm(heard), norm(text)).ratio(), heard
log_lock = threading.Lock()
def one(l):
    mp3 = f"{OUT}/{l['id']}.mp3"
    if os.path.exists(mp3) and not only: return
    best = None
    for k in range(3):
        raw = tts(l['say']); r, heard = check(raw, l['say'])
        if not best or r > best[0]: best = (r, heard, raw, k + 1)
        if r >= 0.8 or len(norm(l['say'])) <= 4: break   # very short lines (letter names) are judged by ear, not by the transcriber
    subprocess.run(['ffmpeg','-v','error','-y','-i','pipe:0','-af','silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,adelay=60',
                    '-ac','1','-ar','24000','-b:a','48k', mp3], input=best[2], check=True)
    rec = {'id': l['id'], 'score': round(best[0], 2), 'takes': best[3], 'heard': best[1], 'text': l['key']}
    with log_lock:
        open(f'{OUT}/report.jsonl', 'a').write(json.dumps(rec, ensure_ascii=False) + '\n'); print(l['id'], rec['score'], rec['takes'], flush=True)
todo = [l for l in lines if (not only or l['id'] in only)]
with ThreadPoolExecutor(3) as ex: list(ex.map(one, todo))
print('done', len(todo))
