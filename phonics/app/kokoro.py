"""Render a US word to stdout, or rebuild the comparison set with no arguments."""
import io, sys
import json
import wave
from pathlib import Path
import numpy as np
import onnxruntime as ort

root = Path.home() / 'Library/Application Support/phonics/kokoro'
out = root / 'samples'
out.mkdir(exist_ok=True)
# Oxford notation, followed by Kokoro's American English phoneme tokens.
pairs = [
    ('假词', [('snarp','snɑːrp','snˈɑɹp'), ('snorp','snɔːrp','snˈɔɹp')]),
    ('单音', [('', 'ɑːr','ˈɑɹ'), ('','ɔːr','ˈɔɹ')]),
    ('真词', [('park','pɑːrk','pˈɑɹk'), ('pork','pɔːrk','pˈɔɹk')]),
    ('单音', [('', 'ʊ','ˈʊ'), ('','uː','ˈu')]),
    ('单音', [('', 'ɑː','ˈɑ'), ('','ʌ','ˈʌ')]),
    ('单音', [('', 'ɪ','ˈɪ'), ('','iː','ˈi')]),
    ('真词', [('full','fʊl','fˈʊl'), ('fool','fuːl','fˈul')]),
    ('真词', [('hot','hɑːt','hˈɑt'), ('hut','hʌt','hˈʌt')]),
    ('真词', [('sit','sɪt','sˈɪt'), ('seat','siːt','sˈit')]),
]
model = ort.InferenceSession(str(root / 'model_quantized.onnx'), providers=['CPUExecutionProvider'])
vocab = json.loads((root / 'kokoro.json').read_text())['vocab']
voice = np.fromfile(root / 'af_heart.bin', dtype=np.float32).reshape(-1,256)
def render(tokens, speed):
    ids = [vocab[c] for c in tokens]
    data = model.run(None, dict(input_ids=np.array([[0,*ids,0]],np.int64),
                                style=voice[[len(ids)]],speed=np.array([speed],np.float32)))[0].flatten()
    if not np.isfinite(data).all() or np.max(np.abs(data)) < .01:
        raise ValueError(tokens)
    # Remove long padding for quick A/B playback, retaining quiet onsets.
    active = np.flatnonzero(np.abs(data) > .003)
    data = data[max(0,active[0]-2400):active[-1]+3600]
    buf = io.BytesIO()
    with wave.open(buf, 'wb') as wav:
        wav.setparams((1,2,24000,0,'NONE',''))
        wav.writeframes((np.clip(data,-1,1)*32767).astype('<i2').tobytes())
    return buf.getvalue()


if len(sys.argv) > 1:
    sys.stdout.buffer.write(render(sys.argv[1], float(sys.argv[2])))
    sys.exit()

groups = []
for category, pair in pairs:
    items = []
    for word, ipa, tokens in pair:
        key = len(groups)*2 + len(items)
        (out / f'{key}.wav').write_bytes(render(tokens, 1.0))
        items.append(dict(id=key, word=word, ipa=ipa))
        print(key, ipa)
    groups.append(dict(category=category,items=items))
(out / 'index.json').write_text(json.dumps(groups,ensure_ascii=False))
