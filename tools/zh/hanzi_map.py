# Common hanzi -> toneless pinyin, for matching a name typed in Chinese characters (e.g. 明明) to 卷卷's
# name library (zh/names/, keyed by pinyin spelling such as "mingming"). Writes tools/zh/hanzi-map.json,
# which build.py puts into zh/personal.js. Covers the 6,763 GB2312 characters, most common reading.
import json,os
from pypinyin import lazy_pinyin,Style
HERE=os.path.dirname(os.path.abspath(__file__))
by={}
for hi in range(0xB0,0xF8):
    for lo in range(0xA1,0xFF):
        try: c=bytes([hi,lo]).decode('gb2312')
        except UnicodeDecodeError: continue
        p=lazy_pinyin(c,style=Style.NORMAL,v_to_u=False)[0]
        if p.isalpha() and p.isascii(): by.setdefault(p,'');by[p]+=c
json.dump(by,open(f'{HERE}/hanzi-map.json','w'),ensure_ascii=False,separators=(',',':'),sort_keys=True)
print(len(by),sum(map(len,by.values())))
