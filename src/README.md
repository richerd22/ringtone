# The Ringtone - source

`build.py` turns `content/` (markdown parts, source tables and JSON data) into the static site at the repo root.

    RINGTONE_REPORT=src/content RINGTONE_OUT=. STRICT=1 python3 src/build.py
    RINGTONE_OUT=. python3 src/og.py <source count>

Footnotes are `[^key]` in the parts; keys map to URLs in `content/frag/*-sources.tsv`.
Datasets (`*-tones.json`, `*-cadences.json`, `*-numbers.json`) become /tones/, /cadences/ and /numbers/, each also published as JSON.
The hub phone and the country ringers live in `app.js` (Web Audio, no samples). The tune was written for this page.
