#!/usr/bin/env python3
"""Rigenera _includes/onda.svg dal brano. Richiede ffmpeg e numpy.
Uso, dalla radice del repository: python3 strumenti/onda.py risorse/mp3/brano.mp3"""
import subprocess
import sys

import numpy as np

CANNE, HZ = 150, 4000
pcm = subprocess.run(
    ["ffmpeg", "-v", "error", "-i", sys.argv[1], "-ac", "1", "-ar", str(HZ), "-f", "s16le", "-"],
    check=True, capture_output=True).stdout
audio = np.frombuffer(pcm, "<i2").astype(float)
volume = np.array([np.sqrt((x ** 2).mean()) for x in np.array_split(audio, CANNE)])
volume = (volume / np.percentile(volume, 99)).clip(0, 1) ** 0.8
passo = 1000 / CANNE
with open("_includes/onda.svg", "w") as f:
    for i, v in enumerate(volume):
        h = max(v * 196, 5)
        f.write(f'<rect x="{i * passo:.2f}" y="{200 - h:.1f}" width="{passo * .62:.2f}" height="{h:.1f}"/>\n')
print(f"Durata: {len(audio) / HZ:.2f} secondi")
