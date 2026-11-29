import math
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
OUTPUT = ROOT / "public/articles/tanstack-start-prerender-vercel/title.webp"
p=['<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024"><defs><radialGradient id="bg"><stop stop-color="#28203a"/><stop offset="1" stop-color="#151123"/></radialGradient><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffd28a"/><stop offset="1" stop-color="#f28b67"/></linearGradient><linearGradient id="mint" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#67d6c2"/><stop offset="1" stop-color="#b4f0cb"/></linearGradient></defs><rect width="1024" height="1024" fill="url(#bg)"/><ellipse cx="710" cy="510" rx="410" ry="390" fill="#392d51" opacity=".52"/>']
# Retain left-side static build: layered planes stepping outward from one compiled form.
for i in range(6):
 y=442+i*23; dx=i*8
 fill=('#ffd28a','#f5a574','#e77f71','#bd6e8d','#8b68a8','#5f578d')[i]
 p.append(f'<path d="M82 {y} L223 {y-94} L363 {y-22} L223 {y+74} Z" transform="translate({-dx} {i*5})" fill="{fill}"/>')
# Handoff trunk leaves the artifact as a single unbroken stream.
p.append('<path d="M322 505 C410 493 462 505 518 505" fill="none" stroke="url(#mint)" stroke-width="11" stroke-linecap="round"/>')
# Recursive branching begins from the handoff, then expands beyond the crop like an unbounded edge network.
def branch(x,y,dx,dy,depth,width,phase):
    ex=x+dx; ey=y+dy
    bend=dx*.52
    c1x=x+bend; c1y=y+dy*.12+phase*12
    c2x=x+bend; c2y=y+dy*.88-phase*12
    opacity=.76 if depth>2 else .46
    color='#8fe2ce' if depth%2 else '#b4f0cb'
    p.append(f'<path d="M{x:.1f} {y:.1f} C{c1x:.1f} {c1y:.1f} {c2x:.1f} {c2y:.1f} {ex:.1f} {ey:.1f}" fill="none" stroke="{color}" stroke-opacity="{opacity:.2f}" stroke-width="{width:.1f}" stroke-linecap="round"/>')
    if depth:
        scale=.70
        branch(ex,ey,dx*scale,dy*scale+38,depth-1,max(6.5,width*.84),phase+.18)
        branch(ex,ey,dx*scale,dy*scale-38,depth-1,max(6.5,width*.84),phase-.16)
    else:
        # Faint apertures at the smallest leaves suggest CDN edge points without literal server icons.
        p.append(f'<circle cx="{ex:.1f}" cy="{ey:.1f}" r="4.5" fill="#b4f0cb" opacity=".82"/>')
# Several primary limbs set a broad tree silhouette; recursive branches fan to every edge.
for i,dy in enumerate([-270,-135,0,135,270]):
    branch(518,505,205,dy,3,15-i*.45,(i-2)*.09)
p.append('</svg>')
subprocess.run(['magick','-background','#151123','svg:-','-quality','86',str(OUTPUT)],input=''.join(p).encode(),check=True)
