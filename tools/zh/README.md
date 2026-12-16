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
clear, expressive female voice and two contrasting male voices. Each line is said in one take, with
pauses lengthened only where the voice already paused (same rules as the English `voices.py`).

## The child's name

There is no Chinese name library (Chinese names can't be generated ahead of time the way the 4,240
English names were). Instead:

* typed name: replaces 小杰 in captions, on-screen words and page text (as in English);
* the parent's recording: Rollie's lines that say 小杰 are cut around the name (`clip.n`), and the
  recording plays in that gap, so the rest of the line keeps Rollie's own flow.

Cuts use the voice model's own per-sound timings; they start 80 ms before 小 and end 30 ms before
the sound after 杰 (measured, see `LEAD` in `voices_zh.py`).
