"""Original schematic illustration. No downloaded artwork or period reconstruction."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent / 'assets'
ROOT.mkdir(exist_ok=True)

camel = '''<g fill="#584a49"><path d="M0 0q8-13 15-2 6-17 16-5l6 8 19 2 7-30 8-4 3 5-7 6-2 35-11 8-4 30h-4l-1-31-11-2-7 32h-4l3-33L5 7 0 29h-4l2-34Z"/><path d="M8-2v-12h22v18Z" fill="#b8684e"/><path d="M10-11h18v8H10" fill="#c8a36e"/></g>'''

panorama = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 700">
<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#dedbc9"/><stop offset="1" stop-color="#f2d8ab"/></linearGradient><linearGradient id="dune" x2="0" y2="1"><stop stop-color="#d9ac78"/><stop offset="1" stop-color="#b87955"/></linearGradient><pattern id="grain" width="17" height="17" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".6" fill="#5d4836" opacity=".09"/><circle cx="11" cy="13" r=".7" fill="#fff9e5" opacity=".25"/></pattern></defs>
<path fill="url(#sky)" d="M0 0h1200v700H0z"/>
<circle cx="825" cy="175" r="78" fill="#f7e8ba"/><circle cx="825" cy="175" r="93" fill="none" stroke="#f5e8ca" stroke-width="1"/>
<path d="m0 320 115-80 100 71 118-154 128 147 87-100 114 100 129-137 91 113 87-72 131 135v357H0Z" fill="#979d9a" opacity=".42"/>
<path d="m145 309 188-152 128 147-112-75-18-35-25 52Zm513-5 133-137 91 113-82-61-12-24-27 52Z" fill="#e4dfcc" opacity=".7"/>
<path d="M0 388q245-112 456-38t744-34v384H0Z" fill="#c3b08d"/>
<path d="M0 466q266-146 558-34 338 129 642-21v289H0Z" fill="#d9bb8c"/>
<g stroke="#a67c5b" stroke-width="2" fill="#c6a27c">
<path d="M290 422v-91h20v-18h18v18h22v-18h17v18h28v91Z"/>
<path d="M330 333v-72h51v72M321 260h69l-8-9h-52Z" fill="#b88e6b"/>
<path d="M340 251v-45h31v45M334 205h43l-8-13h-27Z"/>
<path d="M350 231v-14h11v14M347 295v-21h16v21" fill="#645c53" stroke="none"/>
<path d="M397 424v-58h48v-46h51v104M510 424v-98h83v98M600 424v-65h78v65M686 424v-103h88v103M788 424v-78h65v78"/>
<path d="M489 328h113v-20H489Z" fill="#b98a66"/>
<path d="M523 422v-43a29 29 0 0 1 58 0v43Z" fill="#575759"/>
<path d="M699 323v-23q33-45 64 0v23" fill="#b58b70"/>
<path d="M718 423v-48a13 13 0 0 1 26 0v48" fill="#69635c"/>
<path d="M455 425v-36h24v36M620 423v-31h20v31M803 425v-38h24v38" fill="#796b5b"/>
</g>
<g fill="#768276"><path d="M247 461q-2-106-25-141 26 17 34 69 7-72 38-94-20 50-21 114 11-46 43-56-24 37-28 100Z"/><path d="M881 449q-1-83-22-118 22 14 29 55 10-52 30-69-17 47-15 92 15-32 34-36-21 33-22 76Z"/></g>
<path d="M0 527q319-75 609-20t591-17v210H0Z" fill="url(#dune)"/>
<path d="M1200 495q-344 62-539 205H430q235-150 770-205" fill="#edcf9f"/>
<path d="M0 615q220-70 380 85H0Z" fill="#b37c58"/>
<g opacity=".95">CAMELS</g>
<g fill="none" stroke="#5b5b59" stroke-width="1.5"><path d="m641 123 9-4 9 4m-32 14 7-3 7 3m201-39 7-3 7 3"/></g>
<path d="M0 0h1200v700H0Z" fill="url(#grain)"/>
</svg>'''.replace('CAMELS',f'<g transform="translate(720 561) scale(.65)">{camel}</g><g transform="translate(808 539) scale(.48)">{camel}</g><g transform="translate(868 522) scale(.38)">{camel}</g><path d="m762 559 48-19m23-1 39-17" fill="none" stroke="#6d5145"/><g fill="#43454d"><circle cx="683" cy="553" r="5"/><path d="m680 559-6 26h18l-5-26Zm-4 24-4 19h3l6-18m3-1 6 18h3l-4-20"/></g>')
(ROOT / 'caravan.svg').write_text(panorama)

portrait = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 500">
<defs><pattern id="p" width="36" height="36" patternUnits="userSpaceOnUse"><path d="m18 4 14 14-14 14L4 18Z" fill="none" stroke="#d6c8a8" stroke-width=".7"/></pattern></defs>
<path fill="#e6ddc5" d="M0 0h420v500H0z"/><path d="M38 500V206a172 172 0 0 1 344 0v294" fill="#d6c8ab"/><path d="M50 500V207a160 160 0 0 1 320 0v293" fill="url(#p)"/>
<circle cx="208" cy="206" r="113" fill="#ead6ac" opacity=".6"/>
<path d="M67 500q7-144 80-171l60-22 69 22q69 27 81 171Z" fill="#3c525d"/>
<path d="m146 330 61-23 71 25-29 168h-76Z" fill="#b3684e"/>
<path d="m172 305 37 15 31-16v37l-27 26-39-26Z" fill="#bc8a66"/>
<path d="m140 334 67 39-30 47-42-66m145-21-67 40 28 48 47-66" fill="#e0bd81"/>
<path d="m145 341 52 34-19 28-36-50m130-11-51 33 21 29 35-49" fill="none" stroke="#98744e" stroke-width="2"/>
<path d="M154 185q-13-30-26 1l8 42 19 10m100-53q18-29 26 0l-8 43-18 10" fill="#c59570"/>
<path d="M153 148q52-46 104 2l3 88q-9 65-51 69-44-4-58-69Z" fill="#d3a17a"/>
<path d="M150 180q-18-34-1-69 17-36 66-35 57 3 64 57l-9 63-13-42-14-20-30 12-48 2Z" fill="#4d433e"/>
<path d="M145 130q-19-13-12-33 16-22 64-25 55-1 76 23l4 24q-68-17-132 11Z" fill="#747a70"/>
<path d="M133 106q65-22 143-1v17q-80-18-132 10Z" fill="#c9ad77"/>
<path d="m166 188 20-3m42 1 18 3" stroke="#574539" stroke-width="4" stroke-linecap="round"/>
<path d="M173 199h6m54 0h6" stroke="#493c34" stroke-width="3" stroke-linecap="round"/>
<path d="m207 198-5 29 13 2" fill="none" stroke="#b58160" stroke-width="2"/>
<path d="M151 235q8 70 58 76 48-11 52-77l-20 23-14-12-18 7-18-7-14 12Z" fill="#56453b"/>
<path d="M194 259q15 9 30-1" stroke="#dab18b" stroke-width="2" fill="none"/>
<path d="M176 420h68v80h-68" fill="#a25d46"/><path d="M176 422h68m-68 16h68m-66 18h65" stroke="#c98961" stroke-width="2"/>
<path d="M69 500q10-83 37-88l48 24 12 64m192 0q-10-85-38-87l-47 24-12 63" fill="#334854"/>
<path d="m140 442 27-10q10-20 28-14 15 4 14 17l-21 17-32 8Z" fill="#cb9872"/>
<path d="m277 441-29-11q-9-18-26-13-16 4-13 18l19 16 33 10Z" fill="#d3a17a"/>
<path d="m181 421 49 2 5-68-51-2Z" fill="#dec393"/><path d="m190 366 34 1m-34 9h27m-28 9h33m-33 9h28" stroke="#ab916b" stroke-width="1.2"/>
</svg>'''
(ROOT / 'merchant.svg').write_text(portrait)
print('Created two original SVG illustrations.')

# Stylised character variants: schematic teaching portraits, not costume evidence.
import json
import subprocess
character_data = subprocess.check_output(['node','-e',"require('./content/sources.js');require('./content/eras.js');require('./content/characters.js');process.stdout.write(JSON.stringify(globalThis.LivesContent.characters));"],cwd=ROOT.parent,text=True)
palettes = [('#3c525d','#b3684e','#747a70'),('#536359','#9c7951','#b5a481'),('#55516b','#937562','#737b8b'),('#657477','#9f6658','#a48d6e'),('#65534b','#8a9b8c','#958b68')]
for i, character in enumerate(json.loads(character_data)):
    body, inner, hat = palettes[i % len(palettes)]
    drawing = portrait.replace('#3c525d',body).replace('#b3684e',inner).replace('#747a70',hat)
    if i % 3:
        drawing = drawing.replace('<path d="M151 235q8 70 58 76 48-11 52-77l-20 23-14-12-18 7-18-7-14 12Z" fill="#56453b"/>','')
        drawing = drawing.replace('<path d="M194 259q15 9 30-1" stroke="#dab18b"','<path d="M194 259q15 9 30-1" stroke="#9d624b"')
    symbol = {'merchant':'M12 3v18M5 8h14M5 16h14','traveller':'m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z','religious':'M4 4q4-2 8 0 4-2 8 0v16q-4-2-8 0-4-2-8 0ZM12 4v16','artisan':'m5 21 14-16M14 4l6 6M4 19l2 2','community':'M3 12 12 3l9 9M6 10v11h12V10M10 21v-7h4v7'}[character['characterType']]
    drawing=drawing.replace('</svg>',f'<g transform="translate(333 433) scale(1.7)" stroke="#e8d6ac" stroke-width="1.2" fill="none"><path d="{symbol}"/></g></svg>')
    (ROOT/(character['id'].lower()+'.svg')).write_text(drawing)

harbour='''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 500"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#d4ddd0"/><stop offset="1" stop-color="#eddbb4"/></linearGradient><pattern id="w" width="95" height="30" patternUnits="userSpaceOnUse"><path d="M4 15q20-9 40 0t40 0" stroke="#e3e5c9" fill="none" opacity=".45"/></pattern></defs><path d="M0 0h1200v500H0Z" fill="url(#s)"/><circle cx="870" cy="100" r="55" fill="#f4e7bd"/><path d="m0 215 115-85 120 70 115-65 150 110 120-59 135 90 124-86 170 80 151-57v120H0Z" fill="#a5b2a0"/><path d="M0 292q280-65 485 5t715-19v222H0Z" fill="#7f9e9b"/><path d="M0 292q280-65 485 5t715-19v222H0Z" fill="url(#w)"/><path d="M0 232h290v38H0M0 262h130v112H0M80 350h300v25H80" fill="#b5a589"/><g fill="#cfbb93" stroke="#9e9076" stroke-width="2"><path d="M65 234V115h90v119M55 115h110l-15-18H70ZM195 235V154h86v81M184 154h108l-16-17h-75"/><path d="M96 235v-60h28v60" fill="#79796a"/></g><g transform="translate(500 335)"><path d="M-117 0h287l-42 55H-79Z" fill="#675f50"/><path d="M15 1v-244M70 0v-203" stroke="#625e51" stroke-width="6"/><path d="m12-229-102 170H12Zm64 38v142h99Z" fill="#ddc99d" stroke="#ac9971" stroke-width="3"/><path d="M-87-60h98M-65-96h76M-43-132h54M-20-168h31M76-50h100M76-85h76M76-120h52M76-155h26" stroke="#ac9971" stroke-width="2"/></g><g transform="translate(1020 267) scale(.57)"><path d="M-117 0h287l-42 55H-79Z" fill="#726b58"/><path d="M15 1v-244" stroke="#625e51" stroke-width="6"/><path d="m12-229-102 170H12Z" fill="#e3d6b3" stroke="#ac9971" stroke-width="3"/></g><g fill="#636659"><circle cx="315" cy="315" r="6"/><path d="m308 323-5 32h22l-8-32ZM307 352l-4 21m17-21 7 20" stroke="#636659" stroke-width="4"/><path d="M335 323h28v31h-28Z" fill="#c0a477"/></g></svg>'''
(ROOT/'harbour.svg').write_text(harbour)
print('Created 20 schematic character portraits and a maritime scene.')
