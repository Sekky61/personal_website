"""Generate the fuzzing article cover. Requires ImageMagick with WebP support."""
import math
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
OUTPUT = ROOT / "public/articles/fuzz/title.webp"
OUTPUT.parent.mkdir(parents=True, exist_ok=True)
parts = ['<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="#e6ecdf"/>']
route = [(0, 1), (1, 1), (1, 2), (2, 2), (2, 3), (3, 3), (4, 3), (4, 4), (5, 4), (5, 5), (6, 5), (6, 6)]
position = lambda row, col: (90 + col * 122 + (row % 2) * 28, 75 + row * 126)
path = "M " + " L ".join(f"{position(row, col)[0]} {position(row, col)[1]}" for row, col in route)
parts.append(f'<path d="{path}" fill="none" stroke="#ffb86b" stroke-opacity=".8" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>')
for row in range(8):
    for col in range(8):
        x, y = position(row, col)
        index = row * 8 + col
        linked = (row, col) in route
        size = 36 + 8 * math.sin(index * 1.61)
        rotation = -17 + 34 * math.sin(index * 1.13)
        color = "#ffb86b" if linked else ("#006e5b", "#48a99a", "#88b9a6")[index % 3]
        opacity = 0.9 if linked else 0.48 + 0.18 * ((row + col) % 3)
        parts.append(f'<g transform="translate({x:.1f} {y:.1f}) rotate({rotation:.1f})" opacity="{opacity:.2f}"><rect x="{-size:.1f}" y="{-size * .70:.1f}" width="{2 * size:.1f}" height="{1.4 * size:.1f}" rx="{size * .56:.1f}" fill="{color}"/><ellipse cx="{math.sin(index) * size * .13:.1f}" cy="{math.cos(index) * size * .12:.1f}" rx="{size * .23:.1f}" ry="{size * .17:.1f}" fill="#e6ecdf"/></g>')
parts.append('<g transform="translate(512 512) rotate(-12)"><rect x="-90" y="-64" width="180" height="128" rx="58" fill="#ffb86b"/><rect x="-70" y="-49" width="140" height="98" rx="45" fill="#006e5b"/><ellipse rx="23" ry="16" fill="#e6ecdf"/></g></svg>')
subprocess.run(["magick", "-background", "#e6ecdf", "svg:-", "-quality", "84", "-define", "webp:method=6", str(OUTPUT)], input="".join(parts).encode(), check=True)
print(OUTPUT)
