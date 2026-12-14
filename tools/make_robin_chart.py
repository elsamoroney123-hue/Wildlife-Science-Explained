# Generates the inline SVG for the black robin post (kept outside src so it is not built).
data = [
 ("1973",18,"18","whole"),("1976",7,"7","whole"),("1980",5,"5","whole"),
 ("1981",12,"12","post"),("1990",128,"128","post"),("1995",200,"200","post"),("1998",270,"270","post"),
 ("2011",239,"239","adult"),("2015",289,"289","adult"),
 ("2023",330,"c. 330","est"),("2025",445,"445","est"),
]
col = {"whole":"#1F3D2E","post":"#6B7F4E","adult":"#4C6A73","est":"#5A4A3A"}
W,H=560,480; L,R,T,B=48,12,60,96
pw=W-L-R; ph=H-T-B; ymax=500
slot=pw/len(data); bw=slot*0.8
def y(v): return T+ph-v/ymax*ph
F="font-family:'Source Sans 3','Segoe UI',sans-serif"
o=[]
o.append(f'<svg viewBox="0 0 {W} {H}" width="100%" role="img" aria-labelledby="br-t br-d" style="display:block;max-width:100%;height:auto;{F}">')
o.append('<title id="br-t">Chatham Island black robin population counts, 1973 to 2025</title>')
o.append('<desc id="br-d">Bar chart of eleven published counts: 18 in 1973, 7 in 1976, 5 in 1980, 12 in 1981, 128 in 1990, 200 in 1995, 270 in 1998, 239 in 2011, 289 in 2015, about 330 in 2023 and 445 in 2025. Bars are evenly spaced, not to a time scale, and the counts use different definitions.</desc>')
o.append(f'<rect x="0" y="0" width="{W}" height="{H}" rx="10" fill="#FCFBF7" stroke="#DCC8A3" stroke-width="1.5"/>')
o.append(f'<text x="{L}" y="26" font-size="18" font-weight="700" fill="#1F3D2E">Published black robin counts, 1973 to 2025</text>')
o.append(f'<text x="{L}" y="44" font-size="13" fill="#5A4A3A">Bars are evenly spaced, not to a time scale. Counts use different definitions.</text>')
for g in range(0,501,100):
    yy=y(g)
    o.append(f'<line x1="{L}" x2="{W-R}" y1="{yy:.1f}" y2="{yy:.1f}" stroke="#DCC8A3" stroke-width="1"/>')
    o.append(f'<text x="{L-8}" y="{yy+4:.1f}" font-size="14" text-anchor="end" fill="#5A4A3A">{g}</text>')
for i,(yr,v,disp,k) in enumerate(data):
    x=L+i*slot+(slot-bw)/2; cx=x+bw/2
    yy=y(v); h=T+ph-yy
    o.append(f'<rect x="{x:.1f}" y="{yy:.1f}" width="{bw:.1f}" height="{h:.1f}" fill="{col[k]}" rx="2"/>')
    o.append(f'<text x="{cx:.1f}" y="{yy-6:.1f}" font-size="15" font-weight="700" text-anchor="middle" fill="#1F3D2E">{disp}</text>')
    o.append(f'<text x="{cx:.1f}" y="{T+ph+18}" font-size="14" text-anchor="middle" fill="#1F3D2E">{yr}</text>')
# DOC species-page marker on 2025 bar
i=len(data)-1; x=L+i*slot+(slot-bw)/2
y350=y(350)
o.append(f'<line x1="{x-6:.1f}" x2="{x+bw+6:.1f}" y1="{y350:.1f}" y2="{y350:.1f}" stroke="#DCC8A3" stroke-width="2.5" stroke-dasharray="5 3"/>')
o.append(f'<text x="{x+bw/2:.1f}" y="{y350+16:.1f}" font-size="12" font-weight="700" text-anchor="middle" fill="#DCC8A3">c. 350</text>')
items=[("whole","Whole population"),("post","Post-breeding total"),("adult","Adults only"),("est","DOC estimate")]
pos=[(L,H-52),(L+200,H-52),(L,H-28),(L+200,H-28)]
for (k,lab),(lx,ly) in zip(items,pos):
    o.append(f'<rect x="{lx}" y="{ly-12}" width="14" height="14" rx="2" fill="{col[k]}"/>')
    o.append(f'<text x="{lx+20}" y="{ly}" font-size="14" fill="#1F3D2E">{lab}</text>')
lx,ly=L+200,H-6
o.append(f'<rect x="{lx}" y="{ly-12}" width="14" height="14" rx="2" fill="#5A4A3A"/>')
o.append(f'<line x1="{lx+1}" x2="{lx+13}" y1="{ly-5}" y2="{ly-5}" stroke="#DCC8A3" stroke-width="2.5" stroke-dasharray="4 2"/>')
o.append(f'<text x="{lx+20}" y="{ly}" font-size="14" fill="#1F3D2E">DOC species page, 2025: c. 350</text>')
o.append('</svg>')
print("\n".join(o))
