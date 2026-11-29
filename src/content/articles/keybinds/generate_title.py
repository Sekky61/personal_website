import math
import subprocess
from pathlib import Path


article_slug = Path(__file__).parent.name
output_path = Path(__file__).resolve().parents[4] / "public" / "articles" / article_slug / "title.webp"
output_path.parent.mkdir(parents=True, exist_ok=True)
size = 1024
# Requires ImageMagick with SVG and WebP support.
# NixOS snowflake geometry, adapted from the official white logo (CC-BY):
# https://brand.nixos.org/logos/nixos-logo-white-flat-white-regular-horizontal-recommended.svg
flake_polygons = [
    "-624 249.415 -496 27.713 64 997.661 -192 997.661 -320 775.959 -448 997.661 -576 997.661 -640 886.81 -448 554.256",
    "-528 -415.692 -272 -415.692 -832 554.256 -960 332.554 -832 110.851 -1088 110.851 -1152 0 -1088 -110.851 -704 -110.851",
    "96 -665.108 224 -443.405 -896 -443.405 -768 -665.108 -512 -665.108 -640 -886.81 -576 -997.661 -448 -997.661 -256 -665.108",
    "624 -249.415 496 -27.713 -64 -997.661 192 -997.661 320 -775.959 448 -997.661 576 -997.661 640 -886.81 448 -554.256",
    "528 415.692 272 415.692 832 -554.256 960 -332.554 832 -110.851 1088 -110.851 1152 0 1088 110.851 704 110.851",
    "-96 665.108 -224 443.405 896 443.405 768 665.108 512 665.108 640 886.81 576 997.661 448 997.661 256 665.108",
]
elements = [
    f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 {size} {size}">',
    '<rect width="100%" height="100%" fill="#241c27"/>',
    '<defs><g id="flake" fill="currentColor">'
    + ''.join(f'<polygon points="{points}"/>' for points in flake_polygons)
    + '</g></defs>',
]

center = size / 2
placements = []
key_positions = []
for ring in range(1, 6):
    count = ring * 6
    base_radius = ring * 98
    phase = math.pi / count if ring % 2 == 0 else 0
    for index in range(count):
        base_angle = math.tau * index / count + phase
        angle = base_angle + 0.055 * math.sin(index * 1.7 + ring * 0.8)
        radius = base_radius + 13 * math.sin(3 * base_angle + ring * 1.15) + 7 * math.cos(5 * base_angle - ring * 0.43)
        x = center + math.cos(angle) * radius + 12 * math.sin(2 * base_angle + ring * 0.7)
        y = center + math.sin(angle) * radius + 10 * math.cos(3 * base_angle - ring * 0.6)
        scale = 0.034 + 0.003 * math.sin(2 * base_angle + ring * 0.85)
        rotation = math.degrees(angle) + 90 + 8 * math.sin(2 * base_angle + ring * 0.9)
        color_wave = math.sin(2 * base_angle + ring * 0.72 + 0.4 * math.sin(3 * base_angle))
        color = "#8e9a78" if color_wave > 0.24 else "#ad817b" if color_wave < -0.24 else "#948b7e"
        is_key = ring >= 2 and ring <= 5 and index == ring - 1
        placements.append((x, y, scale, rotation, color, is_key))
        if is_key:
            key_positions.append((x, y))

key_path = ' '.join(
    f'{command} {x:.2f} {y:.2f}'
    for command, (x, y) in zip(['M', 'L', 'L', 'L'], key_positions)
)
elements.append(f'<path d="{key_path}" fill="none" stroke="#ad817b" stroke-width="2.2" opacity="0.32"/>')

for x, y, scale, rotation, color, is_key in placements:
    if is_key:
        elements.append(
            f'<g transform="translate({x:.2f} {y:.2f}) rotate({rotation:.2f})">'
            '<rect x="-49" y="-43" width="98" height="86" rx="13" '
            'fill="#241c27" fill-opacity="0.68" stroke="#c0948c" stroke-opacity="0.56" stroke-width="2"/>'
            '<path d="M-25 -32H25" fill="none" stroke="#c0948c" stroke-opacity="0.42" stroke-width="1.5"/>'
            f'<use href="#flake" transform="scale({scale:.4f})" color="{color}" opacity="0.96"/>'
            '</g>'
        )
    else:
        elements.append(
            f'<use href="#flake" transform="translate({x:.2f} {y:.2f}) rotate({rotation:.2f}) scale({scale:.4f})" '
            f'color="{color}" opacity="0.88"/>'
        )

elements.append('</svg>')
subprocess.run(
    ["magick", "-background", "#241c27", "svg:-", "-quality", "84", "-define", "webp:method=6", str(output_path)],
    input=''.join(elements).encode(),
    check=True,
)
print(output_path)
