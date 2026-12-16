# Chinese (Simplified, Mandarin) version: zh/

The Chinese site lives in `zh/` and mirrors every English page with the same file name
(`zh/alarm.html` ↔ `alarm.html`). Each page has a 中文 / English switch. The cartoons, engine,
music and pictures are shared with the English site; only the words and the voice differ.

Names: Jay = 小杰, Rollie = 卷卷, Sudsy = 泡泡.

## What makes it

| Piece | Source | Built by |
|---|---|---|
| Voice lines and captions | `tools/zh/scripts_zh.py` (same keys as `tools/scripts.py`) | `python3 tools/zh/voices_zh.py <lesson>` → `zh/<lesson>-audio.js` |
| Tones the dictionary gets wrong (干 gān, 只 zhī, 数 shǔ, 卷卷 juǎnjuan …) | `tools/zh/g2p.py` (`SAY`, `TONES`) | used by voices_zh.py |
| Words drawn in the cartoons, scene names, quiz answers | `tools/zh/cartoon.tsv` | `tools/zh/build.py` → `zh/i18n.js` |
| Page text (lessons, hubs, guides, printables, carers guide) | `tools/zh/pages.json` | `tools/zh/build.py` → `zh/*.html` |
| Text inside page scripts and `personal.js` | `JS` / `PJS` lists in `build.py` | `build.py` → inline scripts, `zh/personal.js` |
| Buttons and messages the engine writes | `UI` in `build.py` | `zh/i18n.js` |
| Thumbnails with Chinese words | English thumbnails (same frame) | `tools/zh/thumbs.js` → `zh/thumbs/` |

## After changing English pages or lines

1. Rebuild the English pages as usual (`page.py`, `hubs.py`, `carers.py`).
2. `python3 tools/zh/build.py` rebuilds `zh/` and re-adds the 中文 link to the English pages.
   Any English piece with no Chinese is printed and stays English; `python3 tools/zh/extract.py`
   lists them in `tools/zh/todo.json`, add the Chinese to `pages.json`.
3. New cartoon words: `node tools/zh/words.js <lessons…>` (server on :8765) prints every word a
   lesson draws; add new ones to `cartoon.tsv`.
4. Changed or new voice lines: edit `scripts_zh.py` and rerun `voices_zh.py <lesson>` (cached lines
   are skipped). Models: `kokoro-v1.1-zh.onnx` + `voices-v1.1-zh.bin` from the kokoro-onnx GitHub
   release `model-files-v1.1`, in `/home/user/tts`. G2P is misaki's `ZHG2P(version='1.1')`.

## Voices

Rollie `zf_093` (speed 0.9), Sudsy `zm_020` (0.95), grown-ups `zm_033` (0.95), picked for a bright,
clear, expressive female voice and two contrasting male voices.

Each line is said in one take (`take()` in `voices_zh.py`). The model gives each sound's timing, so the
pauses are lengthened exactly at the punctuation (0.42 s after 。！？：；…, 0.12 s at commas), at the
quietest point inside the mark. Lines of 8 hanzi or fewer are said after a lead-in (`PRE`, "好，我们来说下一个。")
that is cut off again: on their own, short takes got stray sounds at the start or end ("不刷牙" for 刷牙).

Checking: run speech recognition over the clips (sherpa-onnx
`paraformer-zh-small` from the k2-fsa/sherpa-onnx GitHub release `asr-models`) and read the worst
matches. Tone fixes for words the dictionary misreads are in `g2p.py` (`TONES`, `SAY`).

## The child's name

卷卷 says the name herself, like Rollie on the English site. `names_zh.py` says each of the 4,240
names of the English library (same spellings and pronunciation) in four Mandarin carrier sentences, one
per spot in a line (s: starts a sentence "小杰在看书。", m: middle "现在，小杰可以挑了。",
x: before ！ "做得好，小杰！", f: before 。 "晚安，小杰。"), and cuts it out with the voice's own timings
-> `zh/names/<kind>/<slug>.mp3` + `zh/names/index.json` (about 2.5 hours on 4 cores).
`names_fit.py` then fits every clip to the pitch and loudness 小杰 really has at that spot (targets measured
from all real lines, `name-targets.json`; pitch shifted with rubberband, formants kept): left alone, names came
out 2 to 6 semitones too high (English names have no tones) and 1 to 3 dB too loud, which is what sounded
"out of sync". Run it after `names_zh.py`.
A name typed in Chinese characters is matched by its pinyin (`hanzi-map.json`, from `hanzi_map.py`):
the whole name, then without the surname (王浩然 -> haoran).

Rollie's lines that say 小杰 are cut around the name (`clip.n`) from the same take as the whole line,
and the engine plays piece, name, piece. Cuts start 80 ms before 小 and end 30 ms before the sound after
杰 (measured, see `LEAD`). A parent's recording (saved on the English pages, same storage) is never
played on the Chinese pages; if 卷卷 doesn't know a name, she keeps saying 小杰 and only the text changes.
