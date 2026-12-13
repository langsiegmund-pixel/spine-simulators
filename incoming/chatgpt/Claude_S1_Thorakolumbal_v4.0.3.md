# Thoracolumbar Trauma Lab · v3.3.0 → v4.0.3

**Ziel** ist der gemeinsame Ablauf von Fallklassifikation, Konstruktion, Reposition, Kanalbeurteilung und Auswertung. Der Ordner für die nachstehenden Dateinamen ist `S1_reduction/src/`. Alle Zeilenangaben beziehen sich auf die neue Fassung.

## Von der sichtbaren Funktion zum Code

| Funktion | Einstieg | Verhalten und Prüfkriterium |
|---|---|---|
| Fälle und Klassifikation | `js/cases.js` ab Z. 4 und 16, `js/training.js` ab Z. 12, 47 und 59 | Neun führende Morphologien plus eine A4-Variante mit gestörter Fragmentanbindung. Die erste vollständig abgegebene Antwort zählt. |
| Wechsel zur Reposition | `js/training.js` ab Z. 80 und 90, `js/app.js` ab Z. 343 und 371 | Der aktuelle Quizstand bleibt beim Wechsel erhalten. A3 und A4 einschließlich der A4-Variante können reponiert werden. Weitere Muster sind Lehransichten. |
| Verletzungsdarstellung | `js/anatomy-lab.js` ab Z. 11, 34, 45 und 110, `js/view3d.js` ab Z. 138, 287, 894 und 937 | Die Modelloberfläche wird geteilt und verändert. Die Verletzungsphase steuert eine Animation. Die Phase ist keine physikalische Krafteingabe. |
| Knochen und Beleuchtung | `js/view3d.js` ab Z. 48, 86 und 553, `tools/bake-ao.js` im Projektordner | Die lokale Oberflächenverschattung wird auf der verfeinerten Geometrie berechnet. Studio und Illustration nutzen denselben Fall. |
| Rechenkern und Implantate | `js/mech.js` ab Z. 102, 148, 179 und 203, `js/view3d.js` ab Z. 1099 | `bodyShape`, `rodPath`, `solve` und `evaluate` bestimmen Geometrie und Endzustand. Die sichtbaren Stäbe greifen denselben Pfad auf. |
| Kontrollierter A4-Vergleich | `js/app.js` ab Z. 218, `js/mech.js` ab Z. 203 | `matched` hält Ausgangsgeometrie und Eingaben gleich. Der optionale zweite Parameter von `MECH.evaluate` ändert die modellierte Anbindung. Zwei separat gewählte Presets wären dafür ungeeignet. |
| Axialer und sagittaler Schnitt | `js/sections.js` ab Z. 8, 29 und 48 | `intersect` schneidet die Dreiecke, `connect` verbindet die Segmente und `draw` stellt das Ergebnis dar. Die Ansicht folgt der aktuellen L1-Geometrie. |
| Anatomieauswahl | `js/inspect.js` ab Z. 11 und 64 | Die abgefragte Oberfläche muss sichtbar sein. Während einer noch offenen Quizfrage ist die Strukturhilfe deaktiviert. |
| Klinikoberfläche und Demo | `index.template.html`, `style.css`, `js/app.js` ab Z. 132, 249, 400 und 469 | Arbeitsschritte, Messwerte, Ansichten, Demo und Abschlussbericht greifen auf denselben Zustand zu. |

## Einbindereihenfolge und Daten

three.js r149 wird eingebettet. Darauf folgen `data/anat.js`, `data/ao.js`, `js/mech.js`, `js/anatomy-lab.js`, `js/view3d.js`, `js/sections.js`, `js/cases.js`, `js/training.js`, `js/inspect.js` und `js/app.js`. Die öffentlichen Objekte sind `APP`, `MECH` und `VIEW`. Die Achsen weichen von S12 ab. Positives X weist nach dorsal, Y nach kranial und Z nach Patientenlinks.

**Verwechslungsgefahr** · `data/ao.js` enthält Ambient Occlusion für die Knochenoberfläche. Die Klassifikation liegt in `js/cases.js` und `js/training.js`. Bei geänderter Netzverfeinerung oder Vertex-Reihenfolge die Verschattungsdaten mit `node tools/bake-ao.js` neu erzeugen.

## Sicht- und Funktionstest

1. **Classify → Test yourself** starten und eine beantwortete A3- oder A4-Aufgabe in die Reposition übergeben. Nach Rückkehr müssen Aufgabe und Antwortstand gleich sein.
2. **Superior** und anschließend **Lateral** aufrufen. Das L1-Modell, die Schnittkonturen und die Auswahl der Fragmente vergleichen. Bei einer offenen Quizfrage ist die Auswahlhilfe gesperrt.
3. Im A4-Standardfall mit eingesetztem Stab und 55 % relativer Distraktion ergibt der mitgelieferte Test für die zwei Anbindungen rund 84,91 % und 54,44 % sagittale Kanalweite. Das sind Ausgaben des Lehrmodells.

```js
APP.test.choose('a4');
APP.go(1);
APP.set('tech', 0);
APP.go('place');
APP.range('seat', 100);
APP.range('FD', 55);
console.table(APP.test.matched().map(r => ({canal: r.M.canal, retro: r.retro})));
```

## Später geäußerte Wünsche für die nächste Version

Diese Punkte wurden nach v4.0.3 formuliert. Sie gehören nicht zum hier reproduzierten Code. Die folgenden Verweise erleichtern den Einstieg in eine separate Bearbeitung.

- **Impaktion nach Laminektomie.** In `js/view3d.js` definiert `buildImpactor` ab Z. 761 das bisherige Instrument. `updateAnterior` positioniert die Gruppe um Z. 1221 mit Z = 0. Gewünscht ist eine seitliche Schaftlage im Kanal mit medial gerichtetem L-Anteil. Für eine künftige Visualisierung die räumliche Trennung von Schaft, Arbeitsende und neuraler Hülle über den gesamten Bewegungsablauf in mehreren Ansichten prüfen. Der derzeitige mittige Verlauf ist keine anatomische Vorlage.
- **B2 mit zusätzlicher A3-Komponente.** Für eine Kombination die bisherige Einzelauswahl in `cases.js`, die Fallprüfung in `training.js` und die Geometrie in `anatomy-lab.js` und `view3d.js` gemeinsam betrachten. Es wurde keine Häufigkeit festgelegt.
- **B3 mit knöchernem Ausriss am Ansatz des vorderen Längsbandes.** Diese Variante ist gesondert vorzusehen. Der bisherige B3-Fall zeigt die anteriore Öffnung und den Bandausfall.
- **Eigenständiges und integriertes Frakturmodul.** Das nachträglich bereitgestellte S16-Paket ist eine zusätzliche Eingangsquelle für eine spätere Integration. S1 v4.0.3 enthält einen eigenen Atlas. S16 und eine eigenständige neue S16-Version sind in dieser Codeübergabe nicht enthalten.

Die bestehenden Fragen zu den Modellannahmen sind unter `docs/OFFENE_FRAGEN.md` dokumentiert.

## Übernahme aus dem ursprünglichen Simulationspaket

Diese Datei ist eine lesbare Textalternative zum vollständigen Übergabe-ZIP. Sie enthält einen Git-Patch mit dem Programmcode, dem Build, den Tests und der Dokumentation für **ein** Modul. Wer das vollständige Übergabepaket hat, kann dort direkt `nachbauen.py` verwenden. Die beiden Wege sind unabhängig.

Für diesen Textweg wird das ursprüngliche Archiv `Spine_Simulators_ChatGPT_Paket_2026-12-12.zip` benötigt. Die großen unveränderten Anatomie- und Bibliotheksdateien stammen daraus. Der Build benötigt Python 3, Git und Node.js. Die mitgelieferte Berechnungsroutine erzeugt die Verschattungsdaten neu.

### Anleitung für Claude

Lege die unveränderte Markdown-Datei und das ursprüngliche Archiv in denselben Ordner. Speichere den folgenden Python-Block dort als `replay.py` und starte `python replay.py`. Der Block liest den Diff unten aus der Markdown-Datei, arbeitet in einem neuen Verzeichnis, prüft die Originaldatei über deren Hash und vergleicht den fertigen HTML-Build mit dem ausgelieferten Stand. Vorhandene Projektverzeichnisse werden nicht überschrieben.

```python
from pathlib import Path
import hashlib, json, subprocess, sys, zipfile

root = Path(__file__).resolve().parent
key = "S1"
src = root / "Spine_Simulators_ChatGPT_Paket_2026-12-12.zip"
md = root / "Claude_S1_Thorakolumbal_v4.0.3.md"
out = root / "S1_Reproduktion"
manifest = {'package': 'Original S1 source subset for independent builds', 'created': '2026-12-12', 'owner': 'Prof. Dr. Siegmund Lang (code and IP); all rights reserved', 'simulators': {'S1': {'dir': 'S1_reduction', 'file': 'S1_Reduction_Simulator_3D_v3.3.0', 'title': 'Reduction Simulator 3D (thoracolumbar burst fracture A3/A4)', 'version': '3.3.0', 'three': 'r149 inline', 'web_sha256': {'index.html': '2106c6238e649d04c63b9aef18a2d870cdf10eec5573af35da4e3f6bfe7140fd'}}}}
files = ['NOTICE.md', 'S1_reduction/src/data/anat.js', 'S1_reduction/src/index.template.html', 'S1_reduction/src/js/app.js', 'S1_reduction/src/js/mech.js', 'S1_reduction/src/js/view3d.js', 'build.py', 'tools/mesh_io.py', 'vendor/fonts_embedded.css', 'vendor/three.LICENSE.txt', 'vendor/three.r149.min.js']
sha = lambda data: hashlib.sha256(data).hexdigest()
if sha(src.read_bytes()) != "2b5d7a130317edf6ad12900d235ffaed98843c5844f7859f45e2edf95444489b":
    raise SystemExit("Unexpected source archive. Check the original file.")
patch = md.read_bytes().replace(b"\r\n", b"\n").split(b"\n````diff\n",1)[1].split(b"\n````\n",1)[0]+b"\n"
if sha(patch) != "4ee935a3c1933c822f1d92b7f2b0a58f4f4104c215826dbbcc63721385bb032a":
    raise SystemExit("Patch changed. Use the original Markdown bytes.")
out.mkdir(exist_ok=False)
with zipfile.ZipFile(src) as z:
    for name in files:
        p = out / name
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_bytes(z.read(name))
(out / "manifest.json").write_bytes(json.dumps(manifest,ensure_ascii=False,indent=2).encode()+b"\n")
def run(*args, data=None):
    subprocess.run(args,cwd=out,check=True,input=data)
run("git","apply","--check","--whitespace=nowarn","-",data=patch)
run("git","apply","--whitespace=nowarn","-",data=patch)
run("node","tools/bake-ao.js")
run(sys.executable,"build.py",key)
run(sys.executable,"build.py",key,"--check")
result = out / "dist/S1_reduction/Thoracolumbar_Trauma_Lab_v4.0.3_offline.html"
if sha(result.read_bytes()) != "51febf294541e511df501cb45a987c979f5901497510cb84451bcffe350dd653":
    raise SystemExit("Rebuild differs from release.")
print("OK",result)
```

## Änderungen am Quellcode

````diff
diff --git a/S1_reduction/src/index.template.html b/S1_reduction/src/index.template.html
index 3466c1e..f104138 100644
--- a/S1_reduction/src/index.template.html
+++ b/S1_reduction/src/index.template.html
@@ -1,94 +1,141 @@
-<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>
-<title>Reduction Simulator 3D</title>
-<meta name="claude:viewport-fit-sides" content="cover">
-<style>@@INCLUDE(vendor/fonts_embedded.css)@@</style>
+<!doctype html><html lang="en" data-theme="light"><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>
+<title>Thoracolumbar Trauma Lab · Classification and reduction</title>
+<meta name="description" content="A self-contained 3D teaching lab for thoracolumbar morphology and reduction mechanics.">
+<style>@@INCLUDE(vendor/fonts_embedded.css)@@
+@@INCLUDE(S1_reduction/src/style.css)@@</style>
 <div class="app" id="app">
   <header class="top gut">
     <div class="brand">
-      <svg class="mark" viewBox="0 0 30 30" aria-hidden="true">
-        <rect x="3" y="2.5" width="15" height="7" rx="2" fill="var(--bone)" stroke="var(--ink)" stroke-width="1.2"/>
-        <path d="M4 12.2 L18 11.2 L18 17.8 L4 16.6 Z" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.2" stroke-linejoin="round"/>
-        <rect x="3" y="20.5" width="15" height="7" rx="2" fill="var(--bone)" stroke="var(--ink)" stroke-width="1.2"/>
-        <path d="M24 2 V28" stroke="var(--brass)" stroke-width="2.4" stroke-linecap="round"/>
-        <path d="M11 6 H24 M11 24 H24" stroke="var(--muted)" stroke-width="1.6" stroke-linecap="round"/>
+      <svg viewBox="0 0 42 46" class="mark" aria-hidden="true">
+        <path d="M7 3Q19 7 28 5L29 13Q18 15 5 11Z" fill="#2879b9"/>
+        <path d="M5 15Q17 19 29 16L26 21 21 22 17 26 5 24Z" fill="#154e87"/>
+        <path d="M30 18L31 28 18 27 23 24 28 23Z" fill="#22a599"/>
+        <path d="M7 30Q19 33 32 31L33 39Q22 43 7 38Z" fill="#2373b2"/>
+        <path d="M33 8Q39 23 36 36" stroke="#154e87" stroke-width="2.5" stroke-linecap="round" fill="none"/>
       </svg>
-      <div>
-        <div class="bname">Reduction Simulator<i>3D</i></div>
-        <div class="bsub">Thoracolumbar burst fractures · T12–L2</div>
-      </div>
+      <div><div class="bname">Thoracolumbar <strong>Trauma Lab</strong></div><div class="bsub">Fracture classification &amp; reduction <small>v4.0.3</small></div></div>
     </div>
     <nav class="steps" id="steps" aria-label="Workflow"></nav>
     <div class="topact">
-      <button class="btn play" id="btnDemo" type="button">&#9654; Guided demo</button>
-      <button class="btn" id="btnReset" type="button">Reset</button>
-      <button class="btn" id="btnAbout" type="button">About</button>
+      <button class="btn play" id="btnDemo" type="button" aria-label="Guided reduction demonstration">Guided demo</button>
+      <button class="btn iconbtn" id="btnReset" type="button" title="Reset case" aria-label="Reset case"><svg viewBox="0 0 24 24"><path d="M4 5v6h6M4 10a8 8 0 1 1 .8 6"/></svg></button>
+      <button class="btn iconbtn" id="btnAbout" type="button" aria-label="About, assumptions and sources" title="About and sources"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M11 11h1v5h1M12 7.5h.01"/></svg></button>
     </div>
   </header>
-
   <main class="main gut">
-    <section class="panel" id="panel" aria-label="Plan and manoeuvre"></section>
-
-    <section class="stage" id="stage" aria-label="3D model of the injured segment">
-      <canvas id="gl"></canvas>
-      <div class="labels" id="labels"></div>
-      <div class="hud tl" id="chips"></div>
-      <div class="hud tr">
-        <div class="tools" id="views" role="group" aria-label="View">
+    <section class="panel" id="panel" aria-label="Case and manoeuvre"></section>
+    <section class="stage" id="stage" aria-label="Interactive three-dimensional spine model">
+      <div class="viewbar">
+        <div class="tools" id="views" role="group" aria-label="Camera">
           <button type="button" data-view="lateral" class="on">Lateral</button>
           <button type="button" data-view="oblique">Oblique</button>
           <button type="button" data-view="posterior">Posterior</button>
           <button type="button" data-view="anterior">Anterior</button>
+          <button type="button" data-view="top" title="Isolate L1 and look from cranial">Superior</button>
         </div>
-        <div class="tools" id="toggles" role="group" aria-label="Display">
-          <button type="button" data-opt="section">Section</button>
-          <button type="button" data-opt="xray">X-ray</button>
-          <button type="button" data-opt="frags" class="on">Fragments</button>
-          <button type="button" data-opt="lig" class="on">Ligaments</button>
-          <button type="button" data-opt="ghost">Outline</button>
-          <button type="button" data-opt="labels" class="on">Labels</button>
+        <button id="look" aria-label="Switch between studio and illustration" type="button" title="Switch between studio and illustration" onclick="VIEW.setOpt('studio',!VIEW.opt.studio)">Studio</button>
+      </div>
+      <div id="viewport">
+        <canvas id="gl" aria-label="Drag to rotate. Pinch or use the wheel to zoom."></canvas>
+        <div class="labels" id="labels"></div>
+        <div id="chips"></div><span class="chip" id="isolated" hidden>Isolated L1</span>
+        <span id="probeHint">Tap anatomy</span><span id="probeDot" hidden></span>
+        <div id="probeInfo" role="status" hidden><b id="probeText"></b><span id="probeNote"></span><button aria-label="Close anatomy details" id="dismissProbe">×</button></div>
+        <div class="zoom" id="zoom">
+          <button aria-label="Zoom in" title="Zoom in" data-zoom="in">+</button>
+          <button aria-label="Zoom out" title="Zoom out" data-zoom="out">−</button>
+          <button aria-label="Fit camera" title="Fit camera" data-zoom="fit"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button>
+          <button aria-label="Expand viewer" title="Expand viewer (Esc to return)" data-zoom="full"><svg viewBox="0 0 24 24"><path d="M4 11V4h7M13 20h7v-7M4 4l16 16"/></svg></button>
         </div>
       </div>
-      <div class="hud bl"><div class="axial" id="axial"></div></div>
-      <div class="hud bc"><div class="caption" id="caption"></div></div>
-      <div class="hud br">Drag to rotate<br>Scroll or pinch to zoom</div>
+      <div class="tools layers" id="toggles" role="group" aria-label="Anatomy layers">
+        <button type="button" data-opt="section"><svg viewBox="0 0 24 24"><path d="m3 14 9-5 9 5-9 5zM12 3v18" /><path d="m4 10 8-5 8 5" stroke-dasharray="2 3"/></svg>Section</button>
+        <button type="button" data-opt="xray"><svg viewBox="0 0 24 24"><path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5M9 8h6m-7 4h8m-7 4h6"/></svg>X-ray</button>
+        <button type="button" data-opt="frags" class="on"><svg viewBox="0 0 24 24"><path d="m12 2 9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5M12 12v10m-5-8 5-2"/></svg>Fragments</button>
+        <button type="button" data-opt="lig" class="on"><svg viewBox="0 0 24 24"><path d="M8 3Q3 10 8 21m4-18q-5 7 0 18M16 3q-5 7 0 18m4-18q-5 7 0 18"/></svg><span>Ligaments</span></button>
+        <button type="button" data-opt="ghost"><svg viewBox="0 0 24 24"><path d="M9 9h11v11H9z"/><path d="M9 15H4V4h11v5" stroke-dasharray="2 2"/></svg>Outline</button>
+        <button type="button" data-opt="labels" class="on"><svg viewBox="0 0 24 24"><path d="M4 4h8l9 9-8 8-9-9z"/><circle cx="9" cy="9" r="1"/></svg>Labels</button>
+      </div>
+      <div id="timebar"></div>
+      <div id="caption"></div>
       <div class="mstrip" id="mstrip"></div>
     </section>
-
-    <aside class="side" id="side" aria-label="Read-out"></aside>
+    <div class="mobileSwitch" role="group" aria-label="Panel"><button data-pane="case" class="on">Case &amp; controls</button><button data-pane="data">Sections &amp; metrics</button></div>
+    <aside class="side" id="sidewrap" aria-label="Model sections and readings">
+      <section id="sectionbox">
+        <div class="scanHeading"><b>L1 <span>section</span></b><div><button data-slice="axial" class="on">Axial</button><button data-slice="sagittal">Sagittal</button></div></div>
+        <canvas id="scan" aria-label="Section through the current L1 mesh, schematic, not CT"></canvas>
+        <div class="sliceBar"><label id="planeReadout" for="sliceAt">68% height</label><input id="sliceAt" type="range" min="0" max="100" value="68" aria-label="Section position"></div>
+        <div id="scanText"></div>
+      </section>
+      <div id="side"></div>
+    </aside>
   </main>
-
   <footer class="foot gut">
     <span>Educational concept demonstrator, not for clinical decision-making. Not an AO product.</span>
-    <span>Concept: Siegmund Lang, M.D. · v3.3 · Anatomy: BodyParts3D (CC BY 4.0) <span class="pwa" id="pwaDot" hidden><i></i><span></span></span></span>
+    <span>© Siegmund Lang · v4.0.3 · Anatomy: BodyParts3D (CC BY 4.0) <span class="pwa" id="pwaDot" hidden><i></i><span></span></span></span>
   </footer>
 </div>
 
+<div class="modal" id="guide" hidden>
+  <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="guideTitle">
+    <h2 id="guideTitle">Reading a thoracolumbar injury</h2>
+    <p>Start with the alignment of the motion segment. Inspect the tension bands before isolating the morphology of a vertebral body. The atlas shows one dominant pattern per case.</p>
+    <h3>Displacement and distraction</h3>
+    <dl><dt>C · Translation</dt><dd>A displaced or dislocated motion segment takes precedence over associated injuries.</dd>
+    <dt>B3 · Anterior opening</dt><dd>Extension disrupts the anterior tension band through the disc, bone or both.</dd>
+    <dt>B2 · Posterior disruption</dt><dd>Posterior tension band failure includes soft tissue disruption, with or without an associated vertebral fracture.</dd>
+    <dt>B1 · Transosseous</dt><dd>A transverse fracture crosses one vertebra from the posterior structures into the body.</dd></dl>
+    <h3>Compression and minor fractures</h3>
+    <dl><dt>A4 and A3 · Burst</dt><dd>The posterior wall is involved. Both endplates indicate A4. One endplate indicates A3.</dd>
+    <dt>A2 · Split</dt><dd>A split connects the endplates while sparing the posterior wall.</dd>
+    <dt>A1 · Impaction</dt><dd>The posterior wall stays intact. If both endplates are affected the fractures are separate.</dd>
+    <dt>A0 · Minor</dt><dd>An isolated nonstructural process fracture is one example.</dd></dl>
+    <h3>Neurological findings and modifiers</h3>
+    <p>N0 indicates an intact examination, N1 a transient deficit, N2 radicular involvement, N3 an incomplete spinal cord injury or cauda equina injury, and N4 a complete cord injury. Use NX when examination is impossible. A plus sign denotes ongoing spinal cord compression. A narrowed model canal does not determine the neurological code.</p>
+    <p>M1 indicates uncertainty about tension band integrity at presentation. M2 marks a patient-specific condition relevant to management. The quiz includes at most one modifier per case.</p>
+    <p>In these cases the posterior longitudinal ligament (PLL) and the posterior ligamentous complex (PLC) are separate structures. Both burst models retain an intact posterior tension band.</p>
+    <p class="small">Based on Vaccaro et al., 2013, PMID 23970107, and the AO Spine thoracolumbar classification reference. Educational examples, independent of AO.</p>
+    <button class="btn pri wide" data-training="close">Back to case</button>
+  </div>
+</div>
 <div class="modal" id="about" hidden>
   <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="aboutT">
-    <h2 id="aboutT">About this simulator</h2>
-    <p>An interactive teaching model of posterior reduction techniques for thoracolumbar burst fractures (AO Spine type A3 and A4). It shows how screw type, screw trajectory, rod shape and the order of the steps decide what a construct can and cannot correct.</p>
+    <h2 id="aboutT">About this simulator v4.0.3</h2>
+    <p>Learn to identify nine AO Spine thoracolumbar injury patterns, distinguish a posterior longitudinal ligament injury from posterior tension band failure and compare reduction strategies for the same L1 burst case. Choose <b>Test yourself</b> for a shuffled round with neurological status and modifiers. Tap a visible vertebra, disc, ligament bundle, fracture fragment or implant to identify it. The inspection tool pauses while a question is open. An A3 or A4 quiz case can be reduced immediately. Return to the quiz via Debrief or Classify. Use Superior to isolate L1. Rotate away from the top to restore the other levels. Use the camera and section controls to inspect your findings. The demonstration uses the selected construct. It can reach a mechanical stop with a poor construct.</p>
+    <h3>Scope and model assumptions</h3>
+    <p>These are constructed teaching cases. Shape, separation and motion of the pieces are illustrative. No patient imaging or diagnostic output is provided.</p>
+    <p>Only A3 and A4 enter the reduction model. B and C presentations illustrate one dominant injury, without a second A injury. The clinical history in each test is fictitious and independent of the model canal measurement. A correct case requires the full code. The quiz shows the proportion correct among submitted cases. The reduction debrief reports targets and load sharing separately.</p>
+    <p><b>[Didactic assumption]</b> Injury replay interpolates from a reference pose to a teaching example. Its percentage is an animation position. A1, B1, B2, B3 and C rotations are 13°, 10°, 16°, −17° and 4°, respectively. The C example translates 16 mm anteriorly. These choices, cut positions, openings and all displayed fibre lengths are schematic, not injury criteria. L1 sections intersect the moving vertebral surface. The dural sac is schematic. Adjacent vertebrae and implants are omitted in the inset. The wall offset and sagittal canal percentage are model parameters, not measurements from CT. The four model gauges follow the replay. Fragment recovery and load sharing refer to the injury at the end of replay.</p>
+    <p><b>[Didactic assumption]</b> The 108 mm rod has a circular sagittal profile with a lateral pitch between the end seats. The cantilever uses a 17 mm tail. A laminectomy opens the dorsal arch. Ventral movement of the wall fragment now starts at zero impaction and reaches the previous endpoint of 96% at full travel. Drawn fibres use approximate surface anchors and visual slack, without measured tensile strength. The A4 comparison fixes the starting deformity and input forces, switches the annulus and PLL attachment model and excludes direct decompression and reconstruction. The baseline deficit and all clinical target settings stay unchanged.</p>
     <h3>How the model works</h3>
     <ul>
       <li>Screws are rigid in their vertebra. A monoaxial head, or any head once its set screw is tight, holds the rod at a fixed angle to the screw. An open polyaxial head swivels about the spherical screw head and transmits nothing.</li>
       <li>Rods keep their length and shape. During distraction the heads slide along the rod and follow its curve.</li>
-      <li>The end positions are solved geometrically: every angle-stable head has to sit on the rod at its fixed angle. The kyphosis hinges on the posterior wall unless the construct blocks it (C-washers move the hinge to the rod).</li>
-      <li>The sliders are forces. The tissues answer with a stiffening curve: much travel at first, less and less for the same extra force. Extension stops at about 10° of lordosis (ALL, facets); the discs open by 2 mm at most beyond the restored posterior wall (3 mm with torn posterior ligaments).</li>
-      <li>Fracture pattern: generic, not a copy of one patient. A3 (incomplete burst): superior endplate and posterior wall are broken, the lower part of the body is one piece. A4 (complete burst): both endplates, the posterior wall and the anterior wall are broken (Vaccaro 2013). The posterior-wall fragment comes from the upper posterior body, is about half the body height and a third to half of its width, and lies tilted in the canal (Guerra 1984, Zhang 2018).</li>
+      <li>A sagittal solver constrains the nominal rod seats and the angles at T12 and L2. This is a reduced model. It does not solve contact at the true three-dimensional polyaxial pivot, head clearances or the L1 screw. The kyphosis hinges on the posterior wall unless the construct blocks it (C-washers move the hinge to the rod).</li>
+      <li>The reduction force controls use relative inputs. The other sliders set contour, position, replay, impaction or expansion. The tissues answer with a stiffening curve: much travel at first, less and less for the same extra force. Extension stops at about 10° of lordosis (ALL, facets); the discs open by 2 mm at most beyond the restored posterior wall (3.2 mm in the disrupted attachment model).</li>
+      <li>Fracture pattern: generic, not a copy of one patient. A3 (incomplete burst): superior endplate and posterior wall are broken, the lower part of the body is one piece. A4 (complete burst) involves both endplates and the posterior wall (Vaccaro 2013). The posterior-wall fragment comes from the upper posterior body, is about half the body height and a third to half of its width, and lies tilted in the canal (Guerra 1984, Zhang 2018).</li>
       <li>Fragments: rim fragments hang on annulus and ALL and follow the restored length. The posterior-wall fragment hangs on the posterior annulus fibres and, less so, on the PLL (Fredrickson 1992). Length does most of the indirect reduction, restored lordosis adds to it, and it stays incomplete: about 70% of the encroachment at best (Harrington 1993, Zou 1993). Central endplate fragments have no soft-tissue attachment and stay impacted, which leaves the void that the load-sharing score warns about. Use <b>Section</b> to look inside.</li>
       <li>Tissue behaviour is a didactic rule set, not a finite-element simulation. Implants are generic archetypes, not products of a manufacturer.</li>
     </ul>
     <h3>Numbers and where they come from</h3>
     <ul>
-      <li><b>[Literature]</b> Indirect reduction clears at most 71% of the canal encroachment: 31% (SD 20) canal compromise fell to 9% (SD 8) with the best of three techniques in six human specimens with L1 burst fractures (Zou 1993).</li>
-      <li><b>[Literature]</b> Below about 35% canal occlusion the PLL exerts no anterior force on the fragment; distraction is the governing factor (Harrington 1993). The model therefore ties the fragment to restored length first.</li>
-      <li><b>[Literature]</b> Intact extension at T12–L1 is 3.9° ± 1.4 at 7.5 Nm (Oxland 1992). The extension stop of the model, 10° over two segments, corresponds to mean plus one standard deviation.</li>
+      <li><b>[Literature]</b> The 71% model ceiling is a derived teaching choice based on group means, not a biological limit. 31% (SD 20) canal compromise fell to 9% (SD 8) with the best of three techniques in six human specimens with L1 burst fractures (Zou 1993).</li>
+      <li><b>[Literature]</b> In the Harrington test setup, anterior PLL force was not detected below about 35% occlusion. In this model the value is a descriptive marker only and distraction is the governing factor (Harrington 1993). The model therefore ties the fragment to restored length first.</li>
+      <li><b>[Literature]</b> Intact extension at T12–L1 is 3.9° ± 1.4 at 7.5 Nm (Oxland 1992). The extension stop of the model, 10° over two segments, is a rounded teaching extrapolation, not a clinical limit.</li>
       <li><b>[Literature]</b> After a burst fracture the flexion/extension range is 202% and the neutral zone 670% of the intact values (Panjabi 1994). This is why the first part of every correction needs little force in the model.</li>
       <li><b>[Didactic assumption]</b> Shape of the force curve, share of lordosis in the indirect reduction (20%), what is left with torn ligaments (12%), disc opening limits, tilt of the wall fragment, displacement of the rim fragments, all injury presets and the target corridors (kyphosis ± 5°, heights, canal ≥ 85%).</li>
     </ul>
+    <p><b>[Didactic assumption]</b> Studio light, colour, tissue texture, baked self-shadow and disc striations are visual cues. They do not measure bone quality, tissue properties or collagen counts.</p>
+    <details class="modelNotes"><summary>Model and rendering assumptions</summary>
+      <p><b>[Didactic assumption]</b> These training targets are retained from S1. Bisegmental kyphosis within ±5°, anterior height ≥90%, posterior height ≥95% and sagittal canal ≥85%. The preset wall offsets are 5.5 mm for A3 and 8 mm for both A4 cases. The denominator for the sagittal canal is 16.9 mm. A corpectomy removes the wall in the model and the height gauges retain the pre-replacement alignment.</p>
+      <p><b>[Didactic assumption]</b> A0 displaces the process by (+3.1, −4, +1.5) mm. A1 includes an anterior fragment shift of (−1.55, −0.85) mm. A2 opens by 3.25 mm. Additional vertical translations are 2.2, 1.5, 0.9 and 4 mm for B1, B2, B3 and C. Disc and strand separation begin after 32% of the 2.1 s replay. Rim display scales are 1.95, 2.05 and 1.1 mm before severity weighting. The inset starts at 68% height or at the midsagittal plane.</p>
+      <p><b>[Didactic assumption]</b> The 108 mm rod uses 46 segments. The solution uses at most 120 iterations with an angular convergence criterion of 10⁻¹² rad. This is numerical precision, not anatomical accuracy. Force history is not modelled. Direct impaction uses the larger of the indirect and direct correction fractions. The disrupted case retains 12% of the indirect response and halves the height response factor. Visual collagen bundles use 5 to 11 strands with 10 intervals each. Lighting uses 104 sampled directions and a 19 mm search radius.</p>
+    </details>
     <h3>Anatomy</h3>
     <p>The vertebrae T11–L3 are real surface models: BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>). They were modified for this simulator: put into a local frame, smoothed, L2 normalised to parallel endplates, L3 re-positioned under it, L1 fractured into fragments with generated fracture surfaces. Pedicle position, canal diameter, disc heights and body dimensions used by the mechanics are measured on these surfaces. Screw diameters (4.5 to 6 mm) are chosen to fit the pedicles of this specimen. Discs, ligaments and dural sac are generated between them; ribs are not shown.</p>
     <h3>Use on an iPad, also offline</h3>
-    <p id="pwaState">This copy runs from a single file or a preview. The installable offline version is at <a href="https://langsiegmund-pixel.github.io/spine-simulators/reduction/" target="_blank" rel="noopener">langsiegmund-pixel.github.io/spine-simulators/reduction</a>: open it in Safari, then Share and Add to Home Screen.</p>
+    <p id="pwaState">Open this complete HTML file in a WebGL-enabled browser. The browser must execute scripts. Document previews may display a blank page. On slower devices, tap Studio to switch to the illustration renderer. Pinch or use the zoom buttons. Two fingers pan the view. Case data stay in this tab.</p>
     <div class="install" id="pwaHow" hidden><b>Install once, then use without internet</b>
       <ol><li>Open this page in <b>Safari</b> while online.</li><li>Tap <b>Share</b>, then <b>Add to Home Screen</b>.</li><li>Start the simulator from the new icon. On the day you need it, open it once while online: iOS may clear the offline copy of apps that were not used for some time.</li></ol>
     </div>
@@ -96,6 +143,7 @@
     <h3>Software</h3>
     <p>three.js r149 (MIT licence). Typefaces IBM Plex Sans and IBM Plex Mono (© IBM Corp.) and Archivo (© The Archivo Project Authors), SIL Open Font License 1.1. Everything is contained in this page; nothing is loaded from other servers.</p>
     <h3>Sources</h3>
+    <p><a target="_blank" rel="noopener" href="https://surgeryreference.aofoundation.org/spine/trauma/thoracolumbar/further-reading/rationale-for-fracture-classification-a0-a1-a2-a3-a4-b1-b2-b3-c">AO Spine classification reference</a> · Original descriptions and illustrations for these exercises. No AO artwork is included.</p>
     <ul>
       <li>AO Surgery Reference, thoracolumbar trauma, A4: <a href="https://surgeryreference.aofoundation.org/spine/trauma/thoracolumbar/a4/posterior-short-segment-fixation-with-pedicle-screws" target="_blank" rel="noopener">short segment fixation with pedicle screws</a>, <a href="https://surgeryreference.aofoundation.org/spine/trauma/thoracolumbar/a4/posterior-short-segment-fixation-with-intermediate-screws" target="_blank" rel="noopener">with intermediate screws</a>, <a href="https://surgeryreference.aofoundation.org/spine/trauma/thoracolumbar/a4/posterior-short-segment-fixation-with-schanz-pins" target="_blank" rel="noopener">with Schanz pins</a>.</li>
       <li>Vaccaro AR, Oner C, Kepler CK, et al. AOSpine thoracolumbar spine injury classification system: fracture description, neurological status, and key modifiers. Spine 2013;38(23):2028–2037. PMID 23970107. <a href="https://doi.org/10.1097/BRS.0b013e3182a8a381" target="_blank" rel="noopener">doi:10.1097/BRS.0b013e3182a8a381</a></li>
@@ -113,13 +161,13 @@
       <li>Panjabi MM, Goel V, Oxland T, Takata K, Duranceau J, Krag M, Price M. Human lumbar vertebrae: quantitative three-dimensional anatomy. Spine 1992;17(3):299–306. PMID 1566168. <a href="https://doi.org/10.1097/00007632-199203000-00010" target="_blank" rel="noopener">doi:10.1097/00007632-199203000-00010</a></li>
     </ul>
     <h3>Please note</h3>
-    <p>Educational concept demonstrator for discussion with AO Spine. It is not an AO product and not a tool for clinical decision-making. © 2026 Siegmund Lang. All rights reserved for the simulator; third-party parts as stated above.</p>
+    <p>Independent educational concept demonstrator. It is not an AO product and not a tool for clinical decision-making. © 2026 Siegmund Lang. All rights reserved for the simulator; third-party parts as stated above.</p>
     <div class="navrow"><button class="btn pri" id="aboutClose" type="button">Close</button></div>
   </div>
 </div>
 <div id="errbar" hidden></div>
 
-<script>window.__VERSION="3.3.0";(function(){
+<script>window.__VERSION="4.0.3";(function(){
 var bar=document.getElementById("errbar");
 if(bar)bar.addEventListener("click",function(){bar.hidden=true;});
 window.__diag={errors:0,foreign:0,last:""};
@@ -130,6 +178,8 @@ window.onerror=function(msg,src,line,col){
   window.__showError("Script error (please report): "+msg+"  @ "+line+":"+col);try{if(window.__diagPaint)window.__diagPaint();}catch(e){}return false;};
 })();</script>
 <script>@@INCLUDE(vendor/three.r149.min.js)@@</script>
-<script>@@INCLUDE(S1_reduction/src/data/anat.js)@@@@INCLUDE(S1_reduction/src/js/mech.js)@@@@INCLUDE(S1_reduction/src/js/view3d.js)@@@@INCLUDE(S1_reduction/src/js/app.js)@@</script>
+<script>@@INCLUDE(S1_reduction/src/data/anat.js)@@@@INCLUDE(S1_reduction/src/data/ao.js)@@@@INCLUDE(S1_reduction/src/js/mech.js)@@@@INCLUDE(S1_reduction/src/js/anatomy-lab.js)@@@@INCLUDE(S1_reduction/src/js/view3d.js)@@@@INCLUDE(S1_reduction/src/js/sections.js)@@@@INCLUDE(S1_reduction/src/js/cases.js)@@@@INCLUDE(S1_reduction/src/js/training.js)@@@@INCLUDE(S1_reduction/src/js/inspect.js)@@@@INCLUDE(S1_reduction/src/js/app.js)@@</script>
 
+<script type="text/plain" id="license-notices">@@INCLUDE(vendor/three.LICENSE.txt)@@
+@@INCLUDE(vendor/fonts.OFL.txt)@@</script>
 </body></html>
\ No newline at end of file
diff --git a/S1_reduction/src/js/anatomy-lab.js b/S1_reduction/src/js/anatomy-lab.js
new file mode 100644
index 0000000..100db7f
--- /dev/null
+++ b/S1_reduction/src/js/anatomy-lab.js
@@ -0,0 +1,155 @@
+/* Fracture morphology and section geometry for the single shared S1 scene.
+   [Literature: Vaccaro 2013, PMID 23970107] Injury descriptors only.
+   [Didactic assumption] All dimensions, plane orientations, translations and angular
+   excursions below are synthetic exemplars. Replay is a visual interpolation.
+   Neither its time axis nor any of these positions describes a force threshold. */
+var TLModel=(function(){
+  "use strict";
+  var T=THREE;
+  var A=MECH.AN, D=A.D, H=A.h0, rad=MECH.DEG;
+  function burst(id){return id==='a4'||id==='a3'||id==='pll';}
+  function motion(id,f) {
+    var a=0,dx=0,dy=0,pivot=0;
+    if(id==='a1')a=13*rad*f;
+    if(id==='b1'){a=10*rad*f;pivot=-D;dy=2.2*f;}
+    if(id==='b2'){a=16*rad*f;pivot=-D;dy=1.5*f;}
+    if(id==='b3'){a=-17*rad*f;dy=.9*f;}
+    if(id==='c'){a=4*rad*f;dx=-16*f;dy=4*f;}
+    return {a:a,dx:dx,dy:dy,pivot:pivot};
+  }
+  /* The upper part of B1 follows its T12 neighbour. */
+  function point(id,f,x,y,z,plus,m){
+    if(id==='a0'&&plus)return [x+3.1*f,y-4*f,z+1.5*f];
+    if(id==='a1'){
+      y+=Math.min(x,0)*Math.tan(m.a)*Math.max(0,Math.min(1,y/H));
+      if(plus){x-=1.55*f;y-=.85*f;}
+    }
+    if(id==='a2'&&plus)x-=3.25*f;
+    if(id==='b1'&&plus){
+      var cx=m.pivot,cy=H*.49,c=Math.cos(m.a),s=Math.sin(m.a);
+      return [cx+(x-cx)*c-(y-cy)*s,cy+(x-cx)*s+(y-cy)*c+m.dy,z];
+    }
+    return [x,y,z];
+  }
+  function plane(id,x,y,z){
+    /* Paired, non-planar cut edges share the same rest coordinates. */
+    var seed=.47*Math.sin(.82*x+.75*y+.49*z)+.27*Math.cos(1.11*y+.64*z-.71*x)+.22*Math.sin(1.79*z+.63*x+y);
+    if(id==='a0')return x-34.6+.1*y+seed;
+    if(id==='a1')return y-.62*H-.55*(x+D)+seed;
+    if(id==='a2')return -x-.53*D+.11*z+seed;
+    if(id==='b1')return y-H*.49+.16*x+seed;
+    return -10;
+  }
+  /* Plane/triangle intersection. Duplicate only the split edge, keeping all the
+     other surfaces, ambient visibility and vertex normals from BodyParts3D. */
+  function split(id,B,ao) {
+    var pos=[],color=[],shade=[],hand=[],normal=[],face=[],marrow=[],segments=[];
+    var P=B.p0,F=B.F,N=B.N,signed=new Float32Array(B.n),i;
+    for(i=0;i<B.n;i++)signed[i]=plane(id,P[3*i],P[3*i+1],P[3*i+2]);
+    function vertex(a,b,t,cap){
+      var k=hand.length,s=1-t;
+      for(var j=0;j<3;j++){pos.push(P[3*a+j]*s+P[3*b+j]*t);normal.push(N[3*a+j]*s+N[3*b+j]*t);}
+      var w=cap?0:Math.min(1,Math.abs(s*signed[a]+t*signed[b])/1.65);
+      var base=(B.FL[a]&1)?[.5,.715,.82]:[.915,.88,.69];
+      if(cap)color.push(.56,.108,.066);
+      else color.push(.81*(1-w)+base[0]*w,.18*(1-w)+base[1]*w,.10*(1-w)+base[2]*w);
+      shade.push(cap?224:Math.round(s*ao[a]+t*ao[b]));hand.push(signed[a]>=0?1:0);return k;
+    }
+    for(i=0;i<B.n;i++)vertex(i,i,0,false);
+    var edge=new Map();
+    function hit(a,b){
+      var key=a*B.n+b;
+      if(!edge.has(key))edge.set(key,vertex(a,b,signed[a]/(signed[a]-signed[b]),false));
+      return edge.get(key);
+    }
+    for(i=0;i<F.length;i+=3){
+      if(B.G[i/3]>2)continue;
+      var tri=[F[i],F[i+1],F[i+2]];
+      if(hand[tri[0]]===hand[tri[1]]&&hand[tri[1]]===hand[tri[2]]){face.push(tri[0],tri[1],tri[2]);continue;}
+      for(var side=0;side<=1;side++){
+        var poly=[],ends=[];
+        for(var e=0;e<3;e++){
+          var a=tri[e],b=tri[(e+1)%3];
+          if(hand[a]===side)poly.push(a);
+          if(hand[a]!==hand[b]){var h=hand[a]===side?hit(a,b):hit(b,a);poly.push(h);ends.push(h);}
+        }
+        for(var r=2;r<poly.length;r++)face.push(poly[0],poly[r-1],poly[r]);
+        if(ends.length===2)segments.push(ends);
+      }
+    }
+    /* Stitch each contour, then triangulate in the plane of the cut. */
+    var adj=new Map(),used=new Set();
+    segments.forEach(function(seg){seg.forEach(function(a,j){if(!adj.has(a))adj.set(a,[]);adj.get(a).push(seg[1-j]);});});
+    adj.forEach(function(nb,first){
+      if(used.has(first))return;
+      var path=[],a=first;
+      while(a!=null&&!used.has(a)){used.add(a);path.push(a);a=adj.get(a).find(function(b){return !used.has(b);});}
+      if(path.length<3||adj.get(path[path.length-1]).indexOf(first)<0)return;
+      var nx=id==='a0'||id==='a2', plane2=path.map(function(p){return new T.Vector2(pos[3*p+(nx?1:0)],pos[3*p+2]);});
+      var tri=T.ShapeUtils.triangulateShape(plane2,[]),start=hand.length;
+      path.forEach(function(p){pos.push(pos[3*p],pos[3*p+1],pos[3*p+2]);color.push(.68,.16,.095);shade.push(221);hand.push(hand[p]);normal.push(nx?1:0,nx?0:1,0);});
+      tri.forEach(function(f){marrow.push(start+f[0],start+f[1],start+f[2]);});
+    });
+    var g=new T.BufferGeometry();
+    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
+    g.setAttribute('normal',new T.Float32BufferAttribute(normal,3));g.setAttribute('color',new T.Float32BufferAttribute(color,3));
+    g.setAttribute('boneCoord',new T.Float32BufferAttribute(pos,3));g.setAttribute('visibilityAO',new T.Uint8BufferAttribute(shade,1,true));
+    g.setIndex(face.concat(marrow));g.addGroup(0,face.length,0);g.addGroup(face.length,marrow.length,1);
+    g.boundingSphere=new T.Sphere(new T.Vector3(0,10,0),95);
+    return {geo:g,positive:hand,rest:g.attributes.boneCoord.array,id:id,segments:segments,
+      deform:function(f){
+        if(this.prev===f)return;this.prev=f;
+        var m=motion(id,f),p=g.attributes.position.array,base=this.rest;
+        for(var i=0;i<hand.length;i++){var u=3*i,v=point(id,f,base[u],base[u+1],base[u+2],hand[i],m);p[u]=v[0];p[u+1]=v[1];p[u+2]=v[2];}
+        g.attributes.position.needsUpdate=true;
+        if(id==='a1'||id==='b1')g.computeVertexNormals();
+      }};
+  }
+  /* A single dynamic mesh contains all collagen strands. Curves are interpolated
+     between the moving surface anchors. A failed strand has two free ends. */
+  function bundle(root) {
+    var max=18000, pos=new Float32Array(3*max),col=new Float32Array(3*max),idx=new Uint16Array(max*6),g=new T.BufferGeometry();
+    g.setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage));
+    g.setAttribute('color',new T.BufferAttribute(col,3).setUsage(T.DynamicDrawUsage));
+    g.setIndex(new T.BufferAttribute(idx,1).setUsage(T.DynamicDrawUsage));
+    var mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.58,side:T.DoubleSide,envMapIntensity:.22});
+    var mesh=new T.Mesh(g,mat);mesh.frustumCulled=false;mesh.receiveShadow=true;root.add(mesh);
+    var k=0,n=0,stats={};
+    function fibre(a,b,phase,rgb,width,slack,tear,dir){
+      var j,p,t,v,sw=4,N=10,delta=0;
+      var ddx=b[0]-a[0],ddy=b[1]-a[1],ddz=b[2]-a[2],d=Math.hypot(ddx,ddy)||1,ux=-ddy/d,uy=ddx/d;
+      for(j=0;j<=N;j++){
+        t=j/N;
+        var edge=tear?Math.abs(t-.5):1;
+        var h=slack*Math.sin(t*Math.PI)*Math.sin(4*Math.PI*t+phase);
+        if(tear)h+=Math.sin(t*Math.PI)*Math.cos(phase)*1.8;
+        var r=width*(tear&&edge<.09?0:1),ang=phase*.2;
+        for(p=0;p<sw;p++){
+          var ca=Math.cos(ang+Math.PI*2*p/sw),sa=Math.sin(ang+Math.PI*2*p/sw);
+          pos[3*k]=a[0]+ddx*t+ux*(h+r*ca);pos[3*k+1]=a[1]+ddy*t+uy*(h+r*ca);pos[3*k+2]=a[2]+ddz*t+r*sa;
+          var c=tear&&edge<.21?[.62,.06,.035]:rgb;
+          col[3*k]=c[0];col[3*k+1]=c[1];col[3*k+2]=c[2];
+          if(j&&!(tear&&(j===5||j===6))){
+            var l=k-sw,m=l+(p===sw-1?1-sw:1);
+            idx[n++]=l;idx[n++]=k;idx[n++]=m;idx[n++]=m;idx[n++]=k;idx[n++]=m+sw;
+          }
+          k++;
+        }
+      }
+    }
+    return {mesh:mesh,material:mat,begin:function(){k=n=0;stats={};},
+      span:function(name,a,b,count,width,slack,tear,palette){
+        var len=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);stats[name]={mm:len,disrupted:tear,start:n/3};
+        var c=palette||[.81,.67,.40];
+        for(var i=0;i<count;i++){
+          var w=width*((i+.5)/count-.5),v=w*.88;
+          fibre([a[0],a[1],a[2]+w],[b[0],b[1],b[2]+v],i*1.35,c,Math.min(.33,width/count*.45),slack,tear);
+        }
+        stats[name].end=n/3;
+      },
+      end:function(){
+        idx.fill(0,n);g.setDrawRange(0,n);g.index.needsUpdate=true;g.attributes.position.needsUpdate=true;g.attributes.color.needsUpdate=true;g.computeVertexNormals();mesh.userData.stats=stats;
+      }};
+  }
+  return {burst:burst,motion:motion,split:split,bundle:bundle,point:point};
+})();
diff --git a/S1_reduction/src/js/app.js b/S1_reduction/src/js/app.js
index 58986a0..3d7f052 100644
--- a/S1_reduction/src/js/app.js
+++ b/S1_reduction/src/js/app.js
@@ -4,7 +4,7 @@
 var APP = (function () {
   "use strict";
   function $(id) { return document.getElementById(id); }
-  var STEPS = ["Fracture", "Construct", "Reduce", "Canal & anterior column", "Debrief"];
+  var STEPS = ["Classify", "Construct", "Reduce", "Canal", "Debrief"];
   var TECH = [
     { name: "Align with rod", sub: "Angle-stable screws are seated on a contoured rod", line: "The rod prescribes the profile: every monoaxial screw is driven to 90° against its own rod segment." },
     { name: "Cantilever · push in apex", sub: "Rod fixed cranially, levered into the caudal screws", line: "The rod is locked cranially first. Pushing its dorsal stand-off into the caudal tulips, over the index screw, levers the cranial vertebra upright." },
@@ -13,17 +13,27 @@ var APP = (function () {
   var INJ_TXT = {
     a3: { t: "A3 · incomplete burst", s: "One endplate and the posterior wall", n: "Superior endplate and cranial half of the posterior wall are fractured. The disc below is intact, the posterior ligament complex holds." },
     a4: { t: "A4 · complete burst", s: "Both endplates and the posterior wall", n: "Both endplates and the whole posterior wall are fractured, with marked comminution. Often a vertical lamina split from axial load; the tension band is intact." },
-    pll: { t: "A4 · PLL disrupted", s: "Fragment has lost its ligament attachment", n: "Complete burst in which the posterior annulus and the posterior longitudinal ligament are torn. The retropulsed fragment no longer follows distraction." }
+    pll: { t: "A4 · PLL disrupted", s: "Fragment has lost its ligament attachment", n: "Complete burst in which the posterior annulus and the posterior longitudinal ligament are torn. Only a small residual indirect effect remains." }
   };
   var S, R, demo = { token: 0, run: false }, panelKey = "", runs = [];
 
   function defaults() {
-    return { step: 0, injury: "a4", postural: false, tech: 0, traj: "par", rod: "pre", contour: 4, types: { cran: "mono", idx: "poly", caud: "mono" }, idxScrew: false, placed: false,
+    return { step: 0, pattern:"a4", phase:1, injury: "a4", postural: false, tech: 0, traj: "par", rod: "pre", contour: 4, types: { cran: "mono", idx: "poly", caud: "mono" }, idxScrew: false, placed: false,
       seat: 0, FD: 0, cseat: 0, A: 0, lockC: false, FJ: 0, cwash: false, nuts: false, lam: false, V: 0, ventral: false, E: 0 };
   }
   function resetManoeuvre() { S.placed = false; S.seat = 0; S.FD = 0; S.cseat = 0; S.A = 0; S.lockC = false; S.FJ = 0; S.nuts = false; S.lam = false; S.V = 0; S.ventral = false; S.E = 0; if (S.step > 1) S.step = 1; }
-  function kTxt(k) { return k < -0.5 ? Math.round(-k) + "° L" : Math.round(Math.abs(k)) + "°"; }
-  function pct(v) { return Math.round(v) + "%"; }
+  /* Presentation only. Do not display a rounded success when a teaching
+     target was narrowly missed. Status checks always use unrounded values. */
+  function kTxt(k) {
+    var a=Math.abs(k),txt=Math.round(a);
+    if(a>5&&txt===5)txt=a<5.05?">5":a.toFixed(1);
+    return txt+"°"+(k<-.5?" L":"");
+  }
+  function pct(v) {
+    var n=Math.round(v);
+    if((n===50||n===85||n===90||n===95||n===100)&&v<n-1e-10)return (v>n-.05?"<"+n:v.toFixed(1))+"%";
+    return n+"%";
+  }
   function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
 
   /* ---------- pictograms ---------- */
@@ -53,7 +63,7 @@ var APP = (function () {
   function acts() {
     var a = [], no = function () { return false; }, deg = function (v) { return Math.round(v) + "°"; };
     var need = R.M.needMm.toFixed(1), o = R.o;
-    function seatTxt() { return o.blocked ? "stops at " + Math.round(o.seat * 100) + "%" : o.seat >= 0.999 ? "seated" : Math.round(o.seat * 100) + "% of the way"; }
+    function seatTxt() { return o.blocked ? "stops at " + Math.round(o.seat * 100) + "%" : o.seated ? "seated" : Math.round(o.seat * 100) + "% of the way"; }
     function distTxt() { return o.distr.toFixed(1) + " mm"; }
     var feel = " The tissues give way easily at first and stiffen as they come under tension: <b>the same extra force moves less and less</b>.";
     if (S.tech === 0) {
@@ -81,7 +91,7 @@ var APP = (function () {
         hint: "Asymmetric: the caudal set screws stay tight, only the <b>cranial head slides</b> along the rod. Posterior wall deficit here: <b>" + need + " mm</b>. Stop when the wall is out to length." });
     } else {
       a.push({ k: "cwash", n: "1", tog: [["0", "Free clamps"], ["1", "C-washers"]], title: "Clamps on the rod", fmt: function () { return S.cwash ? "5 mm stop" : "sliding"; }, dis: function () { return S.nuts; }, ok: function () { return S.cwash; },
-        hint: "With a fractured posterior wall, place <b>C-washers 5 mm from the clamps</b>. They stop the clamps and move the centre of rotation from the posterior wall to the rod." });
+        hint: "This construct places <b>C-washers 5 mm from the clamps</b>. They stop the clamps and move the centre of rotation from the posterior wall to the rod." });
       a.push({ k: "FJ", n: "2", force: "Force on the pins", title: "Lever the pins into lordosis", min: 0, max: 100, step: 1, frac: true, fmt: function () { return (o.blocked ? "stops at " : "") + Math.round(o.J) + "°"; }, dis: function () { return S.nuts; }, ok: function () { return o.J > 0 && S.nuts; },
         hint: "Bring the pin ends together: caudal pins are angled cranially, cranial pins caudally. Long lever arms make this the strongest lordosing manoeuvre." + feel });
       a.push({ k: "nuts", n: "3", tog: [["0", "Loose"], ["1", "Tightened"]], title: "Tighten the nuts", fmt: function () { return S.nuts ? "angle fixed" : "free"; }, dis: no, ok: function () { return S.nuts; },
@@ -94,9 +104,9 @@ var APP = (function () {
   function actsAnterior() {
     var a = [], pc = function (v) { return Math.round(v * 100) + "%"; }, full = S.injury !== "a3";
     a.push({ k: "lam", n: "A", tog: [["0", "Indirect only"], ["1", "Laminectomy"]], title: "Direct posterior decompression", fmt: function () { return S.lam ? "open" : "—"; }, dis: function () { return false; }, ok: function () { return S.lam; },
-      hint: "If the fragment does not follow distraction, open the canal from posterior and reduce the fragment under vision." });
-    a.push({ k: "V", n: "B", title: "Impact the fragment ventrally", min: 0, max: 100, step: 1, frac: true, fmt: pc, dis: function () { return !S.lam; }, ok: function () { return S.V > 0.6; },
-      hint: "An impactor drives the retropulsed fragment back into the body. This works <b>independently of the PLL</b>." });
+      hint: "In this model, opening the dorsal arch and impacting the fragment are separate actions. Compare the canal values before and after each." });
+    a.push({ k: "V", n: "B", title: "Impact the fragment ventrally", min: 0, max: 100, step: 1, frac: true, fmt: pc, dis: function () { return !S.lam||(full&&S.ventral); }, ok: function () { return S.V > 0.6; },
+      hint: "An impactor drives the retropulsed fragment back into the body. Direct reduction is independent of the PLL. The model retains the larger of indirect and direct correction." });
     a.push({ k: "ventral", n: "C", tog: [["0", "None"], ["1", full ? "Body replacement" : "Cage T12–L1"]], title: "Anterior column reconstruction", fmt: function () { return S.ventral ? (full ? "T12–L2" : "T12–L1") : "—"; }, dis: function () { return false; }, ok: function () { return S.ventral; },
       hint: full ? "Corpectomy of the comminuted body, including the retropulsed fragment, and an expandable replacement from the T12 to the L2 endplate." : "The injured disc and the fractured endplate are replaced by a cage; the intact lower half of L1 is kept." });
     if (full) a.push({ k: "E", n: "D", title: "Expand the implant", min: 0, max: 100, step: 1, frac: true, fmt: pc, dis: function () { return !S.ventral; }, ok: function () { return S.E >= 0.9; },
@@ -122,13 +132,7 @@ var APP = (function () {
   function renderPanel() {
     var h = "", i, k, inj;
     if (S.step === 0) {
-      h += '<div class="card"><h2>Which fracture are you treating?</h2><p class="lead">L1 burst fracture, AO Spine type A. The posterior ligament complex is intact in all three.</p><div class="stack">';
-      ["a3", "a4", "pll"].forEach(function (k) {
-        var t = JSON.parse(JSON.stringify(S)); t.injury = k; t.placed = false; var m = MECH.evaluate(t).M;
-        h += '<button type="button" class="opt' + (S.injury === k ? " on" : "") + '" data-k="injury" data-v="' + k + '">' + icoInj(k) + "<span><b>" + INJ_TXT[k].t + "</b><span>" + INJ_TXT[k].s + '</span><span class="nums">' + kTxt(m.kyph) + " kyphosis · ant. " + pct(m.ha) + " · canal " + pct(m.canal) + "</span></span></button>";
-      });
-      h += '</div></div><div class="card"><h3>Morphology</h3><p class="note">' + INJ_TXT[S.injury].n + '</p><div style="height:10px"></div>' + row("Positioning", seg("postural", S.postural ? "1" : "0", [["0", "As injured"], ["1", "On the frame"]])) +
-        '<p class="small">Prone positioning on a frame is the first reduction step: it already restores part of the alignment before any implant is placed.</p></div>' + nav(null, 1, "Plan the construct");
+      h=Training.panel(S,R,row,seg,nav);
     } else if (S.step === 1) {
       h += '<div class="card"><h2>Plan the construct</h2><p class="lead">Technique, screw type and trajectory decide what the rod can transmit.</p><div class="stack">';
       for (i = 0; i < 3; i++) h += '<button type="button" class="opt' + (S.tech === i ? " on" : "") + '" data-k="tech" data-v="' + i + '">' + icoTech(i) + "<span><b>" + TECH[i].name + "</b><span>" + TECH[i].sub + "</span></span></button>";
@@ -152,8 +156,9 @@ var APP = (function () {
     } else if (S.step === 3) {
       h += '<div class="card"><h2>Canal and anterior column</h2><p class="lead">Two questions remain after the posterior reduction: is the canal free, and can the anterior column carry load?</p><div class="stack">' + actsAnterior().map(actHTML).join("") + "</div></div>" + nav(2, 4, "Debrief");
     } else {
-      h += debriefHTML();
+      h += Training.debrief(S)+debriefHTML();
     }
+    if(Training.paused()&&(S.step===0||S.step===4))h='<button class="btn pri wide" type="button" data-training="resume">Return to classification round</button>'+h;
     $("panel").innerHTML = h; panelKey = keyOf();
     syncPanel();
   }
@@ -183,9 +188,9 @@ var APP = (function () {
     function p(v) { return (100 * MECH.clamp((v - lo) / (hi - lo), 0, 1)).toFixed(1); }
     return '<div class="m" data-s="' + status + '"><div class="m-top"><span class="m-l">' + label + " <i>" + sub + '</i></span><b class="m-v">' + txt + '</b></div><div class="bar"><span class="zone" style="left:' + p(z0) + "%;width:" + (p(z1) - p(z0)).toFixed(1) + '%"></span><span class="from" style="left:' + p(from) + '%"></span><span class="knob" style="left:' + p(val) + '%"></span></div><div class="m-s"><span>' + foot[0] + "</span><span>" + foot[1] + "</span></div></div>";
   }
-  function status() {
-    var M = R.M;
-    return { kyph: Math.abs(M.kyph) <= 5.5 ? "ok" : M.kyph < -6.5 ? "bad" : "", ha: M.ha >= 90 ? "ok" : "", hp: M.hp >= 95 ? "ok" : "", canal: M.canal >= 85 ? "ok" : M.canal < 50 ? "bad" : "" };
+  function status(data) {
+    var M = data||R.M;
+    return { kyph: Math.abs(M.kyph) <= 5 ? "ok" : M.kyph < -6.5 ? "bad" : "", ha: M.ha >= 90 ? "ok" : "", hp: M.hp >= 95 ? "ok" : "", canal: M.canal >= 85 ? "ok" : M.canal < 50 ? "bad" : "" };
   }
   function txRows() {
     var o = R.o, rows = [], placed = S.placed;
@@ -208,13 +213,50 @@ var APP = (function () {
     var rank = { bad: 0, warn: 1, good: 2, info: 3 };
     return R.W.map(function (w, i) { return { w: w, i: i }; }).sort(function (a, b) { return rank[a.w.level] - rank[b.w.level] || a.i - b.i; }).slice(0, 4).map(function (x) { return x.w; });
   }
+  /* A sensitivity analysis of the current A4 case. The separate disrupted
+     preset has different baseline angles, so do not simply swap presets. */
+  function matched(){
+    if(S.injury==="a3"||S.step<2)return null;
+    var inputs=Object.assign({},S,{lam:false,V:0,ventral:false,E:0});
+    return [MECH.evaluate(inputs,true),MECH.evaluate(inputs,false)];
+  }
+  function comparison(){
+    var rows=matched();if(!rows)return "";
+    return '<div class="card match"><h3>A4 · indirect reduction</h3><table class="matchTable"><thead><tr><th>Annulus / PLL</th><th>Offset</th><th>Canal</th></tr></thead><tbody>'+
+      rows.map(function(r,i){
+        return '<tr class="'+(r.inj.pll===R.inj.pll?'now':'')+'"><td>'+(i?'Disrupted':'Attached')+'</td><td>'+r.retro.toFixed(1)+' mm</td><td>'+pct(r.M.canal)+'</td></tr>';
+      }).join("")+'</tbody></table><p class="small">Same injury geometry, construct and applied forces. Direct impaction and reconstruction are excluded. Blue marks the selected attachment model.</p></div>';
+  }
+  function replayGauges(){
+    if(S.step!==0||!TLModel.burst(S.pattern)||Training.quiz())return;
+    var f=S.phase, hp=MECH.lerp(MECH.AN.h0,R.q.hp,f);
+    var sh=MECH.bodyShape(R.q.thc*f,R.q.thk*f,hp,R.inj);
+    var values=[R.M.kyph*f,100*sh.ha/MECH.AN.h0,100*hp/MECH.AN.h0,100*(1-R.retro*f/MECH.AN.canal)];
+    var left=[-25,30,30,20],right=[30,100,100,100],strip=$("mstrip").children;
+    var indicators=status({kyph:values[0],ha:values[1],hp:values[2],canal:values[3]});
+    var colors=[indicators.kyph,indicators.ha,indicators.hp,indicators.canal];
+    var gauges=$("side").querySelectorAll(".m");
+    for(var i=0;i<gauges.length&&i<4;i++){
+      var v=values[i],txt=i?pct(v):kTxt(v),g=gauges[i],span=strip[i];
+      g.dataset.s=colors[i];g.querySelector(".m-v").textContent=txt;
+      g.querySelector(".knob").style.left=(100*MECH.clamp((v-left[i])/(right[i]-left[i]),0,1)).toFixed(1)+"%";
+      if(span){span.dataset.s=colors[i];span.querySelector("b").textContent=txt;}
+    }
+    var value=document.querySelector("#scanText b");
+    if(value)value.textContent=(f*R.retro).toFixed(1)+" mm";
+    var title=$("side").querySelector("h3");if(title)title.textContent=f<1?"Replay · model values":"Reduction targets";
+  }
   function renderSide() {
+    if(S.step===0&&(!TLModel.burst(S.pattern)||Training.quiz())){$("side").innerHTML=Training.side(S);return;}
+
     var M = R.M, st = status(), h = "", torn = !R.inj.pll, tot;
-    h += '<div class="card"><h3>Reduction status</h3>' +
+    h += '<div class="card"><h3>Reduction targets</h3>' +
       gauge("k", "Kyphosis", "T12–L2", M.kyph, kTxt(M.kyph), -25, 30, -5, 5, M.kyph0, st.kyph, ["lordosis", "target ±5°"]) +
       gauge("a", "Anterior height", "L1", M.ha, pct(M.ha), 30, 100, 90, 100, M.ha0, st.ha, ["injured " + pct(M.ha0), "target ≥ 90%"]) +
       gauge("p", "Posterior height", "L1", M.hp, pct(M.hp), 30, 100, 95, 100, M.hp0, st.hp, ["injured " + pct(M.hp0), "target ≥ 95%"]) +
       gauge("c", "Canal", "sagittal", M.canal, pct(M.canal), 20, 100, 85, 100, M.canal0, st.canal, ["injured " + pct(M.canal0), "target ≥ 85%"]) + "</div>";
+    if(M.corpectomy)h+='<div class="keypoint">The body has been removed. Height values retain the reduction geometry before its removal. Canal clearance includes the corpectomy.</div>';
+    h+=comparison();
     var F = M.frag, corp = M.corpectomy;
     function fr(cls, name, att, v, txt) { return '<div class="fr ' + cls + '"><i></i><span class="fr-n"><b>' + name + "</b><span>" + att + '</span></span><span class="fr-v">' + txt + '</span><span class="fr-b"><span style="width:' + Math.round(100 * v) + '%"></span></span></div>'; }
     h += '<div class="card"><h3>Fragments · ligamentotaxis</h3><div class="frs">' +
@@ -222,11 +264,11 @@ var APP = (function () {
       fr("rim", "Posterior rim", "on annulus", corp ? 0 : F.rimPost, corp ? "removed" : pct(100 * F.rimPost)) +
       fr("wall" + (torn ? " torn" : ""), "Posterior-wall fragment", torn ? "attachments torn" : "on posterior annulus + PLL", corp ? 0 : F.wall, corp ? "removed" : pct(100 * F.wall)) +
       fr("cen", "Central endplate", "no soft-tissue attachment", 0, corp ? "removed" : M.supported ? "bridged" : "stays") + '</div><p class="small">' +
-      (corp ? "Corpectomy: the comminuted body and its fragments are removed." : torn ? "Posterior annulus and PLL torn: distraction lengthens the segment, but the wall fragment is not pulled back." : M.pwFrac < 0.05 ? "Ligaments slack. Restoring length pulls every fragment that still hangs on annulus, ALL or PLL back into line." : "Ligaments under tension (" + Math.round(M.pwFrac * 100) + "% of the posterior length). Attached fragments follow, the wall fragment about " + Math.round(100 * MECH.LIG.max) + "% of the way at best (Zou 1993); the central endplate cannot" + (M.voidFrac > 0.04 && !M.supported ? " — bone void " + Math.round(M.voidFrac * 100) + "% of the body height." : ".")) + "</p></div>";
+      (corp ? "Corpectomy: the comminuted body and its fragments are removed." : torn ? "With disrupted attachments the model retains only a small fraction of the indirect effect." : M.pwFrac < 0.05 ? "Ligaments slack. Restoring length pulls every fragment that still hangs on annulus, ALL or PLL back into line." : "Ligaments under tension (" + Math.round(M.pwFrac * 100) + "% of the posterior length). Attached fragments follow, the wall fragment about " + Math.round(100 * MECH.LIG.max) + "% of the way at best (Zou 1993); the central endplate cannot" + (M.voidFrac > 0.04 && !M.supported ? " — bone void " + Math.round(M.voidFrac * 100) + "% of the body height." : ".")) + "</p></div>";
     h += '<div class="card"><h3>Force transmission</h3>' + txRows() + "</div>";
     tot = M.lsc >= 7 ? (M.supported ? "done" : "hi") : "";
     h += '<div class="card"><h3>Load sharing</h3><div class="lsc"><span class="pill">Comminution <b>' + M.lscParts[0] + '</b></span><span class="pill">Apposition <b>' + M.lscParts[1] + '</b></span><span class="pill">Correction <b>' + M.lscParts[2] + '</b></span><span class="pill tot ' + tot + '"><b>' + M.lsc + "</b> / 9</span></div><p class=\"small\">" +
-      (M.supported ? "Anterior column reconstructed." : M.lsc >= 7 ? "7 or more: a short posterior construct alone is likely to fail. Plan anterior support." : "Below 7: the fractured body can share load with a short posterior construct.") + "</p></div>";
+      (M.supported ? "Anterior column reconstructed." : M.lsc >= 7 ? "High comminution or correction in this model. The score alone cannot predict construct failure." : "Lower model score. This alone cannot establish construct stability.") + "</p></div>";
     h += '<div class="card"><h3>Coach</h3><div class="coach">' + coachList().map(function (w) { return '<div class="msg ' + w.level + '"><span>' + w.text + "</span></div>"; }).join("") + "</div></div>";
     h += '<div class="card"><h3>Legend</h3><div class="legend"><span><i style="background:var(--bad)"></i>fracture line</span><span><i style="background:var(--f-rim)"></i>rim fragment</span><span><i style="background:var(--f-wall)"></i>wall fragment</span><span><i style="background:var(--f-cen)"></i>central fragment</span><span><i style="background:var(--teal)"></i>PLL</span><span><i style="background:#e08a1a"></i>posterior annulus fibres</span><span><i style="background:#e8b0aa"></i>dural sac</span><span><i style="background:#b5d3de"></i>facet cartilage</span><span><i style="background:var(--brass)"></i>rod, Schanz pin</span><span><i style="background:#2f74c6"></i>set screw locked</span><span><i style="background:var(--accent)"></i>force, motion</span></div></div>';
     $("side").innerHTML = h;
@@ -239,36 +281,19 @@ var APP = (function () {
     if (S.step === 0) return "Injured segment: wedged L1 in fragments, posterior-wall fragment in the canal, posterior annulus and PLL slack.";
     if (S.step === 1) return "Screws previewed in the injured spine. Change the trajectory and watch the entry point shift.";
     if (S.step === 4) return "";
-    if (S.step === 3) return S.ventral ? (S.injury === "a3" ? "Cage replaces the injured disc and endplate." : "Corpectomy and expandable vertebral body replacement.") : S.lam ? "Laminectomy: the fragment is impacted ventrally under vision." : "Check the canal and the load-sharing score before you finish.";
+    if (S.step === 3) return S.ventral ? (S.injury === "a3" ? "Cage replaces the injured disc and endplate." : "Corpectomy and expandable vertebral body replacement.") : S.lam ? (S.V>0?"Direct impaction moves the posterior wall fragment ventrally once it exceeds the indirect correction.":"Dorsal arch opened. No direct impaction has been applied.") : "Check the canal and the load-sharing score before you finish.";
     if (S.tech === 0) return o.blocked ? "Tissue limit: the rod stands proud of the heads and cannot be seated." : S.seat <= 0 ? (S.rod === "pre" ? "Rod contoured outside the wound. Nothing moves yet." : "Straight rod, ready to be seated.") : S.seat < 1 ? "Rod pushed into the tulips: the vertebrae rotate onto the rod." : o.distr > 0 ? "Heads slide along the rod. The posterior wall lengthens, posterior annulus and PLL tighten." : "Set screws tight. The spine has taken the shape of the rod.";
     if (S.tech === 1) return o.omegaC == null ? "Open polyaxial head: the rod rotates about the screw head." : o.blocked ? "Tissue limit: the rod cannot be brought into the caudal heads." : S.cseat <= 0 ? "Rod and cranial screw are one rigid unit. The caudal end stands off dorsally." : S.cseat < 1 ? "Cantilever over the index screw: the cranial vertebra is levered upright." : o.distr > 0 ? "Cranial head slides cranially along the locked rod." : "Rod captured caudally. Set screws tight.";
     return o.J <= 0 ? "Pins, clamps and rod mounted. Clamps " + (S.cwash ? "stop at the C-washers." : "slide freely.") : !S.nuts ? "Pin ends are brought together. Rotation about the " + (o.cor === "rod" ? "rod." : "posterior wall.") : o.distr > 0 ? "Clamps distracted along the rod." : "Nuts tight: the construct is angle-stable.";
   }
-  function axialSVG() {
-    var M = R.M, r = R.retro / MECH.AN.canal, full = S.injury !== "a3", corp = M.corpectomy, lam = S.lam, d = 34 * r, s = "";
-    s += '<svg viewBox="0 0 160 118" role="img" aria-label="Axial section through L1">';
-    if (corp) s += '<path d="M80 8 C112 8 128 22 128 40 C128 56 114 62 100 62 L60 62 C46 62 32 56 32 40 C32 22 48 8 80 8 Z" fill="none" stroke="var(--line)" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="80" cy="35" r="19" fill="var(--surface2)" stroke="var(--muted)" stroke-width="2"/><circle cx="80" cy="35" r="11" fill="none" stroke="var(--muted)" stroke-width="1.2"/>';
-    else s += '<path d="M80 8 C112 8 128 22 128 40 C128 56 114 62 100 62 L60 62 C46 62 32 56 32 40 C32 22 48 8 80 8 Z" fill="var(--bone)" stroke="var(--ink)" stroke-width="1.3"/>' + '<path d="M62 14 L70 40 M80 10 L78 44 M98 14 L92 40' + (full ? " M44 34 L116 30" : "") + '" stroke="var(--bad)" stroke-width="1.3" fill="none" stroke-linecap="round"/>';
-    s += '<path d="M56 62 L46 80 M104 62 L114 80" stroke="var(--bone)" stroke-width="11" stroke-linecap="round"/><path d="M56 62 L46 80 M104 62 L114 80" stroke="var(--ink)" stroke-width="1" opacity="0.25" fill="none"/>';
-    if (!lam) s += '<path d="M46 80 Q50 100 80 102 Q110 100 114 80" fill="none" stroke="var(--bone)" stroke-width="10" stroke-linecap="round"/><path d="M80 102 L80 114" stroke="var(--bone)" stroke-width="9" stroke-linecap="round"/>';
-    else s += '<path d="M46 80 l4 9 M114 80 l-4 9" stroke="var(--bone)" stroke-width="10" stroke-linecap="round"/>';
-    s += '<path d="M62 64 L98 64 L107 80 Q104 92 80 94 Q56 92 53 80 Z" fill="var(--surface)" stroke="var(--line)" stroke-width="1"/>';
-    var top = 66 + d, ry = Math.max(5, (92 - top) / 2 - 1), cy = top + ry + 0.5, col = r > 0.5 ? "var(--bad)" : r > 0.25 ? "var(--warn)" : "var(--ok)";
-    s += '<ellipse cx="80" cy="' + cy.toFixed(1) + '" rx="' + (15 + d * 0.16).toFixed(1) + '" ry="' + ry.toFixed(1) + '" fill="' + col + '" opacity="0.26"/><ellipse cx="80" cy="' + cy.toFixed(1) + '" rx="' + (15 + d * 0.16).toFixed(1) + '" ry="' + ry.toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="1.5"/>';
-    if (!corp && d > 0.6) s += '<path d="M64 63 L96 63 L92 ' + (64 + d).toFixed(1) + " L68 " + (64 + d).toFixed(1) + ' Z" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.4" stroke-linejoin="round"/>';
-    if (!R.inj.pll && !corp) s += '<path d="M62 ' + (65.5 + d).toFixed(1) + " h10 m16 0 h10" + '" stroke="var(--bad)" stroke-width="2" stroke-linecap="round"/>';
-    else if (!corp) s += '<path d="M62 ' + (65.5).toFixed(1) + " Q80 " + (65.5 + d * 2.1).toFixed(1) + " 98 65.5" + '" stroke="var(--teal)" stroke-width="2" fill="none" stroke-linecap="round" opacity="' + (0.45 + 0.55 * M.pwFrac).toFixed(2) + '"/>';
-    s += "</svg>";
-    return s + '<div class="cap"><span>Axial · L1</span><b>canal ' + pct(M.canal) + "</b></div>";
-  }
   function renderStage() {
-    $("chips").innerHTML = '<span class="chip fx">L1 · ' + INJ_TXT[S.injury].t + "</span>" + (S.step >= 1 ? '<span class="chip">' + TECH[S.tech].name + "</span>" : "") + (S.postural ? '<span class="chip">positioned in lordosis</span>' : "");
-    $("caption").textContent = captionText();
-    $("axial").innerHTML = axialSVG();
+    if(S.step>0)$("chips").innerHTML = '<span class="chip fx">L1 · ' + INJ_TXT[S.injury].t + "</span>" + (S.step >= 1 ? '<span class="chip">' + TECH[S.tech].name + "</span>" : "") + (S.postural ? '<span class="chip">positioned in lordosis</span>' : "");
+    if(S.step>0)$("caption").textContent = S.step===4?"Select another strategy to compare your results in the debrief.":captionText();
+    Training.stage(S,R);
   }
   function renderSteps() {
     var h = "", i;
-    for (i = 0; i < STEPS.length; i++) h += '<button type="button" class="step' + (S.step === i ? " on" : S.step > i ? " done" : "") + '" data-go="' + i + '"' + (i >= 2 && !S.placed ? " disabled" : "") + '><span class="n">' + (i + 1) + "</span>" + STEPS[i] + "</button>";
+    for (i = 0; i < STEPS.length; i++) h += '<button type="button" class="step' + (S.step === i ? " on" : S.step > i ? " done" : "") + '" data-go="' + i + '"' + ((i>=2&&!S.placed)||(i>0&&(!TLModel.burst(S.pattern)||Training.quiz()))?" disabled":"") + '><span class="n">' + (i + 1) + "</span>" + STEPS[i] + "</button>";
     $("steps").innerHTML = h;
   }
 
@@ -280,7 +305,7 @@ var APP = (function () {
   function logRun() {
     var M = R.M, sig = [S.injury, runLabel(), Math.round(M.kyph), Math.round(M.ha), Math.round(M.hp), Math.round(M.canal), M.supported].join("|");
     if (runs.length && runs[runs.length - 1].sig === sig) return;
-    runs.push({ sig: sig, inj: INJ_TXT[S.injury].t.split(" · ")[0], label: runLabel(), kyph: kTxt(M.kyph), ha: pct(M.ha), hp: pct(M.hp), canal: pct(M.canal), sup: M.supported });
+    runs.push({ sig: sig, inj: S.injury==="pll"?"A4 · PLL torn":INJ_TXT[S.injury].t.split(" · ")[0], label: runLabel(), kyph: kTxt(M.kyph), ha: pct(M.ha), hp: pct(M.hp), canal: pct(M.canal), sup: M.supported });
     if (runs.length > 5) runs.shift();
   }
   function runsHTML() {
@@ -296,16 +321,18 @@ var APP = (function () {
     h += '<div class="card"><h2>Debrief</h2><p class="lead">' + INJ_TXT[S.injury].t + " · " + TECH[S.tech].name + '</p><table class="deb"><thead><tr><th></th><th>Injured</th><th>Now</th><th>Target</th></tr></thead><tbody>' +
       tr("Kyphosis T12–L2", kTxt(M.kyph0), kTxt(M.kyph), "±5°", st.kyph === "ok") + tr("Anterior height", pct(M.ha0), pct(M.ha), "≥ 90%", st.ha === "ok") + tr("Posterior height", pct(M.hp0), pct(M.hp), "≥ 95%", st.hp === "ok") + tr("Canal", pct(M.canal0), pct(M.canal), "≥ 85%", st.canal === "ok") +
       tr("Anterior column", "score " + (R.inj.lsc[0] + R.inj.lsc[1] + 1), "score " + M.lsc, "support", M.lsc < 7 || M.supported) + "</tbody></table></div>";
-    if (S.tech === 0) pts.push(c === "mono" && k === "mono" ? "Both end screws were angle-stable, so the rod (" + (S.rod === "pre" ? S.contour + "° contour" : "straight") + ") and the " + S.traj.replace("par", "parallel").replace("con", "convergent").replace("div", "divergent") + " trajectories together prescribed the profile." : "At least one end was polyaxial: that vertebra was captured, not corrected.");
-    if (S.tech === 1) pts.push(c === "poly" ? (S.lockC ? "You chose the correction yourself: " + Math.round(S.A) + "° of dorsal rod angle, frozen by the cranial set screw, became lordosing leverage." : "The cranial polyaxial head was never locked, so no cantilever was possible.") : "The monoaxial cranial screw fixed the rod at 90°; the cantilever restored what its trajectory dictated.");
-    if (S.tech === 1 && k === "poly") pts.push("The caudal polyaxial screws captured the rod without correcting the segment below the fracture.");
-    if (S.tech === 2) pts.push(S.cwash ? "C-washers moved the centre of rotation to the rod, so the posterior wall opened while you lordosed." : "With free clamps the pins hinged on the fractured posterior wall" + (M.canal < M.canal0 + 1 && !S.lam && !M.corpectomy ? ", which pushed the fragment further into the canal." : "."));
-    pts.push(R.o.distr > 0 ? "Distraction of " + R.o.distr.toFixed(1) + " mm restored the posterior wall to " + pct(M.hp) + (R.inj.pll ? " and tensioned the posterior annulus and the PLL." : ", but the torn posterior ligaments could not reduce the fragment.") : "No distraction was applied: the posterior wall stayed at " + pct(M.hp) + ", posterior annulus and PLL slack.");
+    if (S.tech !== 2 && !R.o.seated) pts.push("The rod did not reach both nominal seats. The final correction is incomplete.");
+    if (S.tech === 0 && R.o.seated) pts.push(c === "mono" && k === "mono" ? "Both end screws were angle-stable, so the rod (" + (S.rod === "pre" ? S.contour + "° contour" : "straight") + ") and the " + S.traj.replace("par", "parallel").replace("con", "convergent").replace("div", "divergent") + " trajectories together prescribed the profile." : "At least one end was polyaxial: that vertebra was captured, not corrected.");
+    if (S.tech === 1 && R.o.seated) pts.push(c === "poly" ? (S.lockC ? "You chose the correction yourself: " + Math.round(S.A) + "° of dorsal rod angle, frozen by the cranial set screw, became lordosing leverage." : "The cranial polyaxial head was never locked, so no cantilever was possible.") : "The monoaxial cranial screw fixed the rod at 90°; the cantilever restored what its trajectory dictated.");
+    if (S.tech === 1 && R.o.seated && k === "poly") pts.push("The caudal polyaxial screws captured the rod without correcting the segment below the fracture.");
+    if (S.tech === 2&&R.o.J>0) pts.push(R.o.cor==="rod" ? "C-washers moved the centre of rotation to the rod, so the posterior wall opened while you lordosed." : "Before clamp engagement the pivot lay on the fractured posterior wall" + (M.canal < M.canal0 + 1 && !S.lam && !M.corpectomy ? ", which pushed the fragment further into the canal." : "."));
+    pts.push(R.o.distr > 0 ? "Distraction of " + R.o.distr.toFixed(1) + " mm restored the posterior wall to " + pct(M.hp) + (R.inj.pll ? " and tensioned the posterior annulus and the PLL." : ", but the disrupted attachments transmitted little indirect reduction.") : R.o.cor==="rod"&&M.hp>M.hp0?"Levering against the washers increased posterior height to "+pct(M.hp)+" without separate distraction.":"No additional distraction was applied. Posterior height was "+pct(M.hp)+".");
     if (R.o.overDistr > 1.2) pts.push("You distracted " + R.o.overDistr.toFixed(1) + " mm beyond what the body could take up. That length went into the discs.");
     if (R.o.blocked) pts.push(S.tech === 2 ? "The posterior column was out to length before the kyphosis was fully corrected; the soft tissues stopped the manoeuvre." : "The construct prescribed more lordosis than the soft tissues allow, so the rod could not be seated.");
-    if (!M.corpectomy && M.haFrac > 0.5) pts.push("Rim and wall fragments followed their ligaments; the central endplate fragments stayed impacted" + (M.supported ? ", bridged by the anterior implant." : " and left a void of about " + Math.round(M.voidFrac * 100) + "% of the body height."));
-    if (S.lam) pts.push("Direct decompression through the laminectomy cleared the canal independently of ligamentotaxis.");
-    pts.push(M.supported ? "The anterior column was reconstructed, so the posterior construct shares load." : M.lsc >= 7 ? "Load-sharing score " + M.lsc + " without anterior support: expect loss of correction (5–10° within six months is common even in uneventful courses)." : "Load-sharing score " + M.lsc + ": the body can share load with the short posterior construct.");
+    if (!M.corpectomy && M.haFrac > 0.5) pts.push("The rim moved as height was restored. The central endplate fragments stayed impacted" + (M.supported ? ", bridged by the anterior implant." : " and left a void of about " + Math.round(M.voidFrac * 100) + "% of the body height."));
+    if (S.lam) pts.push("Laminectomy opens the posterior arch. Only impaction moves the wall fragment directly from this approach.");
+    if (M.corpectomy) pts.push("The 100% canal value reflects removal of the posterior wall fragment. The height gauges retain the alignment before body replacement.");
+    pts.push(M.supported ? "The anterior column was reconstructed, so the posterior construct shares load." : M.lsc >= 7 ? "Load-sharing score " + M.lsc + " without anterior support. Compare strategies. This score alone cannot predict failure (Stam 2020)." : "Load-sharing score " + M.lsc + ": the body can share load with the short posterior construct.");
     h += '<div class="card"><h3>What drove this result</h3><ul class="pts">' + pts.map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul></div>";
     h += '<div class="card"><h3>Principle</h3><p class="note">' + TECH[S.tech].line + "</p></div>" + runsHTML();
     h += '<div class="navrow"><button class="btn" type="button" data-go="3">Back</button><button class="btn pri" type="button" data-go="again">Try another strategy</button></div>';
@@ -314,14 +341,15 @@ var APP = (function () {
 
   /* ---------- state changes ---------- */
   function recompute(light) {
-    R = MECH.evaluate(S); VIEW.update(R, S);
+    R = MECH.evaluate(S); R.classificationOnly=!TLModel.burst(S.pattern); VIEW.update(R, S);
     if (!light && keyOf() !== panelKey) renderPanel(); else syncPanel();
-    renderSide(); renderStage(); if (!light) renderSteps();
+    renderSide(); renderStage(); if(S.phase<1)replayGauges(); if (!light) renderSteps();
   }
   function setKey(k, v) {
     var b = v === "1" || v === true;
-    if (k === "injury") { S.injury = v; resetManoeuvre(); }
-    else if (k === "postural") { S.postural = b; resetManoeuvre(); }
+    if(k==="pattern"){Training.choose(v);return;}
+    if (k === "injury") {if(!MECH.INJ[v])return;Training.stop(); S.injury = S.pattern = v; S.phase=1; resetManoeuvre(); }
+    else if (k === "postural") {Training.stop();S.phase=1; S.postural = b; resetManoeuvre(); }
     else if (k === "tech") { S.tech = +v; S.types = S.tech === 1 ? { cran: "mono", idx: "poly", caud: "poly" } : { cran: "mono", idx: "poly", caud: "mono" }; S.contour = S.tech === 1 ? 5 : 4; S.cwash = false; resetManoeuvre(); }
     else if (k.indexOf("types.") === 0) { S.types[k.slice(6)] = v; resetManoeuvre(); }
     else if (k === "traj" || k === "rod") { S[k] = v; resetManoeuvre(); }
@@ -341,7 +369,10 @@ var APP = (function () {
     recompute(true);
   }
   function go(t) {
-    stopDemo();
+    stopDemo();Training.stop();
+    if((!TLModel.burst(S.pattern)||Training.quiz())&&+t!==0)return;
+    S.phase=1;
+    if(+t===0){resetManoeuvre();}
     if (t === "place") { S.placed = true; S.step = 2; }
     else if (t === "again") { resetManoeuvre(); S.step = 1; }
     else { t = +t; if (t >= 2 && !S.placed) return; S.step = t; }
@@ -351,7 +382,7 @@ var APP = (function () {
   }
 
   /* ---------- guided demo ---------- */
-  function stopDemo() { if (demo.run) { demo.token++; demo.run = false; $("btnDemo").classList.remove("run"); $("btnDemo").innerHTML = "&#9654; Guided demo"; } }
+  function stopDemo() { if (demo.run) { demo.token++; demo.run = false; $("btnDemo").classList.remove("run"); $("btnDemo").innerHTML = "Guided demo"; } }
   function wait(ms, tok) { return new Promise(function (res) { setTimeout(function () { res(tok === demo.token); }, ms); }); }
   function tween(k, to, ms, tok) {
     return new Promise(function (res) {
@@ -368,7 +399,9 @@ var APP = (function () {
   }
   function runDemo() {
     if (demo.run) { stopDemo(); return; }
-    var tok = ++demo.token; demo.run = true; $("btnDemo").classList.add("run"); $("btnDemo").innerHTML = "&#9632; Stop demo";
+    if(Training.quiz()||!TLModel.burst(S.pattern))return;
+    Training.stop();S.phase=1;
+    var tok = ++demo.token; demo.run = true; $("btnDemo").classList.add("run"); $("btnDemo").innerHTML = "Stop demo";
     var seq = [];
     /* the demo applies just enough force: scan the force and keep the largest value that is still clean */
     function dose(key, prep, good, enough) {
@@ -395,14 +428,26 @@ var APP = (function () {
     set(function () { S.step = 3; });
     if (!MECH.INJ[S.injury].pll) { set(function () { S.lam = true; }); tw("V", 1, 2000); }
     if (S.injury !== "a3") { set(function () { S.ventral = true; }); tw("E", 1, 2200); } else set(function () { S.ventral = true; });
-    set(function () { S.step = 4; });
+    set(function () { S.step = 4; logRun(); });
     seq.reduce(function (p, f) { return p.then(function (ok) { return ok === false ? false : f(); }); }, Promise.resolve(true)).then(function () { if (tok === demo.token) stopDemo(); });
   }
 
   /* ---------- boot ---------- */
   function boot() {
     S = defaults();
-    VIEW.init({ canvas: $("gl"), labels: $("labels") });
+    Training.init({
+      pattern:function(id){
+        resetManoeuvre(); S.step=0;S.pattern=id;S.injury=TLModel.burst(id)?id:"a4";S.phase=1;S.postural=false;
+        panelKey="";recompute();
+      },
+      repaint:function(){panelKey="";recompute();},stop:stopDemo,
+      phase:function(f){
+        if(S.step!==0)return;
+        S.phase=MECH.clamp(f,0,1);VIEW.update(R,S);
+        replayGauges();
+      }
+    });
+    VIEW.init({ canvas: $("gl"), labels: $("labels") }); Inspect.init();
     document.addEventListener("click", function (e) {
       var t = e.target.closest ? e.target.closest("[data-go],[data-view],[data-opt],.seg button,.opt") : null; if (!t) return;
       if (t.hasAttribute("data-go")) { go(t.getAttribute("data-go")); return; }
@@ -414,14 +459,16 @@ var APP = (function () {
     });
     document.addEventListener("input", function (e) { var t = e.target; if (t && t.type === "range" && t.hasAttribute("data-k")) { if (demo.run) stopDemo(); setRange(t.getAttribute("data-k"), t.value); } });
     $("btnDemo").addEventListener("click", runDemo);
-    $("btnReset").addEventListener("click", function () { stopDemo(); var inj = S.injury; S = defaults(); S.injury = inj; panelKey = ""; recompute(); VIEW.setView("lateral"); Array.prototype.forEach.call($("views").children, function (b, i) { b.classList.toggle("on", i === 0); }); });
+    $("btnReset").addEventListener("click", function () { stopDemo(); Training.reset(); var inj = S.injury,pattern=S.pattern; S = defaults(); S.injury = inj;S.pattern=pattern; panelKey = ""; recompute(); VIEW.setView("lateral"); Array.prototype.forEach.call($("views").children, function (b, i) { b.classList.toggle("on", i === 0); }); });
     $("btnAbout").addEventListener("click", function () { $("about").hidden = false; });
     $("aboutClose").addEventListener("click", function () { $("about").hidden = true; });
     $("about").addEventListener("click", function (e) { if (e.target === $("about")) $("about").hidden = true; });
     document.addEventListener("keydown", function (e) { if (e.key === "Escape") $("about").hidden = true; });
     recompute();
   }
-  return { boot: boot, state: function () { return S; }, result: function () { return R; }, set: setKey, range: setRange, go: go };
+  return { test:{pick:Inspect.pick,matched:matched,choose:Training.choose,phase:Training.phase,quiz:Training.quiz,challenge:Training.challenge,score:Training.score,
+      submit:Training.submit,section:Sections.vary,trace:Sections.trace,attempts:function(){return runs.slice();},
+      demo:runDemo,running:function(){return demo.run;},stop:stopDemo},boot: boot, state: function () { return S; }, result: function () { return R.classificationOnly?{classificationOnly:true,pattern:S.pattern,phase:S.phase}:R; }, set: setKey, range: setRange, go: go };
 })();
 
 (function(){try{var t0=window.performance&&performance.now?performance.now():0;APP.boot();window.__bootMs=(window.performance&&performance.now?performance.now():0)-t0;}catch(e){window.__showError((/webgl/i.test(String(e&&e.message))?"This browser could not start WebGL, which the 3D view needs. ":"Start-up error (please report): ")+(e&&e.message));if(window.console)console.error(e);}})();
diff --git a/S1_reduction/src/js/cases.js b/S1_reduction/src/js/cases.js
new file mode 100644
index 0000000..dd6d87f
--- /dev/null
+++ b/S1_reduction/src/js/cases.js
@@ -0,0 +1,21 @@
+/* [Literature: Vaccaro 2013, PMID 23970107] Morphology, neurology, modifiers.
+   Clinical vignettes are fictional [Didactic assumption]. Nothing is inferred from
+   canal diameter. These descriptions do not modify any mechanical threshold. */
+var Cases={
+ a0:{name:'Minor process fracture',level:'L1',cue:'An isolated spinous process fragment separates. The vertebral body and tension bands stay intact.',why:'A process fracture alone does not establish a posterior tension band injury.',case:'Local tenderness. Examination is normal. No relevant comorbidity is reported.',n:'N0',m:'–',features:['Intact','Intact','Intact']},
+ a1:{name:'Wedge compression',level:'L1',cue:'The superior endplate is impacted anteriorly. Follow the continuous posterior wall.',why:'Check the posterior wall first. In this example the isolated superior endplate injury stops anterior to it.',case:'A leg deficit resolved before assessment. Initial imaging leaves the posterior tension band uncertain.',n:'N1',m:'M1',features:['Intact','Superior','Intact']},
+ a2:{name:'Split fracture',level:'L1',cue:'A coronal split connects both endplates. The posterior wall remains in one piece.',why:'Both endplates are involved. Without posterior wall involvement this is a split fracture, not a complete burst.',case:'Normal neurology. Severe burns cover the posterior trunk and affect treatment planning.',n:'N0',m:'M2',features:['Intact','Both, linked','Intact']},
+ a3:{name:'Incomplete burst',level:'L1',cue:'The upper endplate and posterior wall are fractured. Trace the intact inferior endplate in section.',why:'One fractured endplate plus a posterior wall fragment defines this burst pattern.',case:'Persistent radicular pain without cord or cauda equina injury. The posterior tension band is intact.',n:'N2',m:'–',features:['Fractured','Superior','Intact']},
+ a4:{name:'Complete burst',level:'L1',cue:'Both endplates and the posterior wall are fractured. The posterior tension band is intact.',why:'A vertical lamina split can accompany axial compression. By itself it does not establish a B injury.',case:'Incomplete spinal cord injury. Testing confirms an intact posterior tension band. No relevant comorbidity.',n:'N3',m:'–',features:['Fractured','Both','Intact']},
+ pll:{name:'Complete burst',level:'L1',cue:'Both endplates and the posterior wall are fractured. The posterior annulus and PLL have lost their attachment to the fragment.',why:'The PLL runs along the vertebral bodies. A torn PLL alone does not establish posterior tension band disruption.',case:'Neurological examination is normal. No relevant comorbidity.',n:'N0',m:'–',features:['Fractured','Both','Intact']},
+ b1:{name:'Transosseous disruption',level:'L1',cue:'A transverse fracture crosses the posterior elements and continues through the L1 body. The cranial part hinges open.',why:'The posterior tension band fails through bone at a single vertebra. Look for continuity of the transosseous split.',case:'The patient is sedated and cannot be examined. No additional modifier is provided.',n:'NX',m:'–',features:['Transosseous','Spared here','Osseous failure']},
+ b2:{name:'Posterior distraction',level:'T12–L1',cue:'The posterior interspinous interval opens. The interspinous and supraspinous ligaments, flavum and facet capsules separate.',why:'The failure involves posterior soft tissues. A definite disruption is different from uncertainty about their integrity.',case:'An incomplete cord lesion with ongoing cord compression is documented. No modifier is present.',n:'N3',m:'–',plus:true,features:['Intact here','Spared here','Posterior failure']},
+ b3:{name:'Hyperextension',level:'T12–L1',cue:'An anterior gap opens at the disc. The anterior longitudinal ligament separates while the posterior hinge holds.',why:'The anterior tension band fails in extension. This example opens through the disc.',case:'Long-standing ankylosing spondylitis affects management. Neurological examination is normal.',n:'N0',m:'M2',features:['Intact here','Spared here','Anterior failure']},
+ c:{name:'Translation',level:'T12–L1',cue:'The cranial block translates anteriorly relative to L1. The posterior vertebral margins no longer line up.',why:'Gross displacement takes precedence over the associated disruption of both tension bands.',case:'The documented examination shows a complete spinal cord injury. No additional modifier is reported.',n:'N4',m:'–',features:['Step-off','Spared here','Both disrupted']}
+};
+var Morphology={
+  keys:['a0','a1','a2','a3','a4','b1','b2','b3','c'],
+  code:function(id){return id==='pll'?'A4':id.toUpperCase();},
+  neuro:{N0:'Intact examination',N1:'Deficit resolved',N2:'Radicular signs',N3:'Incomplete cord or any cauda equina injury',N4:'Complete cord injury',NX:'Unable to examine'},
+  modifiers:{'–':'No modifier',M1:'Tension band injury uncertain',M2:'Relevant individual condition'}
+};
diff --git a/S1_reduction/src/js/inspect.js b/S1_reduction/src/js/inspect.js
new file mode 100644
index 0000000..5c3a867
--- /dev/null
+++ b/S1_reduction/src/js/inspect.js
@@ -0,0 +1,88 @@
+/* Identify the nearest visible anatomical triangle on demand. No hover loop or
+   extra scene render. The pin is dismissed before the next pose or view change. */
+var Inspect=(function(){
+  "use strict";
+  var $=function(k){return document.getElementById(k);};
+  var start=null,levels=['T11','T12','L1','L2','L3'];
+  function clear(){
+    $('probeInfo').hidden=$('probeDot').hidden=true;
+    $('probeHint').hidden=false;
+  }
+  function pick(x,y){
+    if(document.body.dataset.quiz==='active')return null;
+    var V=VIEW.dbg(),a=APP.state(),r=APP.result(),ray=new THREE.Raycaster(),meshes=[],objects=new Map(),top=V.cam.el>1.41;
+    ray.setFromCamera(new THREE.Vector2(2*x-1,1-2*y),V.camera);
+    function include(o,id){if(o&&o.visible){meshes.push(o);objects.set(o,id);}}
+    V.verts.forEach(function(v,i){if(!top||i===2)include(v.body,i);});
+    if(!top){
+      V.discs.forEach(function(d,i){include(d.m,5+i);});
+      include(V.dura,9);include(V.fibres,10);
+      if(V.impl&&V.impl.g.visible)V.impl.g.traverseVisible(function(m){if(m.isMesh&&m.material!==V.mats.ghostScrew)include(m,11);});
+    }
+    if(V.vbr.visible)V.vbr.traverseVisible(function(m){if(m.isMesh)include(m,12);});
+    if(!top&&V.cage.visible)V.cage.traverseVisible(function(m){if(m.isMesh)include(m,13);});
+    var list=ray.intersectObjects(meshes,false);
+    for(var i=0;i<list.length;i++){
+      var h=list[i],face=h.face,j=objects.get(h.object),mat=h.object.material;
+      if(Array.isArray(mat))mat=mat[face.materialIndex];
+      if(!mat||!mat.visible||mat.opacity<.1)continue;
+      if(mat.clippingPlanes&&mat.clippingPlanes.some(function(p){return p.distanceToPoint(h.point)<-.001;}))continue;
+      if(j===2){
+        if(V.activeCase){
+          if(a.phase===0)return ['L1','Reference vertebra before the injury replay.'];
+          if(face.materialIndex===1)return ['L1 · fracture surface','The cortical interruption continues into the vertebra.'];
+          return ['L1',Cases[a.pattern].cue];
+        }
+        var k=V.ix.frag[face.a];
+        if(k<0)return ['L1 · posterior elements','The pedicles and posterior arch follow the L1 reference frame.'];
+        var t=V.ix.fr[k].type;
+        if(t==="wall"){
+          var text=r.inj.pll?'Attached to the posterior annulus and PLL.':'The fragment has lost its annulus and PLL attachment.';
+          return ['Posterior wall',text+' Model offset '+V.cur.retro.toFixed(1)+' mm.'];
+        }
+        if(t==="central")return ['Central endplate','No direct ligament attachment. In this model, the fragment stays impacted during distraction.'];
+        if(t==="rimPost")return ['Posterior rim','Attached to the annulus. Compare its motion with that of the retropulsed fragment.'];
+        if(t==="rimAnt"||t==="rimLat")return [t==='rimAnt'?'Anterior rim':'Lateral rim','This fragment follows the annulus as disc and vertebral height change.'];
+        if(t==="base")return ['L1 · inferior body','The inferior endplate stays intact in this example.'];
+        return ['L1 · internal fracture surface','The gaps separate displaced cortical fragments.'];
+      }
+      if(j<5)return [levels[j],(j===1||j===3)?'Adjacent vertebra. This level provides one reference endplate for the segmental angle.':'Anatomical reference level outside the instrumented segment.'];
+      if(j<=8)return [levels[j-5]+'–'+levels[j-4]+' disc',V.discs[j-5].split?'This model shows a disruption through the disc.':'The disc surface follows the adjacent endplate rims.'];
+      if(j===9)return ['Dural sac','The deformation is schematic. Neurological status is assessed separately.'];
+      if(j===10){
+        var stats=V.fibres.userData.stats;
+        var id=Object.keys(stats).find(function(name){return h.faceIndex>=stats[name].start&&h.faceIndex<stats[name].end;});
+        if(!id)continue;
+        var names={SSL:'Supraspinous ligament',ISL:'Interspinous ligament',ISLdeep:'Interspinous ligament',LF:'Ligamentum flavum',capsule:'Facet capsule',ALL:'Anterior longitudinal ligament',PLL:'Posterior longitudinal ligament',wallPLL:'Posterior longitudinal ligament',annulus:'Posterior annulus'};
+        return [names[id.replace(/[-0-9]/g,'')]||'Ligament fibres',stats[id].disrupted?'Disrupted in this example.':'Continuous at this location. Waviness is a visual cue for slack.'];
+      }
+      if(j===11)return [a.tech===2?'Pin and clamp assembly':'Posterior fixation',a.tech===2?'The clamp position determines the model pivot.':'The shank is fixed in the bone. The type and locking state of the head determine angular coupling.'];
+      return [j===12?'Vertebral body replacement':'Cage','Schematic anterior support in the reconstruction model.'];
+    }
+    return null;
+  }
+  function display(x,y){
+    var ans=pick(x,y);clear();if(!ans)return;
+    $('probeText').textContent=ans[0];$('probeNote').textContent=ans[1];
+    $('probeInfo').hidden=$('probeDot').hidden=false;$('probeHint').hidden=true;
+    $('probeDot').style.left=(100*x)+'%';$('probeDot').style.top=(100*y)+'%';
+    $('probeInfo').classList.toggle('above',y>.59);
+  }
+  function init(){
+    var c=$('gl');
+    c.addEventListener('pointerdown',function(e){
+      clear();start=e.isPrimary&&e.button===0?[e.clientX,e.clientY]:null;
+    });
+    c.addEventListener('pointermove',function(e){if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>5)start=null;});
+    c.addEventListener('pointercancel',function(){start=null;});
+    c.addEventListener('pointerup',function(e){
+      if(!start||!e.isPrimary||APP.test.running())return;
+      start=null;var r=c.getBoundingClientRect();display((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
+    });
+    c.addEventListener('wheel',clear,{passive:true});
+    document.addEventListener('click',function(e){if(e.target!==c)clear();});
+    window.addEventListener('resize',clear);
+    document.addEventListener('keydown',function(e){if(e.key==='Escape')clear();});
+  }
+  return {init:init,clear:clear,pick:pick};
+})();
diff --git a/S1_reduction/src/js/mech.js b/S1_reduction/src/js/mech.js
index 6e0fe4e..5184320 100644
--- a/S1_reduction/src/js/mech.js
+++ b/S1_reduction/src/js/mech.js
@@ -101,10 +101,16 @@ var MECH = (function () {
   /* index body shape for a given pose */
   function bodyShape(thc, thk, hp, inj) {
     var b1 = inj.w1 * thc, b2 = inj.w2 * thk;
-    var ha = hp - AN.D * (Math.tan(b1) + Math.tan(b2)), s;
-    if (ha > AN.h0) { s = (hp - AN.h0) / (hp - ha); b1 *= s; b2 *= s; ha = AN.h0; }
-    var haMin = 0.2 * AN.h0;
-    if (ha < haMin) { s = (hp - haMin) / (hp - ha); b1 *= s; b2 *= s; ha = haMin; }
+    /* Clamp anterior height in slope space, preserving the tilt difference.
+       Scaling both angles by the quotient of two nearly zero heights used to
+       flip between two distinct solutions at a fully restored, parallel body.
+       The boundary correction follows the original endplate weights. */
+    var t1=Math.tan(b1), t2=Math.tan(b2), free=hp-AN.D*(t1+t2);
+    var ha=clamp(free,.2*AN.h0,AN.h0);
+    if(ha!==free){
+      var excess=(ha-free)/AN.D, w=inj.w1/(inj.w1+inj.w2);
+      b1=Math.atan(t1-w*excess);b2=Math.atan(t2-(1-w)*excess);
+    }
     return { b1: b1, b2: b2, ha: ha };
   }
 
@@ -132,9 +138,39 @@ var MECH = (function () {
     return P;
   }
 
+  /* Circular, constant-curvature centreline, in the model's sagittal plane.
+     An out-of-plane pitch connects the two pedicle seat offsets. For a chord L
+     the included angle is 2 asin(k L/2). No small-angle approximation is used.
+     [Didactic assumption] 108 mm rod and 17 mm tail as in the original model. */
+  var rodLength=108, cantTail=17;
+  function halfArc(k,L){return Math.asin(clamp(.5*k*L,-1,1));}
+  function arcSpan(k,L){return k===0?L:2*halfArc(k,L)/k;}
+  function rodPath(P,k,zC,zK,tau,offset){
+    var cant=tau!=null,span=arcSpan(k,P.Lc),t0=cant?tau:P.chi-halfArc(k,P.Lc),
+        slope=(zK-zC)/span,stretch=Math.hypot(1,slope),total=rodLength/stretch,
+        tail=cant?cantTail/stretch:(total-span)/2,high=span+tail,low=high-total;
+    function at(s){
+      var a=t0+.5*k*s,d=k===0?s:2*Math.sin(.5*k*s)/k;
+      return {x:P.headC.x-d*Math.cos(a)+(offset||0),y:P.headC.y-d*Math.sin(a),z:zC+s*slope,u:1-s/span};
+    }
+    function tangent(s){var a=t0+k*s;return {x:Math.cos(a),y:Math.sin(a),z:-slope};}
+    function near(p){
+      var dx=P.headC.x-p.x+(offset||0),dy=P.headC.y-p.y,
+          e=dx*Math.cos(t0)+dy*Math.sin(t0),n=dy*Math.cos(t0)-dx*Math.sin(t0),
+          s=clamp(k===0?e:Math.atan2(k*e,1-k*n)/k,low,high),q=at(s);
+      return {s:s,d:Math.hypot(q.x-p.x,q.y-p.y)};
+    }
+    /* Include both seats as actual samples. Extra vertices are distributed along the arc. */
+    var pts=[],i;
+    for(i=0;i<6;i++)pts.push(at(lerp(high,span,i/6)));
+    for(i=0;i<34;i++)pts.push(at(span*(1-i/34)));
+    for(i=0;i<=6;i++)pts.push(at(low*i/6));
+    return {pts:pts,at:at,tanAt:cant?tangent:function(u){return tangent(span*(1-u));},nearest:near,
+            length:(high-low)*stretch,span:span,overhangC:-low*stretch,overhangK:tail*stretch};
+  }
   /* rod-to-screw angles (omega) present in a pose, for a rod of curvature k seated in both heads */
   function couplingAt(q, k, cfg) {
-    var P = pose(q, cfg), phi = k * P.Lc;
+    var P = pose(q, cfg), phi = 2*halfArc(k,P.Lc);
     return { c: wrap(P.sigC - (P.chi - phi / 2)), k: wrap(P.sigK - (P.chi + phi / 2)) };
   }
 
@@ -142,10 +178,12 @@ var MECH = (function () {
      rod-to-screw angle. cpl.c / cpl.k = prescribed angle (rad) or null for a free (unlocked polyaxial) head. */
   function solve(q0, cpl, k, cfg) {
     var q = { thc: q0.thc, thk: q0.thk, hp: q0.hp, eC: q0.eC || 0, eK: q0.eK || 0 }, i, P, phi, r;
-    for (i = 0; i < 80; i++) {
-      P = pose(q, cfg); phi = k * P.Lc;
-      if (cpl.c != null) { r = wrap(P.sigC - (P.chi - phi / 2 + cpl.c)); q.thc = clamp(q.thc - 0.7 * r, -40 * DEG, 45 * DEG); }
-      if (cpl.k != null) { r = wrap(P.sigK - (P.chi + phi / 2 + cpl.k)); q.thk = clamp(q.thk + 0.7 * r, -40 * DEG, 45 * DEG); }
+    for (i = 0; i < 120; i++) {
+      var error=0; /* [Didactic assumption] numerical tolerance 1e-12 rad, at most 120 iterations */
+      P = pose(q, cfg); phi = 2*halfArc(k,P.Lc);
+      if (cpl.c != null) { r = wrap(P.sigC - (P.chi - phi / 2 + cpl.c)); error=Math.abs(r); q.thc = clamp(q.thc - 0.7 * r, -40 * DEG, 45 * DEG); }
+      if (cpl.k != null) { r = wrap(P.sigK - (P.chi + phi / 2 + cpl.k)); error=Math.max(error,Math.abs(r)); q.thk = clamp(q.thk + 0.7 * r, -40 * DEG, 45 * DEG); }
+      if(error<1e-12)break;
     }
     return q;
   }
@@ -154,7 +192,7 @@ var MECH = (function () {
   function dorsalOffset(P, k, pt) {
     var c = P.chord, L = P.Lc, t = { x: c.x / L, y: c.y / L }, nR = { x: t.y, y: -t.x };
     var v = sub(pt, P.headK), u = clamp((v.x * t.x + v.y * t.y) / L, 0, 1);
-    var bow = 0.5 * k * u * (1 - u) * L * L;                 // lordotic rod bows ventrally between the heads
+    var bow = k===0?0:k*u*(1-u)*L*L/(Math.sqrt(1-Math.pow(k*L*.5,2))+Math.sqrt(1-Math.pow(k*L*(u-.5),2)));                 // lordotic rod bows ventrally between the heads
     return (v.x * nR.x + v.y * nR.y) + bow;
   }
 
@@ -162,8 +200,13 @@ var MECH = (function () {
      Manoeuvre inputs are FORCES (0..1): S.seat, S.cseat (persuading / pushing the rod), S.FJ (levering the
      Schanz pins), S.FD (distraction). The tissues answer with the stiffening curve sat(): a lot of travel at
      first, less and less later. Hard stops: ALL / facets (extension) and annulus + PLL (length). */
-  function evaluate(S) {
+  function evaluate(S, attachment) {
     var inj = INJ[S.injury], h0 = AN.h0, kn = kindsOf(S.traj), cfg = { inj: inj, kc: kn.c, kk: kn.k };
+    /* The matched comparison changes only the attachment branch. Even the A4
+       baseline angles, comminution and initial wall offset remain identical. */
+    if(typeof attachment==="boolean"&&S.injury!=="a3"){
+      inj=Object.assign({},inj,{pll:attachment});cfg.inj=inj;
+    }
     var pf = S.postural ? 0.72 : 1;
     var thc0 = inj.thc0 * DEG * pf, thk0 = inj.thk0 * DEG * pf, hp0 = inj.post * h0, need = h0 - hp0;
     var kappaInj = inj.thc0 + inj.thk0;                       // deformity before any reduction (deg)
@@ -207,7 +250,7 @@ var MECH = (function () {
       sol = solve(q0, cplSeat, k, cfg); tmax = tissueStop(sol);
       e = clamp(S.seat, 0, 1); t = Math.min(sat(e), tmax);
       q.thc = lerp(thc0, sol.thc, t); q.thk = lerp(thk0, sol.thk, t);
-      o.seat = t; o.rodOut = 1 - t; o.seated = t >= 0.999; o.blocked = tmax < 0.999 && sat(e) > tmax; o.standOff = (1 - t) * 50;
+      o.seat = t; o.rodOut = 1 - t; o.seated = t >= 1; o.blocked = tmax < 1 && sat(e) > tmax; o.standOff = (1 - t) * 50;
       o.force = e; o.resist = o.seated ? 0 : resistance(e);
       if (o.seated) {
         o.locks = { c: 1, i: 1, k: 1 };
@@ -220,14 +263,14 @@ var MECH = (function () {
       /* ---- cantilever / push in apex ---- */
       var omC = null, poly = S.types.cran === "poly";
       if (!poly) omC = PI / 2;
-      else if (S.lockC) { P = pose(q0, cfg); omC = wrap(P.sigC - (P.chi - k * P.Lc / 2 + S.A * DEG)); }
+      else if (S.lockC) { P = pose(q0, cfg); omC = wrap(P.sigC - (P.chi - halfArc(k,P.Lc) + S.A * DEG)); }
       o.omegaC = omC; o.free = omC == null; o.A = poly && !S.lockC ? S.A : 0; o.rodOut = 0; o.locks.c = omC != null ? 1 : 0;
       if (omC != null) {
         var cplC = { c: omC, k: S.types.caud === "mono" ? PI / 2 : null };
         sol = solve(q0, cplC, k, cfg); tmax = tissueStop(sol);
         e = clamp(S.cseat, 0, 1); t = Math.min(sat(e), tmax);
         q.thc = lerp(thc0, sol.thc, t); q.thk = lerp(thk0, sol.thk, t);
-        o.seat = t; o.seated = t >= 0.999; o.blocked = tmax < 0.999 && sat(e) > tmax;
+        o.seat = t; o.seated = t >= 1; o.blocked = tmax < 1 && sat(e) > tmax;
         o.force = e; o.resist = o.seated ? 0 : resistance(e);
         if (o.seated) {
           o.locks.i = 1; o.locks.k = 1;
@@ -282,7 +325,7 @@ var MECH = (function () {
     var fragEff = LIG.max * taxis * (inj.pll ? 1 : LIG.torn), indirect = fragEff;
     var push = o.pushRisk * 0.22 * (1 - pwFrac);                // levering over a fractured posterior wall
     var lam = !!S.lam, imp = lam ? clamp(S.V, 0, 1) : 0;
-    if (lam) { fragEff = Math.max(fragEff, 0.04 + 0.92 * imp); push = push * (1 - imp); }
+    if (lam) { fragEff = Math.max(fragEff, 0.96 * imp /* [Didactic assumption] preserve full travel, zero motion at zero impaction */); push = push * (1 - imp); }
     var retro = inj.r0 * (1 - fragEff) + inj.r0 * push;
     var corpectomy = !!S.ventral && S.injury !== "a3";
     if (corpectomy) retro = 0;
@@ -310,7 +353,7 @@ var MECH = (function () {
       taxis: taxis, indirect: indirect, pllActs: inj.pll && retro / AN.canal > LIG.pllMinOcc, occ: retro / AN.canal,
       lsc: lsc, lscParts: [inj.lsc[0], inj.lsc[1], lscCorr], voidFrac: voidFrac,
       supportNeeded: supportNeeded, supported: supported, corpectomy: corpectomy,
-      rodBend: k * P.Lc / DEG, span: P.Lc, frag: F
+      rodBend: 2*halfArc(k,P.Lc) / DEG, span: P.Lc, frag: F
     };
     if (o.omegaC != null) M.rodScrewDeg = Math.abs(o.omegaC) / DEG;
 
@@ -321,7 +364,7 @@ var MECH = (function () {
       say("info", "Choose the fracture, plan the construct, then place the implants to start reducing.");
     } else {
       if (!o.blocked && kappa <= -6.5) say("warn", "<b>Lordotic over-correction</b> (" + Math.round(-kappa) + "°): more lordosis than this junction normally carries. The anterior column is on stretch and the screws are loaded in pull-out.");
-      if (o.blocked && S.tech !== 2) say("bad", "<b>Tissue limit reached.</b> The anterior longitudinal ligament and the facets stop the extension at about " + TISS.lord + "° of lordosis — the rod cannot be " + (S.tech === 0 ? "seated" : "brought into the caudal head") + ". Forcing it would pull the screws out. Use less rod contour or a less convergent trajectory.");
+      if (o.blocked && S.tech !== 2) say("bad", "<b>Tissue limit reached.</b> The anterior longitudinal ligament and the facets stop the extension at about " + TISS.lord + "° of lordosis — the rod cannot be " + (S.tech === 0 ? "seated" : "brought into the caudal head") + ". The model does not simulate pull-out. Compare a flatter rod or a less convergent trajectory.");
       if (o.blocked && S.tech === 2) say("warn", "<b>Posterior column out to length.</b> With the clamps on the C-washers every further degree of lordosis lengthens the spine; the annulus and PLL stop it at " + Math.round(o.J) + "°. The remaining kyphosis needs anterior support, not more force.");
       if (o.distStop) say("warn", "<b>Tissue limit during distraction.</b> On a lordotic rod the sliding heads add lordosis; ALL and facets stop the travel at " + o.distr.toFixed(1) + " mm.");
       if (o.overDistr > 1.2) say(o.overDistr > 1.8 ? "bad" : "warn", "<b>Over-distraction</b>: " + o.overDistr.toFixed(1) + " mm beyond what the fractured body can take up now opens the discs and puts the cord on stretch. Distract only to restore length.");
@@ -336,13 +379,13 @@ var MECH = (function () {
       if (S.tech === 2 && !S.cwash && o.J > 3) say("warn", "Levering the pins with free clamps hinges on the <b>fractured posterior wall</b> and drives the fragment back into the canal. Add <b>C-washers</b> to move the centre of rotation to the rod.");
       if (S.tech === 2 && S.cwash && o.cor === "rod" && !o.blocked) say("good", "Clamps rest on the C-washers: rotation now runs about the <b>rod</b>, the posterior wall opens instead of being compressed.");
       if (S.tech === 2 && o.J > 3 && !S.nuts) say("info", "Tighten the <b>nuts</b> to fix the pin angle before you distract.");
-      if (!inj.pll && retro > 3.2 && !lam && !corpectomy) say("warn", "Posterior annulus and PLL disrupted: the fragment does not follow distraction. Ligamentotaxis fails here; decompress directly (<b>laminectomy + ventral impaction</b>) or from anterior.");
+      if (!inj.pll && retro > 3.2 && !lam && !corpectomy) say("warn", "Disruption of the posterior annulus and PLL greatly limits indirect correction. Compare the effects of impaction and reconstruction in the model.");
       if (inj.pll && !lam && !corpectomy && lordFrac > 0.6 && pwFrac < 0.3) say("info", "Alignment is back, but the posterior wall is still short: the posterior annulus and the PLL are slack and the fragment stays where it is. <b>Length</b> is what tensions them (Harrington 1993).");
-      if (inj.pll && !lam && !corpectomy && pwFrac > 0.6 && indirect > 0.55) say("good", "Ligamentotaxis: the tensioned posterior annulus and PLL have drawn the posterior-wall fragment forward, about " + Math.round(100 * indirect) + "% of the encroachment is cleared. A remainder is typical of indirect reduction (Zou 1993)" + (M.canal >= 85 ? "." : "; if it matters, clear it directly."));
+      if (inj.pll && !lam && !corpectomy && pwFrac > 0.6 && indirect > 0.55) say("good", "Ligamentotaxis: the tensioned posterior annulus and PLL have drawn the posterior-wall fragment forward, about " + Math.round(100 * indirect) + "% of the encroachment is cleared. A remainder is typical of indirect reduction (Zou 1993)" + (M.canal >= 85 ? "." : ". Compare the model value after direct impaction."));
       if (haFrac > 0.55 && !corpectomy && !supported) say("info", "Rim fragments have followed the annulus and ALL. The <b>central endplate fragments</b> have no soft-tissue attachment — they stay impacted and leave a void under the restored endplate.");
-      if (lam && imp > 0.2) say("good", "Fragment impacted ventrally through the laminectomy — canal cleared directly.");
+      if (lam && imp > 0 && !corpectomy) say(imp*.96>indirect?"good":"info", imp*.96>indirect?"Direct impaction exceeds the indirect correction.":"Direct impaction has not yet exceeded the indirect correction.");
       if (corpectomy) say("good", "Corpectomy removes the retropulsed fragment — anterior decompression.");
-      if (supportNeeded && !supported && lordFrac > 0.5) say("warn", "Load-sharing score <b>" + lsc + "/9</b>: the restored body is a hollow shell. Without <b>anterior column support</b> expect loss of correction or implant failure.");
+      if (supportNeeded && !supported && lordFrac > 0.5) say("warn", "Load-sharing score <b>" + lsc + "/9</b>: the model flags incomplete bony support. Compare the anterior support option. The score alone does not predict failure.");
       if (supported) say("good", "Anterior column reconstructed — the posterior construct now shares load instead of carrying it alone.");
       if (kappa > 12 && o.seated) say("warn", "Residual segmental kyphosis " + Math.round(kappa) + "° — the anterior column stays unloaded and short.");
       if (!W.length) say(Math.abs(kappa) <= 5 && M.hp > 95 ? "good" : "info", Math.abs(kappa) <= 5 && M.hp > 95 ? "Balanced reduction: alignment, height and canal are within their target corridors." : "Work through the manoeuvre steps to reduce the fracture.");
@@ -351,7 +394,7 @@ var MECH = (function () {
     return { q: q, q0: q0, cfg: cfg, k: k, o: o, retro: retro, imp: imp, M: M, W: W, inj: inj };
   }
 
-  return { AN: AN, INJ: INJ, DEG: DEG, pose: pose, solve: solve, evaluate: evaluate, bodyShape: bodyShape, screwLocal: screwLocal,
+  return { halfArc:halfArc, rodLength:rodLength, rodPath:rodPath, AN: AN, INJ: INJ, DEG: DEG, pose: pose, solve: solve, evaluate: evaluate, bodyShape: bodyShape, screwLocal: screwLocal,
     kindsOf: kindsOf, couplingAt: couplingAt, dorsalOffset: dorsalOffset, clamp: clamp, lerp: lerp, wrap: wrap, rot: rot,
     TISS: TISS, LIG: LIG, sat: sat, resistance: resistance, archDy: archDy };
 })();
diff --git a/S1_reduction/src/js/sections.js b/S1_reduction/src/js/sections.js
new file mode 100644
index 0000000..ea4f96e
--- /dev/null
+++ b/S1_reduction/src/js/sections.js
@@ -0,0 +1,109 @@
+/* Mesh sections in L1 coordinates. No CT or voxel data implied.
+   [Didactic assumption] Slice start, tissue colours and visible cross-section range. */
+var Sections=(function(){
+  "use strict";
+  var mode='axial',levels={axial:68,sagittal:50},dirty=true,cache=null;
+  var trace=null;
+  function vary(dir,n){mode=dir;if(n!=null)levels[mode]=+n;dirty=true;VIEW.redraw();}
+  function intersect(vertices,indices,axis,at,accept,project){
+    var lines=[],k,i,j,a,b,p,q,r,h,l,one,two,low,high,t;
+    for(k=0;k<indices.length;k+=3){
+      var ia=3*indices[k],ib=3*indices[k+1],ic=3*indices[k+2];
+      a=vertices[ia+axis]; b=vertices[ib+axis]; h=vertices[ic+axis];
+      if((a<at&&b<at&&h<at)||(a>=at&&b>=at&&h>=at))continue;
+      var group=accept(k,indices[k],indices[k+1],indices[k+2]);
+      if(group<0)continue;
+      one=null;two=null;
+      for(j=0;j<3;j++){
+        p=3*indices[k+j];q=3*indices[k+(j+1)%3];low=vertices[p+axis];high=vertices[q+axis];
+        if((low<at)===(high<at))continue;
+        t=(at-low)/(high-low);
+        r=project(vertices[p]+t*(vertices[q]-vertices[p]),vertices[p+1]+t*(vertices[q+1]-vertices[p+1]),vertices[p+2]+t*(vertices[q+2]-vertices[p+2]));
+        if(one==null)one=r;else two=r;
+      }
+      if(one&&two)lines.push([one,two,group]);
+    }
+    return lines;
+  }
+  /* Reconnect directed segments by vertex position. Keep the canal as a hole. */
+  function connect(lines){
+    var paths=[],map=new Map(),used=new Set();
+    function key(p){return Math.round(p[0]*5000)+'/'+Math.round(p[1]*5000);}
+    lines.forEach(function(line,i){for(var j=0;j<2;j++){var k=key(line[j]);if(!map.has(k))map.set(k,[]);map.get(k).push(i);}});
+    for(var i=0;i<lines.length;i++){
+      if(used.has(i))continue;
+      used.add(i);var v=[lines[i][0],lines[i][1]];
+      for(var end=0;end<2;end++){
+        while(true){
+          var q=key(v[v.length-1]),next=map.get(q).find(function(j){return !used.has(j);});
+          if(next==null)break;
+          used.add(next);v.push(lines[next][key(lines[next][0])===q?1:0]);
+        }
+        v.reverse();
+      }
+      paths.push(v);
+    }
+    return paths;
+  }
+  function draw(view,s,r,force){
+    var c=document.getElementById('scan'); if(!c||!c.offsetWidth)return;
+    var D=view.ix,cut=view.activeCase;
+    if(!D||!D.fr)return;
+    var sig=[mode,levels[mode],c.clientWidth,c.clientHeight,s.injury,s.pattern,s.phase,view.cur.lam,view.cur.vent,view.cur.hp,view.cur.retro,D.key,s.step,VIEW.opt.frags].join('/');
+    if(!force&&!dirty&&sig===cache)return;
+    cache=sig;dirty=false;
+    var ctx=c.getContext('2d'),d=Math.min(2,window.devicePixelRatio||1.5),w=c.clientWidth,h=c.clientHeight;
+    if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d);}
+    var axial=mode==='axial', index=axial?1:2, at=axial?Math.max(1,view.cur.hp*levels.axial/100):(levels.sagittal-50)*.5;
+    var scale=axial?Math.min((w-31)/91,(h-12)/83):Math.min((w-27)/92,(h-18)/55);
+    ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
+    ctx.save();ctx.translate(w/2,h/2);ctx.scale(scale,scale);
+    function project(x,y,z){return axial?[z,x-4]:[x-5,-y+view.cur.hp*.5];}
+    var g=cut?cut.geo:D.geom,v=g.attributes.position.array,F=cut?g.index.array:D.base.F;
+    var wall=[],inj=[],lam=view.cur.lam>.5,corp=r.M.corpectomy&&s.step>0;
+    var all=intersect(v,F,index,at,function(k,a,b,c){
+      if(cut)return k>=g.groups[0].count?2:0;
+      var group=D.base.G[k/3];
+      if((group===0&&corp)||(group===2&&lam)||(group>2&&!lam))return -1;
+      if(group!==0)return 0;
+      if(D.frag[a]!==D.frag[b]||D.frag[b]!==D.frag[c])return D.beta[a]>.3&&D.beta[b]>.3&&D.beta[c]>.3?2:0;
+      return D.frag[a]!==-1&&D.fr[D.frag[a]].type==='wall'?1:0;
+    },project);
+    var paths=connect(all);
+    function fillPaths(list,fill,edge,width){
+      ctx.beginPath();
+      list.forEach(function(path){
+        if(!path.length)return;
+        ctx.moveTo(path[0][0],path[0][1]);
+        for(var i=1;i<path.length;i++)ctx.lineTo(path[i][0],path[i][1]);
+        if(Math.hypot(path[0][0]-path[path.length-1][0],path[0][1]-path[path.length-1][1])<1.6)ctx.closePath();
+      });
+      ctx.fillStyle=fill;ctx.fill('evenodd');ctx.lineWidth=width;ctx.strokeStyle=edge;ctx.lineJoin='round';ctx.stroke();
+    }
+    function inkGroup(lines,colour,width,group){
+      ctx.beginPath();lines.forEach(function(l){if(group==null||l[2]===group){ctx.moveTo(l[0][0],l[0][1]);ctx.lineTo(l[1][0],l[1][1]);}});ctx.lineWidth=width;ctx.strokeStyle=colour;ctx.lineCap='round';ctx.stroke();
+    }
+    var dur=view.dura.geometry;
+    var sac=intersect(dur.attributes.position.array,dur.index.array,index,at+(axial?0:1e-5),function(){return 0;},function(x,y,z){return project(x+view.cur.glide,y,z);});
+    if(axial)fillPaths(connect(sac),'#924f56','#ffb8a5',.7);
+    else{
+      ctx.save();ctx.beginPath();ctx.rect(-55,-23,110,46);ctx.clip();
+      inkGroup(sac,'#ffb8a5',.85);ctx.restore();
+    }
+    var grad=ctx.createLinearGradient(-33,-36,25,30);grad.addColorStop(0,'#c7c3b4');grad.addColorStop(.52,'#9b9f9e');grad.addColorStop(1,'#737e82');
+    fillPaths(paths,grad,'#f8f2da',.85);
+    if(!cut&&!corp){
+      var ci=g.groups[1],j=intersect(g.attributes.position.array,g.index.array.subarray(ci.start,ci.start+ci.count),index,at,function(){return 0;},project);
+      inkGroup(j,'#653c3c',1);inkGroup(j,'#f29a82',.44);inj=j;
+    }
+    inkGroup(all,'#ff9576',1.45,2);
+    if(VIEW.opt.frags)inkGroup(all,'#70ddff',2,1);
+    ctx.restore();
+    document.getElementById('planeReadout').textContent=axial?Math.round(levels.axial)+'% height':(Math.abs(at)<.1?'Midline':Math.abs(at).toFixed(1)+' mm '+(at>0?'left':'right'));
+    ctx.fillStyle='#a1bed3';ctx.font='500 10px "IBM Plex Mono",monospace';ctx.textAlign='center';ctx.textBaseline='middle';
+    ctx.fillText(axial?'R':'A',12,h/2);ctx.fillText(axial?'L':'P',w-12,h/2);
+    ctx.fillText(axial?'A':'S',w/2,9);ctx.fillText(axial?'P':'I',w/2,h-9);
+    trace={plane:mode,offset:at,edges:all.length,cleft:inj.length,contours:paths.length};
+  }
+  return {draw:draw,vary:vary,trace:function(){return trace;},mode:function(){return mode;},level:function(){return levels[mode];}};
+})();
diff --git a/S1_reduction/src/js/training.js b/S1_reduction/src/js/training.js
new file mode 100644
index 0000000..1736921
--- /dev/null
+++ b/S1_reduction/src/js/training.js
@@ -0,0 +1,208 @@
+/* One case state, one 3D viewport. The quiz records exact case codes. Its percentage
+   is the fraction of cases identified on first submission. It does not award
+   partial clinical points or reweight the original load-sharing classification. */
+var Training=(function(){
+  "use strict";
+  var $=function(id){return document.getElementById(id);};
+  var round=null,saved=null,session=null,active=false,timer=0,previous=-1,lastCode='',hook,wasOn='lateral';
+  var bodies=Morphology.keys;
+  function glyph(n){
+    return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(n==='pause'?'<path d="M8 5v14m8-14v14" stroke-width="3"/>':'<path d="M8 5l11 7-11 7Z" fill="currentColor"/>')+'</svg>';
+  }
+  function choose(id){
+    if(!Cases[id])return;
+    if(active)stop();
+    hook.stop();hook.pattern(id);
+    if($('panel'))$('panel').scrollTop=0;
+    if($('sidewrap'))$('sidewrap').scrollTop=0;
+  }
+  function classPicker(sel,correct){
+    function b(id){return '<button type="button" class="'+(id===sel?'on ':'')+(correct===id?'correct':correct&&id===sel?'wrong':'')+'" data-id="'+id+'" aria-pressed="'+(id===sel)+'" '+(correct?'disabled':'')+'>'+Morphology.code(id)+'</button>';}
+    return '<div class="pickgrid"><span class="group">A &nbsp; Compression &amp; minor injury</span>'+bodies.slice(0,5).map(b).join('')+'<span class="group">B &nbsp; Tension band</span><span class="group">Translation</span>'+bodies.slice(5).map(b).join('')+'</div>';
+  }
+  function tabs(){
+    return '<div class="mode"><button class="'+(!round?'on':'')+'" data-training="explore">Explore</button><button class="'+(round?'on':'')+'" data-training="challenge">Test yourself</button></div>';
+  }
+  function head(id){
+    return '<div class="caseheading"><b>'+Morphology.code(id)+'</b><h2>'+Cases[id].name+'</h2></div>';
+  }
+  function features(id){
+    var a=Cases[id].features;
+    return '<div class="card"><h3>Defining features</h3><dl class="features">'+['Posterior wall','Endplates','Tension band'].map(function(t,i){return '<dt>'+t+'</dt><dd>'+a[i]+'</dd>';}).join('')+'</dl></div>';
+  }
+  function panel(S,R,row,seg,nav){
+    var id=S.pattern,t=Cases[id],burst=TLModel.burst(id);
+    if(round)return quizPanel();
+    var h='<div class="card picker">'+tabs()+'<div class="eyebrow">AO Spine morphology<button data-training="guide">Guide</button></div>'+classPicker(id==='pll'?'a4':id)+'</div>';
+    h+='<div class="card caseinfo">'+head(id)+'<p class="casebody">'+t.cue+'</p>';
+    if(!burst||id==='pll')h+='<div class="keypoint">'+t.why+'</div>';
+    if(id==='a4'||id==='pll')h+=row('Annulus / PLL',seg('injury',id,[['a4','Attached'],['pll','Disrupted']]));
+    if(burst)h+=row('Positioning',seg('postural',S.postural?'1':'0',[['0','As injured'],['1','On frame']]));
+    if(burst&&id!=='pll')h+='<p class="keypoint">'+t.why+'</p>';
+    h+='</div>';
+    if(burst)h+=nav(null,1,'Plan the construct');
+    else h+='<div class="card"><h3>Classification case</h3><p class="casebody">Practise reduction on an L1 burst fracture. The current pattern stays in the morphology atlas.</p><div class="nextCases"><button data-id="a3">Open A3</button><button data-id="a4">Open A4</button></div></div>';
+    return h;
+  }
+  function createRound(){
+    var deck=bodies.slice();
+    for(var i=deck.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),v=deck[i];deck[i]=deck[j];deck[j]=v;}
+    round={deck:deck,answers:[],i:0,done:false,pick:'',n:'',m:'',plus:false,review:false};
+    saved=null;session=null;choose(deck[0]);
+  }
+  function expected(id){var v=Cases[id];return {id:id,n:v.n,m:v.m,plus:!!v.plus};}
+  function code(c){return Morphology.code(c.id)+' · '+c.n+(c.plus?'+':'')+(c.m==='–'?'':' · '+c.m);}
+  function score(){var a=round?round.answers:session?session.answers:[];
+    var right=a.filter(function(r){return r.correct;}).length;
+    return {correct:right,answered:a.length,total:bodies.length,percent:a.length?Math.round(right*100/a.length):0};
+  }
+  function submit(){
+    var r=round;if(!r||r.done||!r.pick||!r.n||!r.m||r.review)return;
+    var id=r.deck[r.i],truth=expected(id),selected={id:r.pick,n:r.n,m:r.m,plus:r.plus};
+    r.answers.push({id:id,expected:truth,choice:selected,correct:code(selected)===code(truth)});
+    r.done=true;session={answers:r.answers.slice()};hook.repaint();
+  }
+  function progress(){
+    var sc=score();
+    return '<div class="qaTitle"><span>Case '+(round.i+1)+' / '+bodies.length+' · '+sc.correct+' correct</span><button data-training="guide">Guide</button></div><div class="progressTrack">'+round.deck.map(function(v,i){return '<i class="'+(round.answers[i]?(round.answers[i].correct?'right':'miss'):i===round.i?'now':'')+'"></i>';}).join('')+'</div>';
+  }
+  function quizPanel(){
+    var r=round,id=r.deck[r.i],t=Cases[id],h='<div class="card challenge">'+tabs();
+    if(r.review){
+      var val=score();
+      h+='<div class="eyebrow">Classification debrief</div><div class="summary">'+val.correct+' / '+val.total+' · '+val.percent+'%</div><p class="casebody">Each case requires the full code. Select a row to revisit its anatomy.</p><div class="reviewList">';
+      r.answers.forEach(function(a){h+='<button data-review="'+a.id+'"><b class="'+(a.correct?'ok':'no')+'">'+(a.correct?'✓':'×')+'</b><span>'+code(a.expected)+'</span><small>'+(a.correct?'Correct':'You chose '+code(a.choice))+'</small></button>';});
+      return h+'</div><button class="btn pri wide" data-training="restart">New round</button></div>';
+    }
+    h+=progress();
+    if(!r.done){
+      h+='<h2>Classify this injury</h2><p class="casebody">'+t.case+'</p>'+classPicker(r.pick);
+      function select(k,title,opts){
+        return '<label for="q'+k+'">'+title+'</label><select data-answer="'+k+'" id="q'+k+'"><option value="">Select…</option>'+Object.keys(opts).map(function(v){return '<option value="'+v+'" '+(r[k]===v?'selected':'')+'>'+v+' · '+opts[v]+'</option>';}).join('')+'</select>';
+      }
+      h+=select('n','Neurological status',Morphology.neuro)+'<label class="plus"><input id="qPlus" type="checkbox" '+(r.plus?'checked':'')+'> Ongoing cord compression (+)</label>'+select('m','Modifier',Morphology.modifiers);
+      return h+'</div><div class="navrow"><button id="submitCode" class="btn pri" data-training="check" '+(!r.pick||!r.n||!r.m?'disabled':'')+'>Check classification</button></div>';
+    }
+    var a=r.answers[r.i];
+    h+='<div class="verdict '+(!a.correct?'missed':'')+'" role="status">'+(a.correct?'<b>Correct</b>':'Your answer &nbsp; '+code(a.choice))+'<br>Case code &nbsp; <b>'+code(a.expected)+'</b></div><div style="height:14px"></div>'+head(id)+'<p class="casebody">'+t.cue+'</p><p class="keypoint">'+t.why+'</p><p class="feedback"><b>'+t.n+(t.plus?'+':'')+'</b> · '+Morphology.neuro[t.n]+(t.plus?' with persistent cord compression':'')+'<br><b>'+t.m+'</b> · '+Morphology.modifiers[t.m]+'</p></div>';
+    return h+'<div class="navrow">'+(TLModel.burst(id)?'<button class="btn" data-training="transfer">Reduce '+Morphology.code(id)+'</button>':'')+'<button class="btn pri" data-training="next">'+(r.i===bodies.length-1?'View results':'Next case')+'</button></div>';
+  }
+  function ready(){var b=$('submitCode');if(b&&round)b.disabled=!round.pick||!round.n||!round.m;}
+  function debrief(s){
+    var a=session&&session.answers.find(function(v){return v.id===s.pattern;});
+    return a?'<div class="card"><h3>Classification</h3><b>'+code(a.expected)+'</b> · '+(a.correct?'Correct on first submission.':'You chose '+code(a.choice)+'.')+'</div>':'';
+  }
+  function side(s){
+    if(round&&!round.done&&!round.review)return '<div class="card"><h3>Read the model</h3><p class="casebody">Check for translation and tension band failure. Then inspect the posterior wall and both endplates. Use the clinical history for neurology and modifiers.</p></div>';
+    return features(s.pattern)+'<div class="card"><h3>Study views</h3><p class="casebody">Rotate through the facets, inspect the midsagittal section and replay the injury. The inset samples the L1 surface only.</p></div>';
+  }
+  function stop(){
+    active=false;cancelAnimationFrame(timer);var b=$('replay');if(b)b.innerHTML=glyph('play');
+  }
+  function frame(f){
+    hook.phase(f);
+    if($('phase')){$('phase').value=Math.round(f*100);$('phase').style.setProperty('--p',f*100+'%');$('amount').textContent=Math.round(f*100)+'%';}
+  }
+  /* [Didactic assumption] 2.1 s visual replay, dimensionless phase. */
+  function play(){
+    if(active){stop();return;}
+    active=true;$('replay').innerHTML=glyph('pause');
+    var start=performance.now(),from=APP.state().phase;
+    if(from>=.999)from=0;
+    function tick(t){
+      if(!active)return;
+      var v=Math.min(1,Math.max(0,(t-start)/2100)),f=from+(1-from)*v*v*(3-2*v);
+      frame(f);if(v===1)stop();else timer=requestAnimationFrame(tick);
+    }
+    timer=requestAnimationFrame(tick);
+  }
+  function stage(S,R){
+    var test=round&&!round.done,other=!!round||!TLModel.burst(S.pattern);
+    document.body.dataset.step=S.step;document.body.dataset.quiz=test?"active":"off";
+    if(S.step!==0&&active)stop();
+    $('btnDemo').disabled=other;
+    $('btnDemo').title=other?'Available in Explore for A3 and A4 cases':'Demonstrate the selected construct';
+    var time=$('timebar');
+    if(S.step===0){
+      if(!$('phase')){
+        time.innerHTML='<div class="timeline"><button id="replay" data-training="play" aria-label="Play or pause injury replay">'+glyph('play')+'</button><span>Intact</span><input id="phase" type="range" min="0" max="100" aria-label="Injury replay position"><span>Injured</span><output id="amount"></output></div>';
+      }
+      $('phase').value=S.phase*100;$('phase').style.setProperty('--p',S.phase*100+'%');$('amount').textContent=Math.round(S.phase*100)+'%';
+      var t=Cases[S.pattern];$('chips').innerHTML='<span class="chip fx">'+(test?'Case '+(round.i+1):t.level+' · '+Morphology.code(S.pattern))+'</span>';
+      $('caption').textContent='';
+    }else if(previous===0||previous===-1)time.innerHTML='';
+    if(other){
+      $('mstrip').innerHTML='';
+      $('scanText').innerHTML='<span>Model section · not CT</span><b>L1</b>';
+    }else $('scanText').innerHTML='<span>Model section · wall offset</span><b>'+(R.M.corpectomy?'Removed':R.retro.toFixed(1)+' mm')+'</b>';
+    if(previous!==S.step){$('panel').scrollTop=0;$('sidewrap').scrollTop=0;pane('case');}
+    previous=S.step;
+    var ghost=document.querySelector('[data-opt=ghost]');ghost.disabled=!S.placed;
+    var frag=document.querySelector('[data-opt=frags]');frag.disabled=!TLModel.burst(S.pattern);
+    var motion=document.querySelector('[data-opt=lig]');motion.title='Ligament and annulus fibres';
+    if($('panel').querySelector('.opt svg'))$('panel').querySelectorAll('.opt svg').forEach(function(v){v.classList.add('fxpic');});
+  }
+  function pane(which){
+    document.body.classList.toggle('dataPane',which==='data');
+    document.querySelectorAll('[data-pane]').forEach(function(b){b.classList.toggle('on',b.dataset.pane===which);});
+    Sections.vary(Sections.mode());VIEW.resize();
+  }
+  function cameraFit(){
+    var c=VIEW.dbg().cam;c.tZoom=1;c.tPanX=0;c.tPanY=0;VIEW.redraw();
+  }
+  function zoom(action){
+    if(action==='full'){
+      document.body.classList.toggle('expanded');VIEW.resize();return;
+    }
+    if(action==='fit'){cameraFit();return;}
+    var c=VIEW.dbg().cam;c.tZoom=MECH.clamp(c.tZoom*(action==='in'?1.26:1/1.26),.6,5);VIEW.redraw();
+  }
+  function init(api){
+    hook=api;
+    document.addEventListener('input',function(e){
+      if(e.target.id==='phase'){stop();frame(Number(e.target.value)/100);}
+      if(e.target.id==='sliceAt'){Sections.vary(Sections.mode(),e.target.value);e.target.style.setProperty('--p',e.target.value+'%');}
+    });
+    document.addEventListener('change',function(e){
+      if(!round||round.done)return;
+      var t=e.target;if(t.dataset.answer)round[t.dataset.answer]=t.value;
+      if(t.id==='qPlus')round.plus=t.checked;
+      ready();
+    });
+    document.addEventListener('click',function(e){
+      var b=e.target.closest('button');if(!b||b.disabled)return;
+      var d=b.dataset;
+      if(d.pane)pane(d.pane);
+      if(d.zoom)zoom(d.zoom);
+      if(d.view)wasOn=d.view;
+      if(d.slice){
+        Sections.vary(d.slice);$('sliceAt').value=Sections.level();$('sliceAt').style.setProperty('--p',Sections.level()+'%');
+        document.querySelectorAll('[data-slice]').forEach(function(x){x.classList.toggle('on',x===b);});
+      }
+      if(d.id){
+        if(!round)choose(d.id);
+        else if(!round.done){round.pick=d.id;document.querySelectorAll('.pickgrid [data-id]').forEach(function(v){v.classList.toggle('on',v===b);v.setAttribute('aria-pressed',String(v===b));});ready();}
+      }
+      if(d.review){round=null;choose(d.review);}
+      var a=d.training;if(!a)return;
+      if(a==='play')play();
+      if(a==='guide')$('guide').hidden=false;
+      if(a==='close')$('guide').hidden=true;
+      if(a==='challenge'&&!round||a==='restart')createRound();
+      if(a==='explore'&&round){round=null;choose(APP.state().pattern);}
+      if(a==='check'){submit();$('panel').scrollTop=0;}
+      if(a==='transfer'){saved=round;round=null;APP.go(1);}
+      if(a==='resume'&&saved){round=saved;saved=null;choose(round.deck[round.i]);}
+      if(a==='next'&&round.done){
+        if(round.i===bodies.length-1){round.review=true;hook.repaint();$('panel').scrollTop=0;}
+        else{round.i++;round.done=false;round.pick=round.n=round.m='';round.plus=false;choose(round.deck[round.i]);}
+      }
+    });
+    $('guide').addEventListener('click',function(e){if(e.target===$('guide'))$('guide').hidden=true;});
+    document.addEventListener('keydown',function(e){if(e.key==='Escape'){$('guide').hidden=true;document.body.classList.remove('expanded');VIEW.resize();}});
+    $('sliceAt').style.setProperty('--p','68%');
+    window.addEventListener('resize',function(){Sections.vary(Sections.mode());});
+  }
+  return {init:init,panel:panel,stage:stage,side:side,choose:choose,stop:stop,score:score,debrief:debrief,phase:frame,
+    paused:function(){return !!saved;},quiz:function(){return round;},challenge:createRound,reset:function(){round=saved=session=null;stop();},submit:submit};
+})();
diff --git a/S1_reduction/src/js/view3d.js b/S1_reduction/src/js/view3d.js
index 527a653..661474a 100644
--- a/S1_reduction/src/js/view3d.js
+++ b/S1_reduction/src/js/view3d.js
@@ -8,7 +8,7 @@ var VIEW = (function () {
   "use strict";
   var T = THREE, AN = MECH.AN, DEG = Math.PI / 180, PI = Math.PI;
   var LV = ANAT.lv, IDX = 2;                                               // T11, T12, L1 (index), L2, L3
-  var ROD_R = 2.9, ROD_LEN = 108, VB = 0.46, WALL_TILT = 0.028;            // WALL_TILT: rad of tilt per mm of retropulsion [didactic assumption]                               // VB: height fraction below which an A3 body is intact
+  var ROD_R = 2.9, ROD_LEN = MECH.rodLength, VB = 0.46, WALL_TILT = 0.028;            // WALL_TILT: rad of tilt per mm of retropulsion [didactic assumption]                               // VB: height fraction below which an A3 body is intact
   var X_TIP = -AN.D * AN.xTipF;
   function zAt(lv, x) { var p = AN.ped[lv]; return p.z + (x - p.x) * Math.tan(p.conv * DEG); }   // screw axis runs through the pedicle, converging towards the midline
   var Z_HEAD = { c: zAt("c", AN.xHead.c), i: zAt("i", AN.xHead.i), k: zAt("k", AN.xHead.k) };
@@ -16,8 +16,8 @@ var VIEW = (function () {
   var renderer, scene, camera, root, canvas, labelsEl, lastTau = null;
   var mats = {}, verts = [], discs = [], lig = {}, dura, impl = null, arrows = [], labels = {}, cobb = {}, ghost, vbr, cage, impactor, voidM, ix = null;
   var cur = null, tgt = null, res = null, S = null, cfgKey = "", dirty = true, lastT = 0;
-  var opt = { xray: false, lig: true, ghost: false, labels: true, frags: true, section: false };
-  var cam = { az: 0, el: 0, zoom: 1, panX: 0, panY: 0, tAz: 0, tEl: 0, tZoom: 1, tPanX: 0, tPanY: 0, tx: 12, needW: 126, needH: 206, inset: 0 };
+  var opt = { studio: true, xray: false, lig: true, ghost: false, labels: true, frags: true, section: false };
+  var cam = { az: 0, el: 0, zoom: 1, panX: 0, panY: 0, tAz: 0, tEl: 0, tZoom: 1, tPanX: 0, tPanY: 0, tx: 12, needW: 126, needH: 178, inset: 0 };
   var lvT = [{}, {}, {}, {}, {}];   // per-level 2D transform {ox, oy, a}
   var COL = {                                                              // palette close to the AO Surgery Reference illustrations
     bone: [0.960, 0.938, 0.826], cart: [0.690, 0.830, 0.880], crack: [0.800, 0.160, 0.120], haze: [0.930, 0.640, 0.560],
@@ -244,7 +244,7 @@ var VIEW = (function () {
     g.setAttribute("position", new T.BufferAttribute(new Float32Array(P), 3)); g.setAttribute("color", new T.BufferAttribute(new Float32Array(nx * 3), 3));
     g.setIndex(new T.BufferAttribute(idx, 1)); g.computeVertexNormals(); g.boundingSphere = new T.Sphere(new T.Vector3(0, 12, 0), 70);
     if (ix.geom) ix.geom.dispose();
-    ix.geom = g; verts[IDX].body.geometry = g; verts[IDX].out.geometry = g;
+    bakeAttributes(g,IDX,P); ix.geom = g; verts[IDX].body.geometry = g; verts[IDX].out.geometry = g;
     ix.n = nx; ix.p0 = P; ix.beta = beta; ix.frag = fg2; ix.FL = FL; ix.role = role; ix.cleftV = cl; ix.near = near; ix.acc = null;
     ix.fr = fr; ix.full = full; ix.bodyF = new Uint32Array(order[0].concat(order[1], order[5]));
     paintIndex();
@@ -264,6 +264,12 @@ var VIEW = (function () {
         if (lamFx) c = lin(COL.crack);
       } else {
         c = opt.frags ? tint[ix.fr[f].type] : bone;
+        if(opt.studio && opt.frags){
+          var type=ix.fr[f].type;
+          if(type==='wall')c=[.095,.44,.74];
+          else if(type==='central')c=[.98,.43,.12];
+          else if(type!=='base' && type!=='core')c=[.30,.64,.50];
+        }
         if (ix.near[i] && !ix.cleftV[i]) c = [c[0] * 0.72 + haze[0] * 0.28, c[1] * 0.72 + haze[1] * 0.28, c[2] * 0.72 + haze[2] * 0.28];
         t = ix.beta[i]; if (t < 1) c = [bone[0] + (c[0] - bone[0]) * t, bone[1] + (c[1] - bone[1]) * t, bone[2] + (c[2] - bone[2]) * t];
       }
@@ -281,22 +287,23 @@ var VIEW = (function () {
   function updateIndex(P) {
     var inj = res.inj, h0 = AN.h0, hp0 = inj.post * h0, sh = shapeOf(P.hp, P.b1, P.b2), s0 = MECH.bodyShape(inj.thc0 * DEG, inj.thk0 * DEG, hp0, inj), shI = shapeOf(hp0, s0.b1, s0.b2);
     var haF = MECH.clamp((P.ha - s0.ha) / Math.max(0.01, h0 - s0.ha), 0, 1), pwF = h0 - hp0 > 0 ? MECH.clamp((P.hp - hp0) / (h0 - hp0), 0, 1) : 1;
-    var sev = ix.full ? 1.3 : 0.78, retro = cur.retro, key = [P.hp, P.b1, P.b2, retro, S.injury].map(function (v) { return typeof v === "number" ? v.toFixed(4) : v; }).join("|");
-    if (key === ix.key) return; ix.key = key;
+    var sev = (ix.full ? 1.3 : 0.78)*phase, retro = cur.retro, key = [P.hp, P.b1, P.b2, retro, S.injury].map(function (v) { return typeof v === "number" ? v.toFixed(4) : v; }).join("|");
+    key+="|"+phase; if (key === ix.key) return; ix.key = key;
     var fr = ix.fr, f, s, un, tau, i, sAnt = 0;
     for (f = 0; f < fr.length; f++) {
       s = fr[f]; s.dx = s.dy = s.dz = s.wx = s.wy = s.wz = 0; s.central = false;
       s.mx = s.cx; s.my = morphY(s.cx, s.cy, sh); s.mz = s.cz;
       if (s.type === "rimAnt" || s.type === "rimLat" || s.type === "rimPost") {
         un = 1 - 0.88 * (s.type === "rimAnt" ? haF : s.type === "rimLat" ? (haF + pwF) / 2 : pwF);       // how much of the displacement is left
-        var sp = (s.type === "rimAnt" ? 3.0 : s.type === "rimLat" ? 2.4 : 1.1) * sev * (0.8 + 0.4 * s.r1) * un;
+        /* [Didactic assumption] display offset in mm before severity and restoration factors. */
+        var sp = (s.type === "rimAnt" ? 1.95 : s.type === "rimLat" ? 2.05 : 1.1) * sev * (0.8 + 0.4 * s.r1) * un;
         tau = (s.type === "rimAnt" ? 6.5 : s.type === "rimLat" ? 5 : 2.5) * DEG * sev * (0.7 + 0.6 * s.r2) * un * (s.up ? 1 : -0.45);
-        s.dx = s.rx * sp; s.dz = s.rz * sp; s.wx = s.rz * tau; s.wz = -s.rx * tau; s.wy = (s.r3 - 0.5) * 5 * DEG * un;
+        s.dx = s.rx * sp; s.dz = s.rz * sp; s.wx = s.rz * tau; s.wz = -s.rx * tau; s.wy = phase * (s.r3 - 0.5) * 5 * DEG * un;
         s.dy = (s.r2 - 0.5) * 1.5 * sev * un;                                // step-off at the fracture lines
         if (s.type === "rimAnt") sAnt = Math.max(sAnt, sp);
       } else if (s.type === "wall") {
         s.dx = retro * (s.up ? 1 : 0.62); s.wz = (s.up ? -1 : 1) * retro * WALL_TILT; s.dy = (s.up ? -1 : 1) * retro * 0.07;   // retropulsed and tilted (Guerra 1984); the lower fragment of a complete burst less so
-      } else if (s.type === "central") { s.central = true; s.dep = (ix.full ? 3.0 : 2.4) * (0.85 + 0.3 * s.r1); s.wx = (s.r2 - 0.5) * 7 * DEG; s.wz = (s.r3 - 0.5) * 7 * DEG; s.my = morphY(s.cx, s.cy, shI); }
+      } else if (s.type === "central") { s.central = true; s.dep = phase*(ix.full ? 3.0 : 2.4) * (0.85 + 0.3 * s.r1); s.wx = phase*(s.r2 - 0.5) * 7 * DEG; s.wz = phase*(s.r3 - 0.5) * 7 * DEG; s.my = morphY(s.cx, s.cy, shI); }
     }
     ix.sAnt = sAnt; ix.haF = haF; ix.pwF = pwF;
     var pos = ix.geom.attributes.position.array, p0 = ix.p0, be = ix.beta, fg = ix.frag, n = ix.n, ady = MECH.archDy(P.hp), x, y, z, xm, ym, zm, rx, ry, rz, b, yi;
@@ -305,7 +312,7 @@ var VIEW = (function () {
       if (b <= 0) { pos[i * 3] = x; pos[i * 3 + 1] = y + ady; pos[i * 3 + 2] = z; continue; }
       s = fr[fg[i]]; xm = x; zm = z; ym = morphY(x, y, sh);
       if (s.central) {                                                     // no soft-tissue attachment: stays where the injury left it
-        yi = morphY(x, y, shI); ym = s.up ? Math.min(ym - 0.3, yi - s.dep) : Math.max(ym + 0.3, yi + s.dep);
+        yi = MECH.lerp(ym,morphY(x, y, shI),phase); ym = s.up ? Math.min(ym - phase*.3, yi - s.dep) : Math.max(ym + phase*.3, yi + s.dep);
       }
       rx = xm - s.mx; ry = ym - s.my; rz = zm - s.mz;
       xm += s.dx + (s.wy * rz - s.wz * ry); ym += s.dy + (s.wz * rx - s.wx * rz); zm += s.dz + (s.wx * ry - s.wy * rx);
@@ -447,6 +454,121 @@ var VIEW = (function () {
     m.onBeforeCompile = function (sh) { sh.uniforms.uOut = { value: w }; sh.vertexShader = "uniform float uOut;\n" + sh.vertexShader.replace("#include <begin_vertex>", "vec3 transformed = vec3( position ) + normalize( normal ) * uOut;"); };
     secMats.push(m); m.userData.side0 = T.BackSide; m.userData.outline = true; return m;
   }
+  /* Studio and illustration use the same positions, transform hierarchy and clipping.
+     All optical and sampling constants in this section are [Didactic assumption]. */
+  var studioKit, inkKit, lighting, reflection, shadowCard, invalidatePose=true;
+  function bakeAttributes(g,i,rest) {
+    var count=rest.length/3, a=dec(TL_AO[i],Uint8Array), exposure=new Uint8Array(count);
+    exposure.fill(255); exposure.set(a.subarray(0,count));
+    g.setAttribute('visibilityAO',new T.BufferAttribute(exposure,1,true));
+    g.setAttribute('boneCoord',new T.BufferAttribute(new Float32Array(rest),3));
+  }
+  function mineral(m,kind) {
+    var before=m.onBeforeCompile, key=m.customProgramCacheKey(), porous=kind==='marrow';
+    m.onBeforeCompile=function(sh) {
+      before(sh);
+      sh.vertexShader='attribute float visibilityAO; attribute vec3 boneCoord; varying float vAO; varying vec3 vBone;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vAO=visibilityAO; vBone=boneCoord;');
+      sh.fragmentShader=`
+        varying float vAO;
+        varying vec3 vBone;
+        float scatter(vec3 p){
+          p=fract(p*vec3(.1031,.1030,.0973));
+          p += dot(p,p.yzx+33.33);
+          return fract((p.x+p.y)*p.z);
+        }
+        float grain(vec3 p){
+          vec3 a=floor(p),f=fract(p);
+          f=f*f*(3.-2.*f);
+          vec3 x=vec3(1.,0.,0.),y=x.yxz,z=x.yzx;
+          return mix(mix(mix(scatter(a),scatter(a+x),f.x),mix(scatter(a+y),scatter(a+x+y),f.x),f.y),
+                     mix(mix(scatter(a+z),scatter(a+x+z),f.x),mix(scatter(a+y+z),scatter(a+x+y+z),f.x),f.y),f.z);
+        }
+      `+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
+        vec3 bp=vBone*vec3(1.,.79,1.);
+        float cloud=grain(bp*.37);
+        float fine=grain(bp*${porous?'1.95':'3.8'} + cloud*.39);
+        float pix=length(fwidth(bp));
+        float hole=smoothstep(.57,.86,fine)*(1.-smoothstep(.19,.85,pix));
+        float shade=mix(.12,1.,vAO);
+        diffuseColor.rgb *= shade * mix(vec3(.81,.71,.63),vec3(1.13,1.11,1.07), cloud) * (1.-${porous?'.72':'.44'}*hole);
+        `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
+        vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
+        vec3 s=cross(dy,normal),t=cross(normal,dx);
+        float sgn=dot(dx,s);
+        vec3 bump= (dFdx(hole)*s+dFdy(hole)*t)*sign(sgn);
+        normal=normalize(normal+clamp(bump*(${porous?'.098':'.047'}/max(.000001,abs(sgn))),vec3(-.25),vec3(.25)));
+        `).replace('#include <tonemapping_fragment>',`if(uSec>.5 && !gl_FrontFacing){gl_FragColor.rgb*=.72+.28*cloud-.37*hole;}
+        #include <tonemapping_fragment>`);
+    };
+    m.customProgramCacheKey=function(){return 'mineral3'+kind+key;};
+    m.extensions={derivatives:true};return m;
+  }
+  function annulusMaterial(injured) {
+    var m=dress(new T.MeshPhysicalMaterial({color:injured?0xe5ac99:0xf2cec0,roughness:.48,clearcoat:.22,clearcoatRoughness:.44,envMapIntensity:.22}),null,injured?0xe8a898:0xf4d8c8);
+    var before=m.onBeforeCompile;
+    m.onBeforeCompile=function(sh){
+      before(sh);
+      sh.vertexShader='attribute vec2 fibreUV; varying vec2 vLam;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLam=fibreUV;');
+      sh.fragmentShader='varying vec2 vLam;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
+        float d=vLam.y,w=vLam.x*6.2831853;
+        float phase=d*38.+sin(w*4.)*.83;
+        float bands=sin(phase)*(1.-smoothstep(1.,4.,fwidth(phase)));
+        float bias=smoothstep(0.,.26,min(d,1.-d));
+        float slant=sin(phase*.54+100.*w)*sin(phase*.54-100.*w);
+        diffuseColor.rgb*=.6+.43*bias+.079*bands+.048*slant*(1.-smoothstep(1.,4.,fwidth(w*100.)));
+        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.97,.90,.80),.18+.28*pow(abs(d-.5)*2.,2.));`);
+    };
+    m.extensions={derivatives:true};m.customProgramCacheKey=function(){return 'fibre-disc';};return m;
+  }
+  function buildStudio(hemi,key,fill){
+    inkKit=mats; studioKit=Object.assign({},inkKit);
+    var light=new T.DirectionalLight(0xfffaf4,0);light.position.set(1,1,1);camera.add(light);scene.add(camera);
+    var rim=new T.DirectionalLight(0xf4fbff,0);rim.position.set(110,90,-165);scene.add(rim);
+    lighting={hemi:hemi,key:key,fill:fill,head:light,rim:rim};
+    shadowCard=new T.Mesh(new T.PlaneGeometry(330,310),new T.ShadowMaterial({opacity:.052,depthWrite:false,color:0x273753}));
+    shadowCard.receiveShadow=true;shadowCard.position.set(33,-19,-57);scene.add(shadowCard);
+    try {
+      var m=envTex(0xa6b6c6),pm=new T.PMREMGenerator(renderer);
+      reflection=pm.fromEquirectangular(m);pm.dispose();m.dispose();
+    } catch (e) {reflection=null;}
+    var S=studioKit;
+    function cortex(cut,both,marrow){
+      return mineral(dress(new T.MeshPhysicalMaterial({color:0xffffff,vertexColors:true,side:both?T.DoubleSide:T.FrontSide,roughness:marrow?.88:.73,clearcoat:marrow?.05:.08,clearcoatRoughness:.63,envMapIntensity:.21}),"0.83,0.78,0.72",cut,both),marrow?'marrow':'bone');
+    }
+    S.bone=cortex(0xf0d4b8); S.boneIdx=cortex(0xe4ae95);
+    S.boneArch=cortex(0xf0d4b8);S.boneRing=cortex(0xf0d4b8);S.boneCap=cortex(0xefbd9c);
+    S.cleft=cortex(0xac5044,true,true);S.core=cortex(0xb8674d,true,true);
+    S.disc=annulusMaterial(false);S.discInj=annulusMaterial(true);S.discInj2=annulusMaterial(true);
+    function titanium(id,col,rough){
+      var original=inkKit[id],m=new T.MeshStandardMaterial({color:col,metalness:.78,roughness:rough,envMapIntensity:1.55,side:original.side,transparent:original.transparent});
+      S[id]=m;
+    }
+    titanium('steel',0xc6d4de,.29);titanium('head',0x86a8bd,.26);titanium('headIn',0x526d7d,.33);
+    titanium('setScrew',0xaab6c6,.32);titanium('brass',0x92acbc,.24);titanium('cage',0xa5adbd,.36);titanium('setLocked',0x427da1,.24);
+    S.lig=dress(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.65,envMapIntensity:.33,side:T.DoubleSide,transparent:true,opacity:.66}),null,null);
+    S.pll=dress(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.49,envMapIntensity:.3,side:T.DoubleSide}),null,null);
+    S.dura=dress(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.44,clearcoat:.32,clearcoatRoughness:.25,envMapIntensity:.34,transparent:true,opacity:.94}),null,0xf6dcd2);
+    setStyle(opt.studio);
+  }
+  function setStyle(on) {
+    opt.studio=!!on;
+    var target=on?studioKit:inkKit,change=new Map();
+    Object.keys(mats).forEach(function(k){if(mats[k]!==target[k])change.set(mats[k],target[k]);});
+    function swap(a){return change.get(a)||a;}
+    if(change.size)root.traverse(function(m){if(m.material)m.material=Array.isArray(m.material)?m.material.map(swap):swap(m.material);});
+    mats=target;
+    scene.environment=on&&reflection?reflection.texture:null;
+    renderer.toneMapping=on?T.ACESFilmicToneMapping:T.LinearToneMapping;
+    renderer.toneMappingExposure=on?.89:1;
+    lighting.hemi.intensity=on?.36:.6;lighting.hemi.groundColor.setHex(on?0x918075:0xcdbb92);
+    lighting.key.intensity=on?1.37:.5;lighting.fill.intensity=on?.19:.14;
+    lighting.rim.intensity=on?.48:0;lighting.head.intensity=on?.21:0;
+    [mats.outline,mats.outIdx,mats.outRing,mats.outDisc].forEach(function(m){m.visible=!on&&!opt.section;});
+    shadowCard.visible=!!on;
+    if(ix&&ix.fr)paintIndex();applySection();applyXray();invalidatePose=true;dirty=true;
+    document.documentElement.dataset.style=on?'studio':'ink';
+    var b=document.getElementById('look'); if(b){b.innerHTML=on?'Studio':'Illustration';b.setAttribute('aria-pressed',String(!!on));}
+  }
   function buildMaterials() {
     mats.ramp = ramp();
     var EDGE = "0.80, 0.73, 0.58", CANC = 0xf0d9b4, CANC_FX = 0xe7a48f;
@@ -552,13 +674,15 @@ var VIEW = (function () {
 
 
   /* ---------- static scene ---------- */
-  var ND = 48, NR = 5;
+  /* [Didactic assumption] Eight rings allow a real gap with separate cut faces
+     for the T12/L1 examples that fail through the disc. */
+  var ND = 48, NR = 8;
   function buildAnatomy() {
     var i, m, g, grp, body, out, k, n;
     for (i = 0; i < LV.length; i++) {
       m = loadLevel(i); g = geomOf(m); grp = new T.Group(); n = m.P.length / 3;
       if (i !== IDX) {
-        paintStatic(g, m.FL); g.computeVertexNormals();
+        bakeAttributes(g,i,m.P); paintStatic(g, m.FL); g.computeVertexNormals();
         body = mesh(g, mats.bone); out = new T.Mesh(g, mats.outline); grp.add(body, out);
       } else {
         var bt = new Float32Array(n);
@@ -578,8 +702,22 @@ var VIEW = (function () {
       var cLo = NR * (ND + 1), cUp = cLo + 1, top0 = (NR - 1) * (ND + 1);                    // caps make the disc a closed body (needed for the section view)
       var nSide = idx.length;
       for (c = 0; c < ND; c++) { idx.push(cLo, c, c + 1); idx.push(cUp, top0 + c + 1, top0 + c); }
+      var fibre=new Float32Array((cUp+1)*2);
+      for(r=0;r<NR;r++)for(c=0;c<=ND;c++){var vf=2*(r*(ND+1)+c);fibre[vf]=c/ND;fibre[vf+1]=r/(NR-1);}
+      dg.setAttribute("fibreUV",new T.BufferAttribute(fibre,2));
       dg.setIndex(idx); dg.addGroup(0, nSide, 0); dg.addGroup(nSide, idx.length - nSide, 1);
-      var dm = mesh(dg, [mats.disc, mats.discCap]), dout = new T.Mesh(dg, [mats.outDisc, mats.outNone]); dm.frustumCulled = dout.frustumCulled = false; root.add(dm, dout); discs.push({ m: dm, o: dout });
+      var dm = mesh(dg, [mats.disc, mats.discCap]), dout = new T.Mesh(dg, [mats.outDisc, mats.outNone]); dm.frustumCulled = dout.frustumCulled = false; root.add(dm, dout);
+      var disc={m:dm,o:dout,split:false};
+      if(i===1){
+        disc.rest=dg.index.array.slice();
+        var torn=disc.rest.slice(),ix0=3*ND*6,ra=3*(ND+1),rb=ra+ND+1;
+        for(c=0;c<ND;c++){
+          torn[ix0++]=ra;torn[ix0++]=ra+c+1;torn[ix0++]=ra+c;
+          torn[ix0++]=rb;torn[ix0++]=rb+c;torn[ix0++]=rb+c+1;
+        }
+        disc.torn=torn;
+      }
+      discs.push(disc);
     }
     lig.all = new Ribbon(48, 6, mats.lig); lig.pllA = new Ribbon(40, 4, mats.pll); lig.pllB = new Ribbon(24, 4, mats.pll);
     lig.ssl = new Ribbon(28, 2, mats.lig);
@@ -690,12 +828,12 @@ var VIEW = (function () {
     renderer.setClearColor(0x000000, 0);
     scene = new T.Scene(); camera = new T.PerspectiveCamera(18, 1, 50, 4000);
     root = new T.Group(); scene.add(root);
-    scene.add(new T.HemisphereLight(0xffffff, 0xcdbb92, 0.60));
+    var hemi=new T.HemisphereLight(0xffffff, 0xcdbb92, 0.60);scene.add(hemi);
     var key = new T.DirectionalLight(0xfff8ea, 0.50); key.position.set(-120, 200, 250); key.castShadow = true;
-    key.shadow.mapSize.set(2048, 2048); key.shadow.camera.left = -150; key.shadow.camera.right = 170; key.shadow.camera.top = 150; key.shadow.camera.bottom = -150; key.shadow.camera.near = 50; key.shadow.camera.far = 800; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.6; key.shadow.radius = 5;
+    key.shadow.mapSize.set(1536, 1536); key.shadow.camera.left = -150; key.shadow.camera.right = 170; key.shadow.camera.top = 150; key.shadow.camera.bottom = -150; key.shadow.camera.near = 50; key.shadow.camera.far = 800; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.6; key.shadow.radius = 5;
     scene.add(key);
     var fill = new T.DirectionalLight(0xe6edf5, 0.14); fill.position.set(220, 30, -160); scene.add(fill);
-    buildMaterials(); buildAnatomy();
+    buildMaterials(); buildAnatomy(); buildStudio(hemi,key,fill);attachFibres();
     ["T12", "L1", "L2", "cobb", "cor", "fulcrum", "ang", "void"].forEach(function (id) { var d = document.createElement("div"); d.className = "lb lb-" + id; labelsEl.appendChild(d); labels[id] = d; });
     labels.T12.textContent = "T12"; labels.L1.textContent = "L1"; labels.L2.textContent = "L2"; labels.void.textContent = "bone void";
     bindControls(); resize();
@@ -706,7 +844,7 @@ var VIEW = (function () {
   function resize() {
     var r = canvas.parentNode.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return;
     renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); dirty = true;
-    var ms = document.getElementById("mstrip"); cam.inset = ms ? ms.offsetHeight : 0;
+    var ms = document.getElementById("mstrip"); cam.inset = 0;
   }
 
   /* ---------- camera controls (orbit · pinch-zoom · pan) ---------- */
@@ -719,7 +857,7 @@ var VIEW = (function () {
       var dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
       if (n() === 1) {
         if (p.pan) { cam.tPanX -= dx * 0.35 / cam.zoom; cam.tPanY += dy * 0.35 / cam.zoom; }
-        else { cam.tAz -= dx * 0.0085; cam.tEl = MECH.clamp(cam.tEl + dy * 0.0065, -1.2, 1.2); }
+        else { if(Math.abs(dx)+Math.abs(dy)>0)document.querySelectorAll("[data-view].on").forEach(function(b){b.classList.remove("on");});cam.tAz -= dx * 0.0085; cam.tEl = MECH.clamp(cam.tEl + dy * 0.0065, -1.55, 1.55); }
       } else if (n() === 2) {
         var k = Object.keys(pts), a = pts[k[0]], b = pts[k[1]], d = Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2)), c = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
         if (lastD) cam.tZoom = MECH.clamp(cam.tZoom * d / lastD, 0.6, 5);
@@ -735,9 +873,10 @@ var VIEW = (function () {
     canvas.addEventListener("dblclick", function () { setView("lateral"); });
   }
   function setView(name) {
-    var v = { lateral: [0, 0], oblique: [0.66, 0.22], posterior: [PI / 2, 0.04], anterior: [-PI / 2 + 0.5, 0.08], top: [0.5, 0.95] }[name] || [0, 0];
+    var v = { lateral: [0, 0], oblique: [-.64, .21], posterior: [PI / 2, 0.04], anterior: [-PI / 2, 0.02], top: [PI / 2, PI / 2-.015] }[name] || [0, 0];
+    document.querySelectorAll("[data-view]").forEach(function(b){b.classList.toggle("on",b.dataset.view===name);});
     var d = v[0] - cam.az; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI;
-    cam.tAz = cam.az + d; cam.tEl = v[1]; cam.tZoom = 1; cam.tPanX = 0; cam.tPanY = 0; dirty = true;
+    cam.tAz = cam.az + d; cam.tEl = v[1]; cam.tZoom = name==="top"?1.43:1; cam.tPanX = 0; cam.tPanY = 0; dirty = true;
   }
   function placeCamera() {
     var half = Math.tan(camera.fov * DEG / 2), d = Math.max(cam.needH / 2, cam.needW / 2 / camera.aspect) / half / cam.zoom;
@@ -749,31 +888,136 @@ var VIEW = (function () {
 
   /* ---------- per-frame update ---------- */
   function relT(base, r) { var c = Math.cos(base.a), s = Math.sin(base.a); return { ox: base.ox + r.x * c - r.y * s, oy: base.oy + r.x * s + r.y * c, a: base.a + r.a * DEG }; }
+  /* Atlas visual states use original meshes, never a stand-in for a vertebral body.
+     All strand thickness, slack, gap and pose values are [Didactic assumption]. */
+  var anatomyCase=null,fibres,where=[],phase=1,pattern='a4',alt=false;
+  function showPattern(id,f){
+    phase=f;pattern=id;alt=!TLModel.burst(id)||f===0;
+    var active=alt?(f===0?'neutral':id):'';
+    if(anatomyCase&&anatomyCase.id!==active){anatomyCase.geo.dispose();anatomyCase=null;}
+    if(alt){
+      if(!anatomyCase)anatomyCase=TLModel.split(active,ix.base,dec(TL_AO[IDX],Uint8Array));
+      anatomyCase.deform(f);verts[IDX].body.geometry=verts[IDX].out.geometry=anatomyCase.geo;
+    }else verts[IDX].body.geometry=verts[IDX].out.geometry=ix.geom;
+  }
+  function atlasUpper() {
+    var m=TLModel.motion(pattern,phase),p=lvT[1];
+    if(pattern==='b1'){
+      var t=TLModel.point(pattern,phase,p.ox,p.oy,0,true,m);p.ox=t[0];p.oy=t[1];p.a=m.a;
+    }else{
+      p.ox+=m.dx+m.pivot*(1-Math.cos(m.a));p.oy+=m.dy-m.pivot*Math.sin(m.a);p.a=m.a;
+    }
+    lvT[0]=relT(p,LV[0].rel);
+  }
+  function attachFibres(){
+    fibres=TLModel.bundle(root);secMats.push(fibres.material);
+    for(var l=0;l<5;l++){
+      var L=LV[l],P=l===2?ix.base.p0:verts[l].body.geometry.attributes.position.array;
+      function nearest(x,y,z){
+        var r=0,d=Infinity;
+        for(var i=0;i<P.length;i+=3){
+          var df=(P[i]-x)**2+(P[i+1]-y)**2+(P[i+2]-z)**2;
+          if(df<d){r=i;d=df;}
+        }
+        return r;
+      }
+      var s=L.spTip[0],Y=L.spTip[1];
+      where.push({
+        tip:nearest(s,Y+1,0),tipLo:nearest(s-7,Y-1,0),tipHi:nearest(s-7,Y+14,0),
+        spLo:nearest(s-16,Y+1,0),spHi:nearest(s-16,Y+18,0),
+        lamLo:[-1,1].map(function(z){return nearest(L.lamX+3,4,z*4);}),
+        lamHi:[-1,1].map(function(z){return nearest(L.lamX+3,L.H*.82,z*4);}),
+        capLo:[-1,1].map(function(z){return nearest(23,-2,z*15);}),
+        capHi:[-1,1].map(function(z){return nearest(15,L.H+.5,z*15);}),
+        antLo:nearest(-L.D*.98,3,0),antHi:nearest(-L.D*.98,L.H-2,0),
+        postLo:nearest(-.3,1,0),postHi:nearest(-.3,L.H-1,0)
+      });
+    }
+  }
+  function showFibres(){
+    var outside=cur.lam>.5,corp=res.M.corpectomy;
+    fibres.mesh.visible=opt.lig;
+    if(!opt.lig)return;
+    var F=fibres;F.begin();
+    function anchor(l,kind,side){
+      var a=where[l][kind],i=side==null?a:a[side],v=verts[l].body.geometry.attributes.position.array;
+      var q=toRoot(l,v[i],v[i+1]);return [q.x,q.y,v[i+2]];
+    }
+    var posteriorFailure=alt&&phase>.32&&(pattern==='b2'||pattern==='c');
+    var anteriorFailure=alt&&phase>.32&&(pattern==='b3'||pattern==='c');
+    var broken=posteriorFailure||anteriorFailure;
+    var tan=[.72,.54,.29],elastic=[.90,.69,.34],mint=[.17,.54,.51],d=MECH.clamp(ix.pwF||0,0,1);
+    for(var l=0;l<4;l++){
+      var loss=posteriorFailure&&l===1,hurt=l===1||l===2;
+      if(!(outside&&hurt)){
+        F.span('SSL'+l,anchor(l,'tip'),anchor(l+1,'tip'),5,3.8,.26,loss,tan);
+        F.span('ISL'+l,anchor(l,'tipLo'),anchor(l+1,'tipHi'),5,2.1,.58,loss,elastic);
+        F.span('ISLdeep'+l,anchor(l,'spLo'),anchor(l+1,'spHi'),6,2.1,.58,loss,elastic);
+      }
+      for(var s=0;s<2;s++){
+        if(!(outside&&hurt))F.span('LF'+l+s,anchor(l,'lamLo',s),anchor(l+1,'lamHi',s),7,5,.33,loss,elastic);
+        F.span('capsule'+l+s,anchor(l,'capLo',s),anchor(l+1,'capHi',s),6,4.2,.46,loss,[.74,.64,.44]);
+      }
+      if(!(corp&&hurt)){
+        var ant=anchor(l,'antLo'),ant2=anchor(l+1,'antHi');ant[0]-=1.1;ant2[0]-=1.1;
+        F.span('ALL'+l,ant,ant2,11,7,.35,anteriorFailure&&l===1,tan);
+        if(alt||!hurt)F.span('PLL'+l,anchor(l,'postLo'),anchor(l+1,'postHi'),7,4.8,.4,l===1&&pattern==='c'&&phase>.32,mint);
+      }
+    }
+    if(!alt&&!corp){
+      var t12=anchor(1,'postLo'),x=-cur.glide+cur.retro+.5,y=cur.hp*.75;
+      for(var sign=-1;sign<2;sign+=2){
+        F.span('annulus'+sign,[t12[0],t12[1],sign*8],[x,y,sign*4.6],6,3,.18+1.05*(1-d),!res.inj.pll,[.87,.39,.066]);
+      }
+      F.span('wallPLL',[t12[0]+1,t12[1],0],[x,cur.hp*.53,0],8,5.6,.18+(1-d)*.91,!res.inj.pll,mint);
+    }
+    F.end();
+    if(alt||outside)lig.ssl.mesh.visible=false;
+    if(alt||corp)lig.pllA.mesh.visible=lig.pllB.mesh.visible=lig.anL.mesh.visible=lig.anR.mesh.visible=false;
+    if(alt||corp)lig.all.mesh.visible=false;
+    if(opt.studio)lig.ssl.mesh.visible=lig.anL.mesh.visible=lig.anR.mesh.visible=false;
+  }
   function setLevelTransforms(P, glide) {
     lvT[1] = { ox: P.Qc.x, oy: P.Qc.y, a: cur.thc };
     lvT[0] = relT(lvT[1], LV[0].rel);                                      // T11 keeps its real relation to T12
     lvT[2] = { ox: -glide, oy: 0, a: 0 };
     lvT[3] = { ox: P.Ok.x, oy: P.Ok.y, a: -cur.thk };
     lvT[4] = relT(lvT[3], LV[4].rel);
+    if(alt)atlasUpper();
     for (var i = 0; i < 5; i++) { verts[i].g.position.set(lvT[i].ox, lvT[i].oy, 0); verts[i].g.rotation.z = lvT[i].a; }
   }
   function toRoot(i, x, y) { var t = lvT[i], c = Math.cos(t.a), s = Math.sin(t.a); return { x: t.ox + x * c - y * s, y: t.oy + x * s + y * c }; }
   function rimPt(i, k, top, sh, out) {                                     // endplate rim point k of level i in root coordinates
     var lv = LV[i], q = (top ? lv.rimTop : lv.rimBot)[k % ND], cx = -lv.D / 2, sc = 0.962, x = cx + (q[0] - cx) * sc, z = q[2] * sc, y = q[1] + (top ? -0.9 : 0.9);
-    if (i === IDX) { y = morphY(q[0], q[1] + (top ? -0.9 : 0.9), sh); if (sh.vB === 0 || top) { sc = 0.962 + 0.05 * (1 - ix.haF); x = cx + (q[0] - cx) * sc; z = q[2] * sc; } }
+    if(i===IDX&&alt){
+      var m=TLModel.motion(pattern,phase), p=TLModel.point(pattern,phase,x,y,z,(pattern==='b1'&&top)||(pattern==='a2'&&x<-AN.D*.53)||(pattern==='a1'&&top&&y>.62*AN.h0+.55*(x+AN.D)),m);x=p[0];y=p[1];z=p[2];
+    } else if (i === IDX) { y = morphY(q[0], q[1] + (top ? -0.9 : 0.9), sh); if (sh.vB === 0 || top) { sc = 0.962 + 0.05 * (1 - ix.haF); x = cx + (q[0] - cx) * sc; z = q[2] * sc; } }
     var r = toRoot(i, x, y); out[0] = r.x; out[1] = r.y; out[2] = z;
   }
   function updateDiscs(sh) {
     var d, r, c, k, p, lo = [0, 0, 0], up = [0, 0, 0], t, s, mx, mz, cxr, czr, l, bul, gap, n, a0, b0;
     for (d = 0; d < 4; d++) {
-      p = discs[d].m.geometry.attributes.position.array; k = 0;
+      var ann=discs[d],tear=d===1&&alt&&(pattern==="b3"||pattern==="c")&&phase>.32;
+      if(d===1&&ann.split!==tear){
+        ann.m.geometry.index.array.set(tear?ann.torn:ann.rest);
+        ann.m.geometry.index.needsUpdate=true;ann.split=tear;
+      }
+      p = ann.m.geometry.attributes.position.array; k = 0;
       var loR = [], upR = [], sx = 0, sz = 0, sg = 0;
       for (c = 0; c <= ND; c++) { rimPt(d + 1, c, true, sh, lo); rimPt(d, c, false, sh, up); loR.push(lo.slice()); upR.push(up.slice()); sx += (lo[0] + up[0]) / 2; sz += (lo[2] + up[2]) / 2; sg += Math.sqrt(Math.pow(up[0] - lo[0], 2) + Math.pow(up[1] - lo[1], 2)); }
       cxr = sx / (ND + 1); czr = sz / (ND + 1); gap = sg / (ND + 1); bul = MECH.clamp(2.6 - 0.14 * gap, 0.7, 2.2);     // a squeezed disc bulges more
       for (r = 0; r < NR; r++) {
         t = r / (NR - 1); s = Math.sin(PI * t);
         for (c = 0; c <= ND; c++) {
-          lo = loR[c]; up = upR[c]; mx = lo[0] + (up[0] - lo[0]) * t; mz = lo[2] + (up[2] - lo[2]) * t;
+          lo = loR[c]; up = upR[c];
+          if(tear){
+            var anterior=MECH.clamp(-lo[0]/AN.D,0,1),open=(phase-.32)/.68;
+            var gapRatio=(pattern==="b3"?.29*anterior:.17)*open;
+            var rip=.021*open*(Math.sin(c*PI/2)+.55*Math.cos(c*PI/1.5));
+            t=r<4?(r/3)*(.5-gapRatio+rip):1-((7-r)/3)*(.5-gapRatio-rip);
+            s=Math.sin(PI*(r<4?r/3:(7-r)/3))*.67;
+          }
+          mx = lo[0] + (up[0] - lo[0]) * t; mz = lo[2] + (up[2] - lo[2]) * t;
           l = Math.sqrt(Math.pow(mx - cxr, 2) + Math.pow(mz - czr, 2)) || 1;
           p[k++] = mx + (mx - cxr) / l * bul * s; p[k++] = lo[1] + (up[1] - lo[1]) * t; p[k++] = mz + (mz - czr) / l * bul * s;
         }
@@ -852,21 +1096,12 @@ var VIEW = (function () {
   }
   function basisQuat(X, Y, Z) { return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(X, Y, Z)); }
   var UPY = new T.Vector3(0, 1, 0);
-  function rodPointsArc(P, k, out) {                                     // rod seated in both end heads; fixed length, overhang shrinks as the heads separate
-    var c = P.chord, L = P.Lc, t = { x: c.x / L, y: c.y / L }, nR = { x: t.y, y: -t.x }, e = (ROD_LEN - L) / 2 / L, n = 46, i, u, pts = [];
-    for (i = 0; i <= n; i++) { u = -e + (1 + 2 * e) * i / n; pts.push({ x: P.headK.x + c.x * u - nR.x * 0.5 * k * u * (1 - u) * L * L + out, y: P.headK.y + c.y * u - nR.y * 0.5 * k * u * (1 - u) * L * L, u: u }); }
-    return { pts: pts, tanAt: function (u) { var s = 0.5 * k * (1 - 2 * u) * L * L; var x = c.x - nR.x * s, y = c.y - nR.y * s, l = Math.sqrt(x * x + y * y); return { x: x / l, y: y / l }; } };
-  }
-  function rodPointsCant(P, k, tau) {                                    // rod rigidly held in the cranial head, cranial-pointing tangent angle tau
-    var et = { x: -Math.cos(tau), y: -Math.sin(tau) }, np = { x: -et.y, y: et.x }, n = 46, i, s, pts = [], s0 = -17, s1 = ROD_LEN - 17;
-    for (i = 0; i <= n; i++) { s = s1 + (s0 - s1) * i / n; pts.push({ x: P.headC.x + et.x * s + np.x * 0.5 * k * s * s, y: P.headC.y + et.y * s + np.y * 0.5 * k * s * s, u: 1 - s / P.Lc }); }
-    return { pts: pts, at: function (s) { return { x: P.headC.x + et.x * s + np.x * 0.5 * k * s * s, y: P.headC.y + et.y * s + np.y * 0.5 * k * s * s }; }, tanAt: function (s) { var x = -(et.x + np.x * k * s), y = -(et.y + np.y * k * s), l = Math.sqrt(x * x + y * y); return { x: x / l, y: y / l }; }, et: et, np: np };
-  }
-  function nearestS(rod, pt) { var best = 0, bd = 1e9, s, q, d; for (s = -10; s <= 95; s += 1) { q = rod.at(s); d = Math.pow(q.x - pt.x, 2) + Math.pow(q.y - pt.y, 2); if (d < bd) { bd = d; best = s; } } return { s: best, d: Math.sqrt(bd) }; }
-
+  function rodPointsArc(P,k,out){return MECH.rodPath(P,k,Z_HEAD.c,Z_HEAD.k,null,out);}
+  function rodPointsCant(P,k,tau){return MECH.rodPath(P,k,Z_HEAD.c,Z_HEAD.k,tau,0);}
+  function nearestS(rod,pt){return rod.nearest(pt);}
   function updateImplants(P, glide) {
     if (!impl) return;
-    var show = S.step >= 1; impl.g.visible = show; if (!show) return;
+    var show = S.step >= 1; impl.g.visible = show; if (!show) {arrows.forEach(function(a){a.g.visible=false;});return;}
     var o = res.o, k = res.k, placed = !!S.placed, act = !!S.placed && S.step === 2, i, e, head, tip, dir, Y, Z, X, tan, capt, q1, q2, rodA = null, rodC = null;
     var na = 0, ZA = 30;
     function arrow(ax, ay, bx, by, teal) { var a = teal ? arrows[10 + (na % 2)] : arrows[Math.min(9, na)]; if (!teal) na++; a.set(ax, ay, bx, by, ZA); }
@@ -875,10 +1110,10 @@ var VIEW = (function () {
     if (S.tech !== 2) {
       if (S.tech === 0) rodA = rodPointsArc(P, k, cur.rodOut * 50);
       else {
-        var tau = o.omegaC != null ? P.sigC - o.omegaC : P.chi - k * P.Lc / 2 + cur.A * DEG;
+        var tau = o.omegaC != null ? P.sigC - o.omegaC : P.chi - MECH.halfArc(k,P.Lc) + cur.A * DEG;
         rodC = rodPointsCant(P, k, tau); lastTau = tau;
       }
-      var rp = (rodA || rodC).pts, j;
+      impl.path=rodA||rodC; var rp=impl.path.pts,j;
       for (i = 0; i < impl.rods.length; i++) { impl.rods[i].group.visible = placed; if (placed) { for (j = 0; j < rp.length; j++) rp[j].z = impl.rods[i].s * (Z_HEAD.k + (Z_HEAD.c - Z_HEAD.k) * rp[j].u); impl.rods[i].set(rp, 0); } }
       for (i = 0; i < impl.screws.length; i++) {
         e = impl.screws[i];
@@ -925,7 +1160,7 @@ var VIEW = (function () {
         e.g.children[3].visible = !opt.xray && !opt.section;
       }
       var zc = (zAt("c", AN.xClamp) + zAt("k", AN.xClamp)) / 2;
-      var mid = { x: (cl.c.x + cl.k.x) / 2, y: (cl.c.y + cl.k.y) / 2 }, dx = cl.c.x - cl.k.x, dy = cl.c.y - cl.k.y, Lr = Math.sqrt(dx * dx + dy * dy), ux = dx / Lr, uy = dy / Lr, pts = [], half = 54;
+      var mid = { x: (cl.c.x + cl.k.x) / 2, y: (cl.c.y + cl.k.y) / 2 }, dx = cl.c.x - cl.k.x, dy = cl.c.y - cl.k.y, Lr = Math.sqrt(dx * dx + dy * dy), ux = dx / Lr, uy = dy / Lr, pts = [], half = ROD_LEN / 2;
       for (i = 0; i <= 8; i++) pts.push({ x: mid.x + ux * (-half + 2 * half * i / 8), y: mid.y + uy * (-half + 2 * half * i / 8) });
       for (i = 0; i < impl.rods.length; i++) { impl.rods[i].group.visible = placed; impl.rods[i].set(pts, impl.rods[i].s * (zc + 8.6)); }
       for (i = 0; i < impl.clamps.length; i++) {
@@ -952,15 +1187,15 @@ var VIEW = (function () {
   function updateAnterior(P, glide, sh) {
     var full = S.injury !== "a3", on = cur.vent > 0.02, i, corp = on && full;
     /* corpectomy: index body + adjacent discs fade, cage spans the defect */
-    var tr = corp || opt.xray, al = (corp ? 1 - 0.90 * cur.vent : 1) * (opt.xray ? 0.34 : 1);
+    var tr = corp || opt.xray, al = (corp ? 1 - cur.vent : 1) * (opt.xray ? 0.34 : 1);
     function setTr(m, t, op) { if (m.transparent !== t) { m.transparent = t; m.needsUpdate = true; } m.opacity = op; m.depthWrite = !t; }
     setTr(mats.boneIdx, tr, al); setTr(mats.cleft, tr, al); setTr(mats.core, tr, al);
-    mats.cleft.visible = mats.core.visible = !opt.xray;                                // (in the section view only a thin slab of the fracture surfaces is drawn)
-    mats.outIdx.visible = !corp && !opt.xray;
-    setTr(mats.discInj, on, on ? 1 - 0.92 * cur.vent : 1); setTr(mats.discInj2, corp, corp ? 1 - 0.92 * cur.vent : 1);
+    mats.cleft.visible = mats.core.visible = !opt.xray&&(!corp||cur.vent<.99);                                // (in the section view only a thin slab of the fracture surfaces is drawn)
+    mats.outIdx.visible = !corp && !opt.xray && !opt.studio && !opt.section;
+    setTr(mats.discInj, on, on ? 1 - cur.vent : 1); setTr(mats.discInj2, corp, corp ? 1 - cur.vent : 1);
     discs[1].m.material[0] = mats.discInj; discs[2].m.material[0] = full ? mats.discInj2 : mats.disc;
     discs[1].m.material[1] = on ? mats.outNone : mats.discCap; discs[2].m.material[1] = corp ? mats.outNone : mats.discCap; mats.discCap.visible = opt.section;
-    var dOut = !opt.xray && !opt.section;                              // disc outlines would show inside the opened bodies
+    var dOut = !opt.xray && !opt.section && !opt.studio;                              // disc outlines would show inside the opened bodies
     discs[1].o.visible = !on && dOut; discs[2].o.visible = !corp && dOut; discs[0].o.visible = discs[3].o.visible = dOut;
     vbr.g.visible = corp; cage.g.visible = on && !full;
     if (corp) {
@@ -980,7 +1215,7 @@ var VIEW = (function () {
     }
     /* laminectomy + impactor */
     var lamOn = cur.lam > 0.5;
-    mats.boneArch.visible = !lamOn; mats.boneRing.visible = mats.boneCap.visible = lamOn; mats.outline.visible = !opt.xray; mats.outRing.visible = lamOn && !opt.xray;
+    mats.boneArch.visible = !lamOn; mats.boneRing.visible = mats.boneCap.visible = lamOn; mats.outline.visible = !opt.xray && !opt.studio && !opt.section; mats.outRing.visible = lamOn && mats.outline.visible;
     verts[IDX].out.material[2] = lamOn ? mats.outNone : mats.outline;
     impactor.visible = lamOn && cur.vent < 0.5;
     if (impactor.visible) impactor.position.set(cur.retro - glide + 1.2 + (1 - cur.imp) * 9, P.hp * (full ? 0.6 : 0.74), 0);
@@ -994,11 +1229,12 @@ var VIEW = (function () {
     var a = toRoot(1, 2, AN.Hc), b = toRoot(1, -LV[1].D - 36, AN.Hc), c = toRoot(3, 2, 0), d = toRoot(3, -LV[3].D - 36, 0), z = 30;
     function bar(m, p, q) { var dx = q.x - p.x, dy = q.y - p.y, L = Math.sqrt(dx * dx + dy * dy); m.position.set((p.x + q.x) / 2, (p.y + q.y) / 2, z); m.rotation.z = Math.atan2(dy, dx) - PI / 2; m.scale.y = L; }
     bar(cobb.a, a, b); bar(cobb.b, c, d);
-    cobb.a.visible = cobb.b.visible = opt.labels;
-    var col = Math.abs(cur.kyphShown) <= 5.5 ? 0x1c8a5a : cur.kyphShown < -6.5 ? 0xc6382c : 0x1763b0; mats.cobb.color.setHex(col);
+    cobb.a.visible = cobb.b.visible = opt.labels&&!alt;
+    var col = Math.abs(cur.kyphShown) <= 5 ? 0x1c8a5a : cur.kyphShown < -6.5 ? 0xc6382c : 0x1763b0; mats.cobb.color.setHex(col);
     put("cobb", (b.x + d.x) / 2 - 3, (b.y + d.y) / 2, z, opt.labels);
-    labels.cobb.textContent = (cur.kyphShown < -0.5 ? Math.round(-cur.kyphShown) + "° lordosis" : Math.round(Math.abs(cur.kyphShown)) + "° kyphosis");
-    labels.cobb.setAttribute("data-s", Math.abs(cur.kyphShown) <= 5.5 ? "ok" : cur.kyphShown < -6.5 ? "bad" : "");
+    var degrees=Math.abs(cur.kyphShown),shown=degrees>5&&degrees<5.5?(degrees<5.05?">5":degrees.toFixed(1)):Math.round(degrees);
+    labels.cobb.textContent=shown+(cur.kyphShown<-.5?"° lordosis":"° kyphosis");
+    labels.cobb.setAttribute("data-s", Math.abs(cur.kyphShown) <= 5 ? "ok" : cur.kyphShown < -6.5 ? "bad" : "");
     var t12 = toRoot(1, -LV[1].D - 8, AN.Hc / 2), l2 = toRoot(3, -LV[3].D - 8, LV[3].H / 2);
     put("T12", t12.x, t12.y, z, opt.labels); put("L1", -AN.D - glide - 9, P.hp * 0.42, z, opt.labels); put("L2", l2.x, l2.y, z, opt.labels);
     var placed = !!S.placed, showCor = placed && opt.labels && S.step === 2 && ((S.tech === 2 && res.o.J > 0.5 && !S.nuts) || (S.tech !== 2 && cur.seat > 0.03 && cur.seat < 0.985));
@@ -1014,6 +1250,16 @@ var VIEW = (function () {
       put("ang", P.headC.x + 13, P.headC.y + 11, z, true); labels.ang.textContent = (res.o.omegaC != null ? "locked " : "open ") + Math.round(deg) + "°"; labels.ang.setAttribute("data-s", res.o.omegaC != null ? "ok" : "");
     } else labels.ang.style.display = "none";
     if (voidM.visible && opt.labels && ix.voidAt) put("void", ix.voidAt.x, ix.voidAt.y, 2, true); else labels.void.style.display = "none";
+    var sideLabels=Math.abs(Math.cos(cam.az))>.952&&Math.abs(cam.el)<.31;
+    if(alt||!sideLabels){labels.cobb.style.display="none";cobb.a.visible=cobb.b.visible=false;}
+    if(!sideLabels||showCor||an||fu||voidM.visible){
+      labels.T12.style.display="none";labels.L2.style.display="none";
+      if(!sideLabels||fu)labels.L1.style.display="none";
+    }
+    if(opt.labels&&sideLabels&&labels.L1.style.display!=="none"&&labels.cobb.style.display!=="none"){
+      var l=labels.L1.getBoundingClientRect(),v=labels.cobb.getBoundingClientRect();
+      if(l.left<v.right+12&&l.top<v.bottom+12&&l.bottom+12>v.top)labels.cobb.style.display="none";
+    }
     ghost.visible = opt.ghost && !!S.placed;
   }
   var _pv = new T.Vector3();
@@ -1022,7 +1268,10 @@ var VIEW = (function () {
     _pv.set(x, y, z); root.localToWorld(_pv); _pv.project(camera);
     var w = canvas.clientWidth, h = canvas.clientHeight;
     var px = (_pv.x * 0.5 + 0.5) * w, py = (-_pv.y * 0.5 + 0.5) * h, half = (el.offsetWidth || 60) / 2 + 6;
-    el.style.display = _pv.z > 1 ? "none" : "block";
+    el.style.display = _pv.z > 1||py<14||py>h-14 ? "none" : "block";
+    if(id==="T12"||id==="L1"||id==="L2"){
+      var ext=Math.max(0,Math.min(16,px-30));px-=ext;el.style.setProperty("--leader",Math.max(4,ext+4)+"px");
+    }
     px = Math.max(half, Math.min(w - half, px));                         // keep labels inside the stage
     el.style.transform = "translate(-50%,-50%) translate(" + px.toFixed(1) + "px," + py.toFixed(1) + "px)";
   }
@@ -1042,13 +1291,18 @@ var VIEW = (function () {
 
   /* state from the UI: r = MECH.evaluate(S) */
   function update(r, state) {
-    res = r; S = state;
+    invalidatePose=true;Inspect.clear();res = r; S = state;
     var key = [S.step >= 1, S.tech, S.traj, S.types.cran, S.types.idx, S.types.caud, S.idxScrew, S.injury, S.postural].join("|");
     var o = r.o, psi = S.tech === 1 ? r.q.thk : (r.q.thk - r.q.thc) / 2, sch = S.tech === 2 && S.step >= 1;
     tgt = { thc: r.q.thc, thk: r.q.thk, hp: r.q.hp, eC: r.q.eC, eK: r.q.eK, retro: r.retro, glide: o.glide, seat: o.seat, rodOut: o.rodOut, A: o.A, imp: r.imp, vexp: S.ventral ? S.E : 0,
       psi: psi, vent: S.ventral ? 1 : 0, lam: S.lam ? 1 : 0, lockC: o.locks.c, lockI: o.locks.i, lockK: o.locks.k, cwash: S.cwash ? 1 : 0, kyphShown: r.M.kyph,
       tx: sch ? 34 : S.tech === 0 && S.placed ? 21 + o.rodOut * 9 : S.step >= 1 ? 18 : 14, needW: sch ? 204 : S.step >= 1 ? 146 : 132 };
+    if(S.step===0&&(S.phase!=null||S.pattern)){
+      var fp=TLModel.burst(S.pattern||S.injury)?(S.phase==null?1:S.phase):0;
+      tgt.hp=MECH.lerp(AN.h0,r.q.hp,fp);tgt.thc*=fp;tgt.thk*=fp;tgt.retro*=fp;tgt.kyphShown*=fp;tgt.psi*=fp;
+    }
     if (!cur) { cur = {}; for (var k in tgt) cur[k] = tgt[k]; cam.tx = tgt.tx; cam.needW = tgt.needW; }
+    if(S.step===0&&S.phase!=null)Object.keys(tgt).forEach(function(n){if(n!=="tx"&&n!=="needW")cur[n]=tgt[n];});
     if (S.injury !== ix.kind) { ix.kind = S.injury; buildFragments(S.injury); ix.key = ""; ["thc", "thk", "hp", "retro"].forEach(function (n) { cur[n] = tgt[n]; }); }
     if (key !== cfgKey) {
       var inj = key.split("|")[8] !== (cfgKey.split("|")[8] || "");
@@ -1057,32 +1311,62 @@ var VIEW = (function () {
     }
     dirty = true;
   }
-  function setOpt(k, v) { opt[k] = v; if (k === "xray") applyXray(); if (k === "section") applySection(); if (k === "frags" && ix && ix.fr) paintIndex(); dirty = true; }
+  function setOpt(k, v) { invalidatePose=true;if(k==="studio"){setStyle(v);return;} opt[k] = v; if (k === "xray") applyXray(); if (k === "section") applySection(); if (k === "frags" && ix && ix.fr) paintIndex(); dirty = true; }
 
+  var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)"),isolate=false;
   function loop(t) {
     requestAnimationFrame(loop);
     if (!cur || !res) return;
-    var dt = Math.min(0.05, (t - lastT) / 1000 || 0.016); lastT = t;
+    var dt = Math.min(0.18, (t - lastT) / 1000 || 0.016); lastT = t;
     var f = 1 - Math.exp(-dt * 9), fc = 1 - Math.exp(-dt * 7), moving = false, k, d;
-    for (k in tgt) { d = tgt[k] - cur[k]; if (Math.abs(d) > 1e-4) { cur[k] += d * (k === "tx" || k === "needW" ? fc * 0.6 : f); moving = true; } else cur[k] = tgt[k]; }
-    cam.tx = cur.tx; cam.needW = cur.needW;
+    if(reduced&&reduced.matches){f=fc=1;}
+    for (k in tgt) { d = tgt[k] - cur[k];if(d!==0)invalidatePose=true; if (Math.abs(d) > 1e-4) { cur[k] += d * (k === "tx" || k === "needW" ? (reduced&&reduced.matches?1:1-Math.exp(-dt*5)) : f); moving = true; } else cur[k] = tgt[k]; }
+    cam.tx = cur.tx; cam.needW = cur.needW;cam.needH=S.step===0?153:164;
     ["az", "el", "zoom", "panX", "panY"].forEach(function (n) { var tn = "t" + n.charAt(0).toUpperCase() + n.slice(1); d = cam[tn] - cam[n]; if (Math.abs(d) > 1e-4) { cam[n] += d * fc; moving = true; } else cam[n] = cam[tn]; });
-    if (!moving && !dirty) return;
+    if (!moving && !dirty && !invalidatePose) return;
+    if(moving)Inspect.clear();
     dirty = moving;
     var q = { thc: cur.thc, thk: cur.thk, hp: cur.hp, eC: cur.eC, eK: cur.eK }, P = MECH.pose(q, res.cfg), glide = cur.glide, sh = shapeOf(P.hp, P.b1, P.b2);
     /* framing: keep the index centred, cantilever keeps the caudal vertebra upright, the others stay symmetric */
     var cx = -AN.D / 2 + 6, cy = P.hp / 2, cs = Math.cos(cur.psi), sn = Math.sin(cur.psi);
     root.rotation.z = cur.psi; root.position.set(-(cx * cs - cy * sn) + 6, -(cx * sn + cy * cs), 0);
-    setLevelTransforms(P, glide);
-    updateIndex(P);
-    updateDiscs(sh); updateLigaments(P, glide, sh); updateDura(P, glide); updateAnterior(P, glide, sh); updateImplants(P, glide);
-    placeCamera(); root.updateMatrixWorld(true); camera.updateMatrixWorld(true);
+    renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=invalidatePose;
+    if(invalidatePose){
+    var id=S.step===0?(S.pattern||S.injury):S.injury;
+    showPattern(id,S.step===0&&S.phase!=null?S.phase:1);
+    setLevelTransforms(P,glide);
+    if(!alt)updateIndex(P);
+    updateDiscs(sh); updateLigaments(P, glide, sh); updateDura(P, glide); updateAnterior(P, glide, sh); updateImplants(P, glide);showFibres();
+    discs[1].m.visible=true;
+    discs[1].o.visible=discs[1].m.visible&&!opt.studio&&!opt.xray&&!opt.section&&cur.vent<.02;
+    if(alt){mats.cleft.visible=!opt.xray;mats.boneIdx.side=T.DoubleSide;}
+    else if(!opt.section&&mats.boneIdx.side!==T.FrontSide)mats.boneIdx.side=T.FrontSide;
+    invalidatePose=false;}
+    placeCamera();shadowCard.visible=opt.studio&&!opt.xray&&camera.position.z>0&&Math.cos(cam.az)>.65; root.updateMatrixWorld(true); camera.updateMatrixWorld(true);
     updateAnnotations(P, glide);
+    /* Isolate L1 along the cranial axis. An uncut view would show T11.
+       Restore scene membership directly after drawing. No reparenting or
+       shared-material changes when the camera moves out of the cone. */
+    var cranial=cam.el>1.41,hidden=[];
+    if(isolate!==cranial){
+      isolate=cranial;renderer.shadowMap.needsUpdate=true;
+      document.getElementById("isolated").hidden=!cranial;
+    }
+    if(cranial){
+      root.children.forEach(function(v){
+        if(v!==verts[IDX].g&&v.visible&&!(res.M.corpectomy&&v===vbr.g)){
+          v.visible=false;hidden.push(v);
+        }
+      });
+      Object.keys(labels).forEach(function(k){labels[k].style.display="none";});
+    }
     renderer.render(scene, camera);
+    hidden.forEach(function(v){v.visible=true;});
+    Sections.draw(VIEW.dbg(),S,res,false);
   }
 
   return { init: init, update: update, setView: setView, setOpt: setOpt, resize: resize, opt: opt, redraw: function () { dirty = true; },
-    dbg: function () { return { ix: ix, verts: verts, lvT: lvT, cur: cur, mats: mats, impl: impl, cam: cam, scene: scene, renderer: renderer, camera: camera, root: root, discs: discs,
+    dbg: function () { return {activeCase:anatomyCase,fibres:fibres.mesh,dura:dura.m, vbr:vbr.g,cage:cage.g,ix: ix, verts: verts, lvT: lvT, cur: cur, mats: mats, impl: impl, cam: cam, scene: scene, renderer: renderer, camera: camera, root: root, discs: discs,
       bench: function (n) { var q = { thc: cur.thc, thk: cur.thk, hp: cur.hp, eC: cur.eC, eK: cur.eK }, P = MECH.pose(q, res.cfg), sh = shapeOf(P.hp, P.b1, P.b2), t0 = performance.now(), i; for (i = 0; i < n; i++) { ix.key = ""; updateIndex(P); updateDiscs(sh); updateLigaments(P, cur.glide, sh); updateDura(P, cur.glide); } return (performance.now() - t0) / n; } }; } };
 })();
 
diff --git a/S1_reduction/src/style.css b/S1_reduction/src/style.css
new file mode 100644
index 0000000..ff33342
--- /dev/null
+++ b/S1_reduction/src/style.css
@@ -0,0 +1,257 @@
+/* Local style layer for S1. Kept independent of the shared embedded typefaces. */
+:root{--ink:#172e42;--muted:#526a7b;--line:#d5dfe6;--surface2:#f2f6f9;--bg:#edf2f5;--accent:#1f6fb2;--accent-soft:#e3f0fb;--teal:#007f78;--f-rim:#76b99c;--f-wall:#54a9d8;--f-cen:#ed9849;--brass:#8eafbe;--hud:rgba(255,255,255,.92)}
+:root[data-style=ink]{--brass:#b8922e;--f-rim:#9fd49a;--f-wall:#86c8dc;--f-cen:#f2a964}
+button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
+button:disabled{cursor:default}
+button svg:not(.mark):not(.fxpic){width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex:none}
+.top{gap:12px;padding-block:12px;box-shadow:0 1px 5px #18324908}
+.bname{font-size:18px;letter-spacing:-.57px;line-height:1.25;color:#153a57}
+.bname strong{color:var(--accent);font-weight:650}
+.bsub{font-size:11.5px}
+.bsub small{font-size:10px;font-family:var(--mono);letter-spacing:-.24px;margin-left:4px}
+.brand{gap:7px}.mark{width:37px;height:40px}
+.steps{gap:1px}.step{border-radius:8px;font-size:13px;font-weight:550;padding:8px 11px}
+.step:disabled{opacity:.63}.step.on{background:#e8f3fc}.step .n{font-size:11px;width:21px;height:21px}
+.btn.iconbtn{display:grid;place-items:center;width:35px;padding:0;min-height:35px}
+.btn.play{display:flex;align-items:center;gap:8px;font-weight:600;background:#eff7ff;border-color:#cddfed}
+.btn.play:before{content:"";border-left:9px solid currentColor;border-top:6px solid transparent;border-bottom:6px solid transparent}
+.btn.play.run:before{border:none;background:currentColor;width:10px;height:10px}
+.main{gap:14px;padding-block:15px;grid-template-columns:clamp(312px,24.5vw,360px) minmax(0,1fr) clamp(284px,22vw,340px)}
+.panel,.side,#side{display:flex;flex-direction:column;gap:12px;scrollbar-width:thin}
+.panel,.side{min-height:0;min-width:0}
+.panel>*,.side>*,#side>*{flex-shrink:0}
+.card,.stage,#sectionbox{border-radius:14px;box-shadow:0 2px 6px rgba(32,56,70,.035)}
+.card{padding:16px}
+.card h2{color:#183e5d;font-size:18px;line-height:1.2;letter-spacing:-.35px;margin-bottom:8px}
+.card h3,.eyebrow{font-size:11px;font-weight:650;letter-spacing:.085em;text-transform:uppercase;line-height:1.3;color:#4b6578}
+.card .lead{font-size:13px}
+.navrow{position:sticky;bottom:0;background:var(--bg);z-index:2;padding:4px 0 1px}
+.navrow .btn{flex:1 1 auto;padding:10px 12px;white-space:normal;line-height:1.24;min-height:43px}
+.navrow .btn.pri{font-size:14px;display:flex;gap:10px;justify-content:center;align-items:center}
+.navrow .btn.pri:after{content:"";width:6px;height:6px;border-right:2px solid currentColor;border-top:2px solid currentColor;transform:rotate(45deg);flex:none}
+.navrow .btn:not(.pri){flex:0 0 auto}
+.navrow .btn:disabled{opacity:.45}
+.opt svg:not(.fxpic){width:46px!important;height:46px!important;stroke:none!important}
+.stage{display:flex;flex-direction:column;min-width:0;background:white;isolation:isolate}
+.viewbar{display:flex;align-items:center;justify-content:space-between;gap:4px;flex-shrink:0;padding:10px 12px;border-bottom:1px solid var(--line);background:#fff}
+.tools{border:0;box-shadow:none;padding:0;gap:2px;max-width:100%;background:none;display:flex;align-items:center;flex-wrap:wrap}
+.tools button,#look{padding:7px 10px;font-size:12.5px;border-radius:7px;color:var(--muted);font-weight:550;white-space:nowrap;line-height:1.25}
+.tools button.on{color:#fff;background:var(--accent)}
+#look{border:1px solid #d2e0eb;color:#174e77;background:#fff;display:flex;align-items:center;gap:6px;min-height:31px}
+#look:before{content:"";background:linear-gradient(125deg,#dff3fa 8%,#88b2cc 46%,#205172 78%);border-radius:50%;width:14px;height:14px;box-shadow:0 0 0 1px #abc0d2}
+:root[data-style=ink] #look:before{background:linear-gradient(135deg,#fff 50%,#2d506b 50%)}
+#viewport{position:relative;min-height:0;flex:1;overflow:hidden;background:radial-gradient(ellipse at 42% 34%,#fdfcf8 0%,#ebeeee 53%,#cbd7df 108%)}
+:root[data-style=ink] #viewport{background:radial-gradient(120% 95% at 42% 42%,#fff,#dfe5eb)}
+#gl{mask-image:linear-gradient(180deg,transparent 0,#000 6%,#000 94%,transparent 100%);-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 6%,#000 94%,transparent 100%)}
+.lb{font:600 11px var(--mono);color:#43586b;letter-spacing:-.15px}
+.lb-T12,.lb-L1,.lb-L2{padding:3px 6px;border-radius:5px;border:1px solid #c9d4db;background:#ffffffec}
+.lb-T12:after,.lb-L1:after,.lb-L2:after{content:"";position:absolute;top:50%;width:var(--leader,12px);height:1px;left:100%;background:#7d95a6}
+.lb-L1{background:#164f79;color:#fff;border-color:#164f79}
+.lb-cobb{font-size:12px;color:#0c62a4}
+#chips{display:flex;position:absolute;top:12px;left:12px;right:50px;flex-wrap:wrap;gap:6px;pointer-events:none}
+#chips .chip{font-weight:600;color:#164c74;background:rgba(255,255,255,.94);border:1px solid #cfdbe4;border-radius:6px;font-size:12px;padding:4px 8px}
+#chips .chip.fx{color:#164c74}
+.zoom{display:grid;position:absolute;right:12px;bottom:12px;border-radius:9px;background:#fff;border:1px solid var(--line);overflow:hidden;box-shadow:0 2px 4px #2647620b}
+.zoom button{color:#365772;display:grid;place-items:center;border:0;background:transparent;width:34px;height:34px;line-height:1;font-size:19px}
+.zoom button+button{border-top:1px solid #e4e9ec}.zoom button:hover{background:#e3f0fb}
+.layers{flex:none;padding:9px 5px;gap:4px;justify-content:center;border-top:1px solid var(--line);border-radius:0}
+.layers button{display:flex;align-items:center;gap:5px;font-size:12px;padding:8px 9px;color:#425969}
+.layers button.on{background:#e6f3fb;color:#155f96}
+.layers button[data-opt=lig].on{color:#007568;background:#def2ee}
+.layers button:disabled{opacity:.45}
+#timebar,#caption{flex:none;border-top:1px solid #dfe7ed;background:#f8fafc;padding:12px 16px}
+#caption{font-size:13px;color:#455f72;line-height:1.45;min-height:58px}
+#timebar:empty,#caption:empty{display:none}
+.timeline{display:flex;gap:14px;align-items:center}
+.timeline button{color:#fff;background:#1f6fb2;border:0;display:grid;place-items:center;min-height:31px;min-width:31px;border-radius:50%}
+.timeline input{min-width:0;flex:1;margin:0}
+.timeline span,.timeline output{font-size:12px;font-weight:500;white-space:nowrap;color:#526a7b}
+.timeline output{font-family:var(--mono);font-size:11px;color:#1b5b87;min-width:30px}
+#sectionbox{overflow:hidden;background:linear-gradient(150deg,#1c3b52,#0d2233);color:#f3f8fd}
+.scanHeading,.sliceBar,#scanText{display:flex;justify-content:space-between;align-items:center;padding:11px 14px;gap:10px}
+.scanHeading{padding-bottom:0;font:600 14px var(--display)}
+.scanHeading span{font-weight:500;color:#c6d6e0}
+.scanHeading button{font:500 11.5px var(--font);padding:5px 9px;color:#c2d5e0;background:transparent;border-radius:6px;border:none}
+.scanHeading button.on{background:#38576d;color:white}
+#scan{width:100%;height:clamp(136px,19.5vh,218px);display:block}
+.sliceBar{padding:4px 14px 6px;color:#cedee8;font:11px var(--mono)}
+.sliceBar input{width:55%;min-width:55px;flex:1;height:24px;padding:0;--c:#77c7ec;margin:0}
+#scanText{padding:9px 14px;border-top:1px solid #365165;color:#b1c9da;font:500 11.5px var(--font)}
+#scanText b{color:#fff;font:600 12px var(--mono)}
+.m-top .m-v{font:600 17px var(--mono)}
+.m .bar{height:6px;margin-block:6px}
+.m .bar .knob{height:10px;width:10px;margin:-5px 0 0 -5px}
+.m-s{font-size:10.5px}.m+.m{margin-top:12px}
+#side .card{padding:15px}
+#side .card h3{margin-bottom:13px}
+.mode,.mobileSwitch{display:flex;gap:3px;background:#e1e9ef;border-radius:9px;padding:3px}
+.mode button,.mobileSwitch button{flex:1;background:none;border:none;padding:7px;border-radius:7px;font-size:13px;font-weight:550;color:#536879}
+.mode button.on,.mobileSwitch button.on{background:white;color:#1a649d;box-shadow:0 1px 4px #14375516}
+.mode{margin-bottom:16px;background:#edf2f6}
+.pickgrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px}
+.pickgrid .group{grid-column:1/-1;margin-top:8px;font-size:12px;font-weight:500;color:#4a6275}
+.pickgrid .group:nth-last-of-type(2){grid-column:1/4}
+.pickgrid .group:last-of-type{grid-column:4/6;text-align:center}
+.pickgrid button{font:600 15px var(--mono);border:1px solid #cfdae3;border-radius:8px;background:#f8fafb;color:#305874;min-height:39px}
+.pickgrid button[data-id^=b]{color:#8e590b;background:#fffbf3;border-color:#ebdaba}
+.pickgrid button[data-id=c]{grid-column:4/6;color:#99483e;background:#fff7f4;border-color:#ebd0c7}
+.pickgrid button.on,.pickgrid button:hover:not(:disabled){background:#1f6fb2;color:white;border-color:#1f6fb2}
+.pickgrid button.correct{color:#fff;background:#087c66;border-color:#087c66}
+.pickgrid button.wrong{color:#fff;background:#b54839;border-color:#b54839}
+.eyebrow{display:flex;align-items:center;justify-content:space-between}
+.eyebrow button{font:600 12px var(--font);color:var(--accent);border:0;background:none;padding:2px 1px 2px 6px}
+.caseheading{display:flex;align-items:center;gap:10px;margin:0 0 10px}
+.caseheading b{background:#e2eef8;color:#1c629a;border-radius:8px;padding:6px 9px;font:600 17px var(--mono)}
+.caseheading h2{margin:0;font-size:19px}
+.casebody{line-height:1.5;margin:0;color:#3b5366;font-size:13.5px}
+.keypoint{padding:10px 12px;border-left:3px solid #319dac;border-radius:0 7px 7px 0;background:#f0f7f8;font-size:12.5px;line-height:1.42;color:#245263;margin:12px 0 0}
+.picker .row,.caseinfo .row{grid-template-columns:minmax(76px,auto) minmax(0,1fr);margin-top:12px}
+.caseinfo .seg button{padding:8px 7px;font-size:12.5px}
+.caseinfo .row .rl{color:#42596b}
+#side .frs{gap:8px}
+#panel .note{font-size:13px}
+.qaTitle{display:flex;align-items:center;justify-content:space-between;font:600 12px var(--mono);color:#215573}
+.progressTrack{margin:10px 0 14px;display:flex;gap:4px}
+.progressTrack i{background:#e0e6ea;height:4px;flex:1;border-radius:2px}
+.progressTrack .right{background:#228868}.progressTrack .miss{background:#c95443}.progressTrack .now{background:#367bab}
+.qaTitle button{font:600 12px var(--font);background:transparent;padding:0;border:none;color:#296594}
+.challenge h2{font-size:17px}
+.challenge .pickgrid button{min-height:34px}
+.challenge label,.challenge .lab{font-size:12px;color:#4c6275;display:block;margin:10px 0 4px}
+.challenge select{display:block;color:#1d3d53;background:#f5f8fa;padding:7px 5px;border-radius:7px;font:500 13px var(--font);width:100%;border:1px solid #cbd9e2}
+.challenge .plus{display:flex;gap:5px;align-items:center;color:#284f6d}
+.verdict{background:#e3f4ed;padding:10px 12px;border-radius:8px;font-size:13px;color:#0d654f}
+.verdict.missed{background:#fff0eb;color:#9e3b27}.summary{font:600 25px var(--mono);color:#165f94}
+.feedback{margin:10px 0 4px;font-size:13px}
+.features{display:grid;grid-template-columns:auto 1fr;gap:9px;font-size:12.5px;margin:10px 0 0}
+.features dt{color:#536574}.features dd{text-align:right;font-weight:600;margin:0}
+#guide ul{padding-left:16px}#guide dt{font-weight:600;margin:6px 0 3px}#guide dd{margin-left:0}
+.mobileSwitch{display:none}
+.sheet{max-height:88vh;overscroll-behavior:contain}
+.expanded .stage{position:fixed;left:8px;top:8px;bottom:8px;right:8px;width:auto;height:auto;z-index:42;border-color:#b8c5ce;box-shadow:0 0 0 30px #1c344f90}
+.expanded .stage .zoom button:last-child{background:#d6eafb}
+.expanded{overflow:hidden}
+@media(min-width:1051px) and (max-width:1270px){
+  .main{grid-template-columns:298px minmax(0,1fr) 266px;padding:10px;gap:10px}.top{padding:9px 12px;gap:7px}
+  .step{padding:7px 8px;font-size:12px}.card{padding:13px}.layers button,.tools button{padding:6px;font-size:11.5px}.layers button svg{display:none}
+  .bname{font-size:16px}.bsub{font-size:10px}.tools{gap:1px}#look{padding-inline:6px}.navrow .btn{padding-inline:9px}
+}
+@media(min-width:1051px) and (max-width:1180px){
+  html,body,.app{height:100%}.app{display:grid}.steps{order:initial;width:auto;justify-content:flex-start}.top{flex-wrap:nowrap}.topact{margin:0}
+  .stage{order:0;grid-column:auto;height:auto;position:relative;min-height:0;top:auto;z-index:auto}
+  .panel,.side{overflow-y:auto}.mstrip{display:none}.step{padding:5px 7px}.bsub{display:none}
+  #look:before{display:none}
+}
+@media(max-height:790px) and (min-width:1051px){
+  .main{padding-block:10px}.panel,.side,#side{gap:9px}.card,.caseinfo,#side .card{padding:13px}.top{padding-block:9px}.card .note,.card .lead,.casebody{font-size:12.5px}.keypoint{font-size:12px;padding:8px 10px}
+  .m+.m{margin-top:8px}.pickgrid button{min-height:33px}.mode{margin-bottom:10px}.pickgrid{gap:5px}.caseinfo .row{margin-top:9px}
+  #scan{height:140px}
+}
+@media(max-width:1050px){
+  .main{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;padding:10px 12px}
+  .stage{height:min(53vh,560px);min-height:315px;box-shadow:0 2px 6px rgba(32,56,70,.09)}
+  .stage .mstrip{position:static;background:#f9fbfc;flex:none;backdrop-filter:none}
+  .stage .mstrip:empty{display:none}.mstrip div{padding:3px 4px}.mstrip b{font-size:13px}.mstrip span{font-size:9.5px}
+  #caption{display:none}#timebar{padding:6px 13px}.timeline{gap:10px}.timeline button{min-height:26px;min-width:26px}
+  .navrow{position:static;padding:0}.panel,.side{min-width:0;overflow:visible}
+  .top{padding:8px 13px}.steps{justify-content:center}.viewbar{padding:6px 9px}.layers{padding:5px}.layers button{padding:6px 11px}
+  #scan{height:180px}.foot{flex-wrap:wrap;font-size:10px}
+}
+@media(max-width:760px){
+  .top{padding:8px 10px;gap:7px 1px;justify-content:space-between}.bname{font-size:15px;letter-spacing:-.5px}.mark{width:28px;height:32px}.brand{gap:3px}.bsub{display:none}
+  .topact{gap:4px}.topact .btn{font-size:11px;padding:5px 7px}.btn.iconbtn{width:30px;min-height:30px}.btn.play{gap:5px}
+  .step{font-size:11.5px;gap:4px;padding:6px 7px}.step .n{display:none}.steps{gap:0;justify-content:space-around;overflow-x:auto}
+  .main{grid-template-columns:100%;padding:7px;gap:8px}.stage{height:clamp(320px,47vh,460px);min-height:0;border-radius:11px}
+  .tools button,#look{padding:7px 6px;font-size:11.5px;letter-spacing:-.18px;min-height:30px}
+  #views{justify-content:space-around;flex:1;gap:0}#look:before{display:none}
+  .viewbar{padding:5px 6px;gap:3px}.layers{justify-content:space-between;gap:1px;padding:4px 5px}
+  .layers button{display:flex;flex-direction:column;gap:2px;font-size:10.5px;min-width:38px;padding:4px 5px}
+  .layers button svg{width:15px!important;height:15px!important}
+  #chips{left:6px;top:6px}#chips .chip{display:none}#chips .chip.fx{font-size:10px;padding:3px 5px;display:block}
+  #chips .chip.fx:not(:only-child){display:none}
+  .zoom{bottom:6px;right:6px}.zoom button{width:29px;height:28px;font-size:16px}
+  .lb{font-size:10px}.lb-cobb{font-size:10px;padding:2px 4px}
+  .mobileSwitch{display:flex;order:-1}.mobileSwitch button{padding:6px}
+  .side{display:none}body.dataPane .side{display:flex}body.dataPane .panel{display:none}
+  .panel,.side,#side{gap:8px}.card{padding:14px}#timebar{padding:4px 11px}.timeline span{font-size:11px}.timeline{gap:8px}
+  .timeline output{font-size:10px}.mode{margin-bottom:8px}.pickgrid button{min-height:37px}
+  .foot{gap:6px;padding:10px 12px;font-size:10px}
+  .challenge select{font-size:16px}
+}
+@media(max-width:384px){
+  #look,.tools button{font-size:10.5px;padding-inline:4px}.layers button{font-size:10px}.step{font-size:11px;padding-inline:5px}
+  .bname{font-size:13.5px}.topact .btn{font-size:10px;padding:4px 6px}.brand .mark{width:22px}
+}
+@media(max-height:550px) and (max-width:1050px) and (orientation:landscape){
+ .stage{position:relative;top:0;height:85vh;min-height:300px}
+}
+.nextCases{display:flex;gap:8px;margin-top:12px}.nextCases button{flex:1;background:#e6f0f8;color:#195a8a;font-size:13px;font-weight:600;padding:9px;border-radius:7px;border:0}
+.btn.play:disabled{opacity:.52}
+.reviewList{margin-top:9px;display:grid;gap:6px;margin-bottom:12px}
+.reviewList button{padding:9px 5px;display:flex;align-items:center;gap:8px;border:1px solid #d6e0e9;background:#fff;color:#2b4d65;border-radius:6px;font-size:12px}
+.reviewList small{margin-left:auto;font-size:11px}.reviewList .no{color:var(--bad)}.reviewList .ok{color:var(--ok)}
+.features dd{overflow-wrap:anywhere}
+#side .fr .fr-b{display:none}
+#side .fr-n>span{display:block}
+#side .fr{gap:1px 9px}
+#side .frs{gap:6px}
+#side .fr-n{font-size:12px}
+#side .fr-v{font:500 11px var(--mono)}
+#side .fr-n>span{font-size:11px}
+#side .fr-n>span:before{content:none}
+.layers button[data-opt=frags]:disabled{color:#577081;background:none}
+input[type=range]{touch-action:pan-y}
+#isolated{position:absolute;left:12px;bottom:12px;z-index:5;pointer-events:none}
+#isolated[hidden]{display:none}
+.matchTable{width:100%;border-collapse:collapse;font-size:12px}
+.matchTable td,.matchTable th{padding:7px 3px;text-align:right;font-size:12px;font-weight:600;color:#2a4865}
+.matchTable tr>*:first-child{text-align:left}
+.matchTable tbody tr{border-top:1px solid #dfe7ed}
+.matchTable tbody tr.now{background:#e8f4ff}
+.matchTable tbody tr.now td{color:#0c619f}
+.matchTable tbody tr>td:nth-child(n+2){font-family:'IBM Plex Mono',monospace}
+.match .small{margin:8px 0 0}
+body[data-quiz=active] [data-opt=frags]{display:none}
+#probeInfo,#probeHint,#probeDot{position:absolute;z-index:5;pointer-events:none}
+#probeHint{left:12px;bottom:12px;color:#516c81;font-size:11px;display:flex;align-items:center;gap:4px;padding:4px 7px;background:#ffffffd8;border:1px solid #d5e0e9;border-radius:6px}
+#probeHint:before{content:"";width:8px;height:8px;border-radius:50%;border:1px solid #3281a7;box-shadow:inset 0 0 0 2px #fff;background:#3281a7}
+#probeHint[hidden],#probeDot[hidden],#probeInfo[hidden],body[data-quiz=active] #probeHint,#isolated:not([hidden])~#probeHint{display:none}
+#probeDot{width:12px;height:12px;background:#00a797;box-shadow:0 0 0 2px #154a6d77;transform:translate(-50%,-50%);border:2px solid #fff;border-radius:50%}
+#probeInfo{left:12px;bottom:12px;max-width:302px;width:calc(100% - 78px);border:1px solid #456077;background:#13324bf5;color:#fff;padding:11px 28px 11px 13px;border-radius:8px;box-shadow:0 3px 14px #18455f2c;font-size:12px;line-height:1.45}
+#probeInfo.above{top:12px;bottom:auto}
+#probeText{display:block;color:#a6f1e7;font-size:13px;margin-bottom:2px}
+#dismissProbe{position:absolute;right:2px;top:3px;pointer-events:auto;background:none;border:0;color:#fff;font-size:20px;line-height:1;padding:3px 7px}
+@media(max-width:760px){
+ #probeInfo{font-size:11px;left:6px;bottom:6px;padding:6px 21px 6px 9px;width:calc(100% - 51px)}
+ #probeHint{bottom:6px;left:6px;font-size:9.5px}
+ #probeInfo.above{top:6px}
+ #probeText{font-size:11.5px}
+ .brand{min-width:0}.topact{margin:0}.top{align-items:center}.topact .btn.play{font-size:0;gap:0;justify-content:center;height:30px;width:31px}
+ .topact .btn.play:before{border-left-width:8px}
+ .topact .btn.play.run:before{border:0}
+ .stage{height:clamp(332px,49vh,465px)}
+}
+@media(min-width:984px) and (max-width:1050px) and (orientation:landscape){
+ html,body,.app{height:100%}.app{display:grid;grid-template-rows:auto minmax(0,1fr) auto}
+ .top{padding:9px 10px;gap:6px;flex-wrap:nowrap}.bname{font-size:15px}.bsub{display:none}.topact{margin:0}
+ .steps{order:initial;width:auto;gap:0;justify-content:flex-start}.step{font-size:12px;padding:6px;gap:5px}
+ .main{grid-template-columns:264px minmax(0,1fr) 239px;gap:9px;padding:9px}
+ .stage{order:0;grid-column:auto;position:relative;min-height:0;top:auto;height:auto;z-index:auto}
+ .stage .mstrip{display:none}.panel,.side{min-height:0;overflow-y:auto;gap:8px}.card,.caseinfo,#side .card{padding:12px}
+ .layers button,.tools button,#look{font-size:11px;padding:5px 6px}.layers button svg,#look:before{display:none}
+ .tools{gap:0}.layers{gap:2px}.viewbar{padding:7px;gap:2px}
+ .mode{margin-bottom:10px}.mode button{padding:7px}.pickgrid{gap:5px}.pickgrid button{min-height:34px}
+ .casebody,.keypoint{font-size:12.5px}.keypoint{padding:8px}.caseinfo .row{margin-top:8px}
+ .navrow{padding-block:3px;position:sticky;bottom:0}.navrow .btn{font-size:12px;padding:8px 6px}
+ #scan{height:141px}.m+.m{margin-top:8px}.m .m-l{font-size:12px}.scanHeading{padding:8px 9px 0}
+ #caption{display:block;padding:9px;font-size:12px}#caption:empty{display:none}
+}
+.modelNotes{padding:10px 12px;color:#234667;background:#eef5fb;border-radius:8px;font-size:13px}
+.modelNotes summary{cursor:pointer;font-weight:600}.modelNotes p{margin:8px 0}
+@media(min-width:761px) and (max-width:983px) and (min-height:820px){
+  html,body,.app{height:100%}.app{display:grid;grid-template-rows:auto minmax(0,1fr) auto}
+  .main{grid-template-rows:min(47vh,560px) minmax(0,1fr)}.panel,.side{overflow-y:auto;min-height:0}
+  .navrow{position:sticky;bottom:0;padding:4px 0;background:#edf2f5}
+  .stage{height:100%;min-height:0;position:relative;top:auto}
+}
+@media(min-width:984px) and (max-width:1180px){.top{justify-content:space-between}}
diff --git a/tools/bake-ao.js b/tools/bake-ao.js
new file mode 100644
index 0000000..9354e70
--- /dev/null
+++ b/tools/bake-ao.js
@@ -0,0 +1,47 @@
+/* Bake visibility on the actual refined meshes. Offline development utility.
+   Rendering parameters only [Didactic assumption]. No clinical dimensions.
+   Node, no native dependencies. Ignores the duplicated fragments of the alternate laminectomy mesh. */
+const fs = require('fs'), path=require('path'),vm=require('vm');
+const src=path.resolve(__dirname,'../S1_reduction/src');
+const ctx={ANAT: require(src+'/data/anat.js'), MECH: require(src+'/js/mech.js'), THREE:require('../vendor/three.r149.min.js'),atob};
+const code=fs.readFileSync(src+'/js/view3d.js','utf8');
+vm.runInNewContext(code.slice(0,code.indexOf('  function geomOf'))+'return {loadLevel,vnormals};})();',ctx);
+const data=[];
+for(let part=0;part<5;part++){
+ const {P,F,G}=ctx.VIEW.loadLevel(part),N=ctx.VIEW.vnormals(P,F);
+ const nx=192,ny=122,nz=160, Q=1.85, idx=(x,y,z)=>Math.round(x*Q+68)+nx*(Math.round(y*Q+42)+ny*Math.round(z*Q+80));
+ const occ=new Uint8Array(nx*ny*nz);
+ for(let i=0;i<F.length;i+=3){
+  if(G[i/3]>2)continue;
+  const a=3*F[i],b=3*F[i+1],c=3*F[i+2];
+  for(let u=0;u<=9;u++)for(let v=0;v<=9-u;v++){
+   let x=(P[a]*u+P[b]*v+P[c]*(9-u-v))/9, y=(P[a+1]*u+P[b+1]*v+P[c+1]*(9-u-v))/9,z=(P[a+2]*u+P[b+2]*v+P[c+2]*(9-u-v))/9;
+   occ[idx(x,y,z)]=1;
+  }
+ }
+ const n=P.length/3, a=new Float64Array(n), dirs=Array.from({length:104},(_,j)=>{
+  const y=(j+0.5)/52-1,r=Math.sqrt(1-y*y);return [r*Math.cos(j*2.39996323),y,r*Math.sin(j*2.39996323)];
+ });
+ for(let i=0;i<n;i++){
+  const k=3*i,x=P[k]+0.72*N[k],y=P[k+1]+0.72*N[k+1],z=P[k+2]+0.72*N[k+2];let total=0,lost=0;
+  for(let j=0;j<dirs.length;j++){
+   const [u,v,w]=dirs[j],d=u*N[k]+v*N[k+1]+w*N[k+2];if(d<=0)continue;total+=d;
+   for(let s=.38;s<19;s+=.39){
+    const X=x+u*s,Y=y+v*s,Z=z+w*s;
+    if(X < -36 || X>66 || Y< -22 || Y>42 || Math.abs(Z)>42)break;
+    if(occ[idx(X,Y,Z)]){lost+=d*(1-s/23);break;}
+   }
+  }
+  a[i]=1-(lost/(total||1));
+ }
+ const out=Buffer.alloc(n);
+ for(let pass=0;pass<2;pass++){
+  const sum=new Float64Array(n),num=new Uint16Array(n);
+  for(let i=0;i<F.length;i+=3)for(let k=0;k<3;k++){
+   let x=F[i+k],y=F[i+(k+1)%3];num[x]++;num[y]++;sum[x]+=a[y];sum[y]+=a[x];
+  }
+  for(let i=0;i<n;i++){a[i]=num[i]?0.5*(a[i]+sum[i]/num[i]):a[i];out[i]=Math.round(255*Math.pow(a[i],1.6));}
+ }
+ console.log(part,n,Math.min(...out),Math.max(...out));data.push(out.toString('base64'));
+}
+fs.writeFileSync(src+'/data/ao.js','/* Cosine-weighted visibility, T11 to L3. Generated by tools/bake-ao.js. */\nvar TL_AO='+JSON.stringify(data)+';\n');
diff --git a/manifest.json b/manifest.json
index 1ac7223..3ec69dc 100644
--- a/manifest.json
+++ b/manifest.json
@@ -1,17 +1,18 @@
 {
-  "package": "Original S1 source subset for independent builds",
+  "package": "Thoracolumbar Trauma Lab \u2022 S1",
   "created": "2026-12-12",
   "owner": "Prof. Dr. Siegmund Lang (code and IP); all rights reserved",
+  "note": "Local offline edition. Web and single-file builds use identical bytes.",
   "simulators": {
     "S1": {
       "dir": "S1_reduction",
-      "file": "S1_Reduction_Simulator_3D_v3.3.0",
-      "title": "Reduction Simulator 3D (thoracolumbar burst fracture A3/A4)",
-      "version": "3.3.0",
+      "file": "Thoracolumbar_Trauma_Lab_v4.0.3",
+      "title": "Thoracolumbar Trauma Lab",
+      "version": "4.0.3",
       "three": "r149 inline",
       "web_sha256": {
-        "index.html": "2106c6238e649d04c63b9aef18a2d870cdf10eec5573af35da4e3f6bfe7140fd"
+        "index.html": "51febf294541e511df501cb45a987c979f5901497510cb84451bcffe350dd653"
       }
     }
   }
-}
+}
\ No newline at end of file
diff --git a/vendor/fonts.OFL.txt b/vendor/fonts.OFL.txt
new file mode 100644
index 0000000..ef240e4
--- /dev/null
+++ b/vendor/fonts.OFL.txt
@@ -0,0 +1,94 @@
+IBM Plex Sans and IBM Plex Mono copyright IBM Corp.
+Archivo copyright The Archivo Project Authors.
+
+This Font Software is licensed under the SIL Open Font License, Version 1.1.
+This license is copied below, and is also available with a FAQ at:
+https://openfontlicense.org
+
+
+-----------------------------------------------------------
+SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
+-----------------------------------------------------------
+
+PREAMBLE
+The goals of the Open Font License (OFL) are to stimulate worldwide
+development of collaborative font projects, to support the font creation
+efforts of academic and linguistic communities, and to provide a free and
+open framework in which fonts may be shared and improved in partnership
+with others.
+
+The OFL allows the licensed fonts to be used, studied, modified and
+redistributed freely as long as they are not sold by themselves. The
+fonts, including any derivative works, can be bundled, embedded,
+redistributed and/or sold with any software provided that any reserved
+names are not used by derivative works. The fonts and derivatives,
+however, cannot be released under any other type of license. The
+requirement for fonts to remain under this license does not apply
+to any document created using the fonts or their derivatives.
+
+DEFINITIONS
+"Font Software" refers to the set of files released by the Copyright
+Holder(s) under this license and clearly marked as such. This may
+include source files, build scripts and documentation.
+
+"Reserved Font Name" refers to any names specified as such after the
+copyright statement(s).
+
+"Original Version" refers to the collection of Font Software components as
+distributed by the Copyright Holder(s).
+
+"Modified Version" refers to any derivative made by adding to, deleting,
+or substituting -- in part or in whole -- any of the components of the
+Original Version, by changing formats or by porting the Font Software to a
+new environment.
+
+"Author" refers to any designer, engineer, programmer, technical
+writer or other person who contributed to the Font Software.
+
+PERMISSION & CONDITIONS
+Permission is hereby granted, free of charge, to any person obtaining
+a copy of the Font Software, to use, study, copy, merge, embed, modify,
+redistribute, and sell modified and unmodified copies of the Font
+Software, subject to the following conditions:
+
+1) Neither the Font Software nor any of its individual components,
+in Original or Modified Versions, may be sold by itself.
+
+2) Original or Modified Versions of the Font Software may be bundled,
+redistributed and/or sold with any software, provided that each copy
+contains the above copyright notice and this license. These can be
+included either as stand-alone text files, human-readable headers or
+in the appropriate machine-readable metadata fields within text or
+binary files as long as those fields can be easily viewed by the user.
+
+3) No Modified Version of the Font Software may use the Reserved Font
+Name(s) unless explicit written permission is granted by the corresponding
+Copyright Holder. This restriction only applies to the primary font name as
+presented to the users.
+
+4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
+Software shall not be used to promote, endorse or advertise any
+Modified Version, except to acknowledge the contribution(s) of the
+Copyright Holder(s) and the Author(s) or with their explicit written
+permission.
+
+5) The Font Software, modified or unmodified, in part or in whole,
+must be distributed entirely under this license, and must not be
+distributed under any other license. The requirement for fonts to
+remain under this license does not apply to any document created
+using the Font Software.
+
+TERMINATION
+This license becomes null and void if any of the above conditions are
+not met.
+
+DISCLAIMER
+THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
+EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
+MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
+OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
+COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
+INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
+DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
+FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
+OTHER DEALINGS IN THE FONT SOFTWARE.
diff --git a/NOTICE.md b/NOTICE.md
index b9e2ce0..ee31e9a 100644
--- a/NOTICE.md
+++ b/NOTICE.md
@@ -3,7 +3,8 @@
 Simulator code, teaching content and concept: © Prof. Dr. Siegmund Lang. All rights reserved. Not licensed for publication or redistribution. Educational concept demonstrators, not for clinical decision-making. Not an AO product.
 
 Third-party components:
-- three.js r147 / r149 (vendor/three.r147.min.js, vendor/OrbitControls.r147.js, vendor/three.r149.min.js): MIT licence, see vendor/three.LICENSE.txt.
-- IBM Plex Sans, IBM Plex Mono (© IBM Corp.) and Archivo (© The Archivo Project Authors) in vendor/fonts_embedded.css: SIL Open Font License 1.1.
+- three.js r149 (vendor/three.r149.min.js): MIT licence, see vendor/three.LICENSE.txt.
+- IBM Plex Sans, IBM Plex Mono (© IBM Corp.) and Archivo (© The Archivo Project Authors) in vendor/fonts_embedded.css: SIL Open Font License 1.1. See vendor/fonts.OFL.txt.
 - Anatomy surfaces adapted from BodyParts3D, © The Database Center for Life Science, licensed under CC Attribution 4.0 International (decimated, subdivided, smoothed, cut, posed and baked by the simulator build tools).
-- S15: implant and instrument data (dimensions, colour code, codes, sequence) from public ulrich medical documents (uBase surgical technique WS 7101). uBase and uCentum are trademarks of ulrich GmbH & Co. KG; own simplified models, not endorsed by the manufacturer.
+
+BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. https://creativecommons.org/licenses/by/4.0/
diff --git a/S1_reduction/CHANGELOG.md b/S1_reduction/CHANGELOG.md
new file mode 100644
index 0000000..a5c3f82
--- /dev/null
+++ b/S1_reduction/CHANGELOG.md
@@ -0,0 +1,37 @@
+# Entwicklung von S1 v3.3.0 auf v4.0.3
+
+## 4.0.3 · Freigabestand vom 12. Dezember 2026
+
+- `js/app.js` und `js/view3d.js` zeigen nahe den Zielgrenzen zusätzliche Präzision. Beispielsweise bleiben 84,91 % unter dem Ziel von 85 %. Der Status verwendet die ungerundeten Daten. Die Grenzwerte blieben erhalten.
+- `js/mech.js` und `js/app.js` erläutern die Restwirkung gestörter Anbindung, die Unterscheidung zwischen Laminektomie und Impaktion und die Interpretation nach Korporektomie.
+- `index.template.html` legt weitere Modellparameter und Lizenztexte offen. `style.css` nutzt im Tablet-Hochformat getrennt scrollbare Bereiche.
+
+## 4.0.2 · Interaktive Anatomie und Unterricht
+
+- `js/inspect.js` ermittelt die sichtbare Oberfläche per Raycasting und erklärt die ausgewählte Struktur. Während einer offenen Quizfrage ist diese Funktion ausgesetzt.
+- `js/training.js` hält die aktuelle Runde für den Übergang in die Reposition an. Nach der Auswertung führt ein eigener Knopf zum unveränderten Antwortstand zurück.
+- `style.css` nutzt auf schmalen Telefonen eine kompakte Kopfzeile und im Tablet-Querformat drei Spalten.
+
+## 4.0.1 · Geometrie, Konsistenz und Gegenüberstellung
+
+- `js/mech.js` begrenzt die Vorderkantenhöhe über die Tangenten beider Endplatten. Der vorherige Quotient wurde bei nahezu parallelen Endplatten numerisch instabil. Der Winkelabgleich beendet die Iteration anhand des Residuums.
+- `js/app.js` und `js/mech.js` vergleichen beide A4-Anbindungen bei identischer Ausgangsgeometrie und Belastung. Die beiden ursprünglichen Presets besitzen unterschiedliche Winkel und sind daher für einen isolierten Vergleich ungeeignet.
+- `js/anatomy-lab.js` und `js/view3d.js` ergänzen unregelmäßige Frakturränder und getrennte Bandscheibenanteile für B3 und C. Die kraniale Kamera isoliert L1. Die Messwerte folgen dem Replay. Der Sagittalschnitt zeichnet beide Grenzen des Duralsacks.
+
+## 4.0.0 · Gemeinsamer Ablauf
+
+- `js/cases.js`, `js/training.js` und `js/app.js` verbinden die neun Klassifikationsbeispiele, klinische Vignetten, Antwortkontrolle, drei Repositionsstrategien und den bestehenden Abschlussbericht. Die Prüfung wertet nur vollständige Fallantworten.
+- `js/sections.js` schneidet die bewegte L1-Oberfläche axial oder sagittal. Die Skizze berücksichtigt die Dura sowie Änderungen am Wirbelbogen und die Entfernung des Körpers.
+- `index.template.html` und `style.css` bündeln fünf Kameras, Schnitte, Position, Stil und Wiedergabe. Die Original-APIs bleiben nutzbar.
+
+## 3.5.0 · Anatomie und Mechanik
+
+- `js/anatomy-lab.js` berechnet neue Trennflächen und Faserverläufe. `js/view3d.js` aktualisiert die anatomischen Ansätze und angrenzenden Bewegungssegmente.
+- `js/mech.js` verwendet einen Kreisbogen mit fester Gesamtlänge und lateraler Steigung. Die diskretisierte Kurve enthält beide nominellen Stabsitze. Bei einer Laminektomie ohne Impaktion entsteht keine zusätzliche indirekte Fragmentbewegung.
+
+## 3.4.0 · Zusätzliche Darstellung
+
+- `tools/bake-ao.js` und `data/ao.js` liefern lokale Verschattung auf den vorhandenen Wirbeloberflächen. `js/view3d.js` ergänzt Studiolicht, Reflexionen, feine Oberflächenstruktur und eine differenzierte Materialdarstellung. Die vorherige Illustration bleibt umschaltbar.
+- Die Oberfläche verwendet weiter three.js r149 und die eingebetteten Schriften. Neue Bibliotheken, Patientenbilder oder externe 3D-Assets waren nicht erforderlich.
+
+Die Zwischenstände dienten der schrittweisen Prüfung. Das Paket enthält den letzten konsistenten Quell- und Buildstand.
diff --git a/S1_reduction/README.md b/S1_reduction/README.md
new file mode 100644
index 0000000..ff4a09f
--- /dev/null
+++ b/S1_reduction/README.md
@@ -0,0 +1,34 @@
+# S1 · Thoracolumbar Trauma Lab 4.0.3
+
+Dieses Einzelprojekt enthält die weiterentwickelte S1-Fassung. Der ursprüngliche Quellstand und die übrigen Simulatoren verbleiben unverändert im Ausgangspaket. Die neue Datei läuft lokal mit three.js r149 und eingebetteten Schriften. Die Dateipfade des Builders beziehen sich auf den Paketordner.
+
+| Datei unter `src/` | Aufgabe |
+|---|---|
+| `index.template.html` | Struktur, Quellen, Modellgrenzen, Dialoge, Fehleranzeige und Einbindung aller Skripte |
+| `style.css` | Desktop, Tablet, Telefon und erweiterte Modellansicht |
+| `data/anat.js` | Ursprüngliche BodyParts3D-Netze T11 bis L3, Flächenkennzeichnungen und Landmarken |
+| `data/ao.js` | Vorberechnete lokale Sichtbarkeit für jedes verfeinerte Wirbelnetz |
+| `js/mech.js` | Zustandsfreier sagittaler Löser, Konstruktion, Kräfte, Stabpfad, Endstellung, Rückmeldungen |
+| `js/anatomy-lab.js` | Teilung und Verformung der L1-Oberfläche, Bündelgeometrie und Ausfall einzelner Fasergruppen |
+| `js/view3d.js` | Kameras, Mesh-Verfeinerung, Frakturfragmente, Werkstoffe, Schnitte, Anatomie und Implantate |
+| `js/sections.js` | Dreiecksschnitte, Konturrekonstruktion und Ausgabe auf einem zweidimensionalen Canvas |
+| `js/cases.js` | Neun Kursszenarien, Lehrtexte, Zuordnung und zusätzliche A4-Variante |
+| `js/training.js` | Auswahl, verdeckte Fälle, Weitergabe in die Reposition, Rückkehr und Auswertung |
+| `js/inspect.js` | Auswahl sichtbarer Geometrie per Strahl vom Berührungspunkt |
+| `js/app.js` | Bedienung, Messwerte, kontrollierter A4-Vergleich, Demo und Abschlussbericht |
+
+### Zustände und Schnittstellen
+
+- `APP.go(0)` kehrt zur Klassifikation zurück und setzt die Manöver zurück. `APP.go(1)`, `APP.go("place")`, `APP.go(3)`, `APP.go(4)` und `APP.go("again")` steuern das Konstrukt und dessen Auswertung. Schritt 2 erfordert gesetzte Implantate.
+- `APP.set(key,value)`, `APP.range(key,value)`, `APP.state()` und `APP.result()` bleiben verfügbar. Kraftregler nehmen 0 bis 100 entgegen, die internen Werte liegen zwischen 0 und 1. Winkel werden als Grad übergeben. Im reinen Atlas liefert das Ergebnis nur Klassifikationsstatus, Muster und Phase. Der kinematische Hilfszustand ist dort fachlich bedeutungslos.
+- `APP.test.choose("b2")` oder `APP.test.choose("a4")` lädt einen Fall. `APP.test.phase(0.5)` setzt die Mitte der Verletzungssequenz. Bei A3/A4 beschreibt `APP.result()` die Zielpose, während das Modell beim Replay Zwischenwerte anzeigt.
+- `APP.test.challenge()`, `quiz()`, `submit()`, `score()`, `matched()`, `section("sagittal",50)`, `trace()`, `pick(0.4,0.5)`, `demo()`, `running()`, `stop()` und `attempts()` liegen im Namensraum `APP.test`. Pick-Koordinaten sind auf den sichtbaren Canvas normiert, Ursprung oben links. Eine aktive, noch unbeantwortete Quizfrage unterbindet die Strukturabfrage.
+- `MECH.evaluate(state)` liefert die unveränderte API des Kerns. Der optionale zweite Parameter vom Typ Boolean schaltet für einen A4-Vergleich die modellierte Anbindung um. Die Ausgangswerte bleiben identisch. `MECH.rodPath` berechnet den räumlichen Stabverlauf aus sagittalem Kreisbogen und lateraler Steigung.
+- `VIEW.setView(name)`, `VIEW.setOpt(name,value)`, `VIEW.dbg()` und `VIEW.redraw()` bleiben verfügbar. Kameraoptionen sind `lateral`, `oblique`, `posterior`, `anterior` und `top`. `VIEW.setOpt("studio",false)` wechselt zur Illustration.
+- Weltachsen im Modell sind +x posterior, +y kranial und +z Patientenlinks. Längen in mm, interne Winkel im Bogenmaß. Im axialen Schnitt ist Patientenrechts links im Bild.
+
+### Weiterentwicklung
+
+Die Sichtbarkeitsdaten wurden auf der ursprünglichen Phong-Verfeinerung berechnet. Bei Änderungen an Wirbeln, Vertex-Reihenfolge oder Verfeinerung mit `node tools/bake-ao.js` neu erzeugen. Danach Landmarken, Achsen und Schraubenverläufe gesondert prüfen. Das Skript benötigt keine npm-Pakete. Die fertige Datei lädt keine Programme nach. Quellenlinks werden nur durch aktives Öffnen aufgerufen. Antworten und die letzten fünf Repositionsversuche bleiben im Speicher des aktuellen Tabs.
+
+Der Löser modelliert die nominalen T12- und L2-Sitze in der Sagittalebene. Die L1-Stützschraube und der Schwenkpunkt einer polyaxialen Tulpe sind vereinfachte Darstellungen. Es gibt keine dreidimensionale Kontakt-, Material- oder Spannungsanalyse. Schanz-Klemmen sind schematisch. Bewegungsmuster für die Klassifikation sind interpolierte Endzustände. Die grafisch getrennten Bänder haben keine gemessenen Versagenslasten.
diff --git a/START_HIER.md b/START_HIER.md
new file mode 100644
index 0000000..d741c97
--- /dev/null
+++ b/START_HIER.md
@@ -0,0 +1,51 @@
+# Thoracolumbar Trauma Lab 4.0.3
+
+**Direkt starten**  
+Die Datei `dist/S1_reduction/Thoracolumbar_Trauma_Lab_v4.0.3_offline.html` in einem Browser mit aktiviertem JavaScript und WebGL öffnen. Die HTML-Datei enthält das gesamte Programm. Auf Mobilgeräten die Datei herunterladen und im Browser öffnen. Dokumentvorschauen können die Skripte blockieren.
+
+## Erster Durchgang
+
+1. Im Ausgangsfall **A4** die Ansicht **Superior** wählen. Das blaue Hinterkantenfragment und die orangefarbenen zentralen Fragmente lassen sich antippen. Beim Drehen aus der kranialen Ansicht erscheinen die Nachbarsegmente wieder.
+2. Unter **Lateral** den Regler von **Intact** nach **Injured** bewegen. **Section** öffnet die 3D-Ansicht sagittal. Das separate Fenster **L1 section** lässt sich unabhängig axial und sagittal verschieben. Am Telefon ist es unter **Sections & metrics** erreichbar.
+3. **Guided demo** durchläuft die aktuelle Konstruktion. Am Telefon hat die Schaltfläche ein Play-Symbol in der Kopfzeile. Das zweite Play-Symbol am Modell steuert die Verletzungssequenz.
+4. Zum eigenen Vergleich im Standardfall **Plan the construct** und **Place implants** wählen. Den Stab vollständig einsetzen und die Distraktion verändern. Rechts unter den Zielwerten zeigt **A4 · indirect reduction** denselben Ausgangsfall mit zwei Varianten der Fragmentanbindung. Die modellierten Werte beziehen sich auf die indirekte Reposition vor weiteren Eingriffen.
+5. Über **Classify → Test yourself** neun Fälle bearbeiten. Morphologie, Neurologie, anhaltende Kompression und Modifikator werden zusammen ausgewertet. A3 und A4 können direkt nach der Antwort reponiert werden. **Return to classification round** in Classify oder Debrief führt zur selben Frage zurück.
+
+Im Viewer drehen durch Ziehen, zoomen mit Mausrad oder zwei Fingern, verschieben mit zwei Fingern oder Umschalt-Taste und Ziehen. Das Symbol mit den diagonalen Pfeilen vergrößert den Viewer. Escape schließt Dialoge und Vergrößerung. **Studio** wechselt zur Illustration. Der Fall und alle Einstellungen bleiben beim Stilwechsel erhalten.
+
+## Fachlicher Umfang
+
+Grundlage ist S1 v3.3.0 aus dem Paket vom 12. Dezember 2026. Das erwähnte S16-Modul lag dort nicht als Quellcode vor. Atlas, geometrische Beispiele und Fallprüfung wurden eigenständig entwickelt. Die Oberfläche bleibt entsprechend der Vorlage englisch.
+
+Der Atlas umfasst A0 bis A4, B1 bis B3 und C. Jede Vignette hat eine führende Morphologie. Die Auswahl bildet keine mehrsegmentalen Kombinationen oder vollständige Behandlungsentscheidung ab. Die Reduktionsmechanik ist auf A3 und A4 einschließlich der A4-Variante mit gestörter Anbindung an hinteren Anulus und PLL beschränkt. Der Fall mit gestörter Anbindung ist kein zusätzlicher Klassifikationstyp.
+
+Das Modell dient Unterricht und Diskussion. Es verwendet generische Anatomie, schematische Weichteile und relative Kräfte. Die Schnitte sind geometrische Modellansichten. Eine Aussage über individuelle Stabilität, neurologische Funktion, physiologische Gewebekräfte, Implantateignung oder Versagenswahrscheinlichkeit ist damit nicht möglich. Kein AO-Produkt.
+
+## Paketinhalt
+
+- `S1_reduction/README.md` erläutert Architektur und Schnittstellen.
+- `S1_reduction/CHANGELOG.md` dokumentiert die Änderungen gegenüber v3.3.0.
+- `docs/MODELLWERTE.md` trennt Literaturbefunde, Modellannahmen und Darstellung.
+- `docs/QA.md` enthält Tests, Messwerte und Grenzen.
+- `docs/OFFENE_FRAGEN.md` bündelt die ausstehenden fachlichen Entscheidungen.
+- `qa/` enthält reproduzierbare Rechen- und Browsertests.
+- `NOTICE.md` und `vendor/` enthalten Herkunft und Lizenzen.
+
+## Erneut bauen
+
+Im entpackten Hauptordner laufen diese Befehle mit Python 3 und Node.js. Für die Nutzung der fertigen HTML-Datei ist keine Installation nötig.
+
+```bash
+python build.py S1
+python build.py --check
+node qa/mechanics.js
+```
+
+Der Browser-Test benötigt zusätzlich Python Playwright mit Chromium. Optional zeigt die Umgebungsvariable `CHROMIUM_PATH` auf eine installierte Chromium-Datei. `SCREENSHOT_DIR` aktiviert die Bildausgabe des Tests.
+
+```bash
+python qa/browser.py
+python qa/timing.py
+```
+
+Für den Zeitvergleich kann der zweite Befehl als zusätzliches Argument die ursprüngliche S1-HTML-Datei erhalten. `tools/release.py` dient der Kennzeichnung einer neuen Version und erneuert den Sollwert im Manifest. Für die Prüfung des gelieferten Stands genügt `build.py --check` mit dem mitgelieferten Manifest.
diff --git a/docs/MODELLWERTE.md b/docs/MODELLWERTE.md
new file mode 100644
index 0000000..f87ac04
--- /dev/null
+++ b/docs/MODELLWERTE.md
@@ -0,0 +1,62 @@
+# Modellwerte und fachliche Einordnung
+
+Stand 4.0.3. Die Angaben kennzeichnen fachliche und numerische Parameter. Eine Literaturquelle belegt den angegebenen Befund, nicht automatisch die Übertragbarkeit auf den Simulator. Die Übernahme vorhandener Grenzen aus S1 v3.3.0 stellt keine klinische Empfehlung dar.
+
+## Fälle, Quiz und Geometrie
+
+| Größe | Wert und Funktion | Grundlage |
+|---|---|---|
+| Klassifikation | A0, A1, A2, A3, A4, B1, B2, B3, C. Neurologie N0 bis N4 und NX, Zusatzzeichen +, M1 und M2 | [Literature: Vaccaro 2013, PMID 23970107] und AO Spine Referenzmaterial |
+| Lehrfälle | 9 führende Muster. Pro Fall maximal ein Modifikator und eine gewertete Erstabgabe. Trefferquote = 100 × richtige / abgegebene Antworten. Kein Teilpunkt, keine neue Punktwertung für die Reposition | [Didactic assumption] |
+| Vignetten | A0 N0, A1 N1 M1, A2 N0 M2, A3 N2, A4 N3, B1 NX, B2 N3+, B3 N0 M2, C N4 | [Didactic assumption] frei gewählte Beispielkombinationen |
+| Bezugsmaße | D = 34,6 mm, H = 26,4 mm. Lokale Achsen x nach dorsal, y nach kranial, z nach Patientenlinks | [Didactic assumption] übernommene Referenzgeometrie des S1-Einzelmodells |
+| A0 | Trennfläche x − 34,6 + 0,1y. Verschiebung des Fortsatzes (+3,1 / −4 / +1,5) mm | [Didactic assumption] |
+| A1 | Ebene y − 0,62H − 0,55(x + D). Keilrotation 13°. Verschiebung des vorderen Fragments (−1,55 / −0,85 / 0) mm | [Didactic assumption] |
+| A2 | Ebene −x − 0,53D + 0,11z. Vorderer Anteil um 3,25 mm nach ventral verschoben | [Didactic assumption] |
+| B1 | Ebene y − 0,49H + 0,16x. 10° Drehung um x = −D, y = 0,49H. Zusätzliche Öffnung um 2,2 mm | [Didactic assumption] |
+| B2 | 16° um den vorderen Bezugspunkt x = −D. Vertikale Verschiebung 1,5 mm. Unterbrochene dorsale Bandgruppen | [Didactic assumption] |
+| B3 | −17° um den hinteren Bezugspunkt x = 0. Vertikale Verschiebung 0,9 mm. Ventrale Öffnung durch die Bandscheibe | [Didactic assumption] |
+| C | 4° Rotation und Translation des kranialen Blocks um (−16 / +4 / 0) mm. Beide Zuggurtungen unterbrochen | [Didactic assumption] |
+| Generierte Frakturränder | Überlagerte Sinus- und Kosinusanteile 0,47, 0,27 und 0,22 mm. Farbübergang 1,65 mm. Die genaue Oberflächenfunktion steht in `TLModel.split` und `plane` | [Didactic assumption] nur Darstellung |
+| A3/A4-Randfragmente | Anteriore und laterale Basisverschiebung von 3,0 und 2,4 mm auf 1,95 und 2,05 mm reduziert. Dorsal weiterhin 1,1 mm. Die sichtbare Verschiebung hängt zusätzlich von Fragment, Schwere und Reposition ab | [Didactic assumption] kein Eingriff in den berechneten Kanalwert |
+| Replay | 0 bis 100 %, 2,1 s. Interpolation 3t² − 2t³. Grafische Faser- und Bandscheibentrennung oberhalb 32 % der Sequenz | [Didactic assumption] Zeit und Trennzeitpunkt sind keine biomechanischen Kriterien |
+| Bandscheiben | 48 Umfangsabschnitte, 8 statt 5 Höhenringe. Mittlere Auftrennung in B3 und C. Relative Halböffnung 0,29 × ventrale Position bzw. 0,17 mit grafischer Variation um 0,021 | [Didactic assumption] |
+| Banddarstellung | 5 SSL-, 5 und 6 ISL-, je 7 Flavum- und 6 Kapselfasern pro Seite, 11 ALL- und 7 PLL-Stränge. Am Fragment 2 × 6 Anulus- und 8 PLL-Stränge. 10 Intervalle, 4 Seiten je Strang. Bündelbreiten 2,1 bis 7 mm. Radius bis 0,33 mm | [Didactic assumption] Abstraktion, keine anatomischen Faserzahlen |
+| L1-Schnitte | Axial ab 68 % der aktuellen Höhe, einstellbar bis 100 %, Mindestabstand 1 mm von der Referenzbasis. Sagittal ab Mittellinie, ±25 mm in Schritten von 0,5 mm. Für die Dura 0,00001 mm seitlicher Rechenversatz gegen doppelte Kanten | [Didactic assumption] schematische Konturen, keine CT-Segmentierung |
+
+## Mechanik
+
+| Größe | Wert und Funktion | Grundlage |
+|---|---|---|
+| Ausgangsdefekte | A3 18° + 2°, Höhe hinten 90 %, Versatz 5,5 mm. A4 20° + 6°, 80 %, 8 mm. A4 mit gestörter Anbindung 18° + 5°, 82 %, 8 mm | [Didactic assumption] unverändert aus S1 |
+| Stab | Feste Länge 108 mm, 17 mm kaudaler Überstand beim Cantilever, 64 mm Referenzspanne für den Eingabewinkel. 46 Segmente mit 47 Punkten, davon 6 + 34 + 6 Abschnitte. Kreisbogen im Sagittalprofil mit seitlicher Steigung, Schanz-Stab gerade | [Didactic assumption] vorhandene Maße, geänderte Berechnung |
+| Sitz und Endplatte | Monoaxial 90° in der Modellprojektion. T12 und L2 werden bis zu 120-mal statt pauschal 80-mal iteriert. Abbruch bei Winkelresiduum unter 10⁻¹² rad. Dämpfung 0,7. Die Vorderkantenhöhe bleibt zwischen 20 und 100 % der Referenz. Korrektur im Tangensraum gemäß den Endplattengewichten | [Didactic assumption] Rechenverfahren, keine Fertigungs- oder klinischen Toleranzen |
+| Kräfte | Relativer Eingang 0 bis 1. Weganteil ln(1 + 8F) / ln(9). Reine Positionierung multipliziert beide Ausgangswinkel mit 0,72 | [Didactic assumption] unverändert. Keine Kalibrierung in Newton |
+| Anschläge | 10° Lordose über zwei Segmente. Zusätzliche Bandscheibenöffnung 2,0 oder 3,2 mm. Vorherige Rundung von 3,2 auf 3 im Hilfetext korrigiert | [Didactic assumption] unverändert. Literaturanker für die Extension [Literature: Oxland 1992, PMID 1613631] |
+| Ligamentotaxis | 71 % als Modellobergrenze der indirekten Korrektur aus 1 − 9/31, gerundet. Der Literaturwert ist ein Gruppenbefund aus einem experimentellen Modell | [Literature: Zou 1993, PMID 8441934] und [Didactic assumption] für die Übertragung |
+| Indirekter A4-Vergleich | Gleiche Ausgangswinkel, Geometrie, Aufbau und normierte Kräfte. Erhaltene bzw. gestörte Anbindung schaltet den Höhenfaktor zwischen 1 und 0,5, den verbleibenden indirekten Effekt zwischen 100 und 12 % und den Öffnungsanschlag zwischen 2 und 3,2 mm um. Rekonstruktion und Impaktion sind ausgeschaltet | [Didactic assumption] gemeinsamer Zweig für Anulus und PLL, keine isolierte Effektgröße für das PLL |
+| Einfluss der Länge | Exponent 0,85 auf den erreichten posterioren Längenausgleich. Winkelbeitrag 20 %. Ohne Längengewinn entsteht durch Lordosierung allein keine indirekte Korrektur | [Didactic assumption] unverändert |
+| PLL-Marker | 35 % Kanalverlegung. Im Kern als beschreibendes Signal `pllActs` hinterlegt, ohne separaten Sprung der Korrekturkurve | [Literature: Harrington 1993, PMID 8516696] Versuchsbeobachtung |
+| Direkte Reposition | Ausgangswert bei reiner Laminektomie von 4 auf 0 % geändert. Die direkte Korrektur ist 0,96 × Impaktionsanteil. Es zählt die größere aus direkter und indirekter Korrektur. Das Maximum von 96 % ist unverändert | [Didactic assumption] |
+| Zielkorridore | Kyphose ±5°, Höhe vorne ≥90 %, Höhe hinten ≥95 %, sagittaler Kanal ≥85 %. Kanal in Prozent = 100 × (1 − Versatz / 16,9 mm). Nach Entfernung des Körpers ist der Versatz null. Die Höhen zeigen weiterhin den Repositionszustand vor Ersatz | [Didactic assumption] unverändert |
+| Load Sharing | 3 bis 9 Punkte. Zwei Komponenten aus dem Preset, dritte aus der Korrektur. Bestehende Modellhinweise ab 7 Punkten bzw. einer relativen Defekthöhe über 0,22. Die Farbgebung ist keine Indikation | [Literature: McCormack 1994, PMID 7973969] und [Didactic assumption] für die vereinfachte Zuordnung in S1. Einschränkungen nach [Literature: Stam 2020, PMID 32435570] |
+
+## Darstellung und Numerik
+
+| Größe | Wert und Funktion | Grundlage |
+|---|---|---|
+| Vorberechnete Verschattung | Raster 192 × 122 × 160 bei 1,85 Abtastpunkten/mm. 104 Richtungen über die Einheitskugel, positive Kosinusgewichte. Startversatz 0,72 mm. Erste Probe 0,38 mm, Schritte 0,39 mm, Reichweite 19 mm, Abschwächung über 23 mm, Exponent 1,6 | [Didactic assumption] ausschließlich Lichtberechnung |
+| Rendering | Studio mit ACES, Belichtung 0,89. Illustration linear, Belichtung 1. Schattenkarte 1536 × 1536 statt 2048 × 2048. Pixeldichte auf 2 begrenzt. Keine bildschirmfüllenden Nachbearbeitungspässe | [Didactic assumption] |
+| Kamera | 5 Ausgangsansichten. Kraniale Isolation oberhalb 1,41 rad Elevation, Startzoom 1,43. Zoombereich 0,6 bis 5. Taste verändert Zoom um Faktor 1,26. Bildintervall für weiche Übergänge auf 0,18 s begrenzt | [Didactic assumption] |
+| Bedienelemente | Materialumschaltung, direkte Auswahl bis 5 CSS-Pixel Bewegung, kompakte Darstellung bis 760 Pixel. Bildschirmbreiten beeinflussen ausschließlich die Anordnung | [Didactic assumption] |
+
+Die vollständigen Transformationsfunktionen, Linkziele und Quellen stehen im Quellcode und in **About**. Die zusätzlichen Modellbeispiele sind weder aus Patientenverläufen geschätzt noch anhand klinischer Ergebnisse trainiert.
+
+## Primärquellen und Klassifikation
+
+- [Vaccaro et al. 2013, PMID 23970107](https://pubmed.ncbi.nlm.nih.gov/23970107/)
+- [AO Surgery Reference zur thorakolumbalen Klassifikation](https://surgeryreference.aofoundation.org/spine/trauma/thoracolumbar/further-reading/rationale-for-fracture-classification-a0-a1-a2-a3-a4-b1-b2-b3-c)
+- [AO Spine Classification Systems](https://www.aofoundation.org/spine/clinical-library-and-tools/aospine-classification-systems)
+- [Harrington et al. 1993, PMID 8516696](https://pubmed.ncbi.nlm.nih.gov/8516696/)
+- [Zou et al. 1993, PMID 8441934](https://pubmed.ncbi.nlm.nih.gov/8441934/)
+- [Stam et al. 2020, PMID 32435570](https://pubmed.ncbi.nlm.nih.gov/32435570/)
diff --git a/docs/OFFENE_FRAGEN.md b/docs/OFFENE_FRAGEN.md
new file mode 100644
index 0000000..bfde077
--- /dev/null
+++ b/docs/OFFENE_FRAGEN.md
@@ -0,0 +1,15 @@
+# Offene fachliche Entscheidungen
+
+Der Simulator ist mit den vorhandenen S1-Zielkorridoren direkt nutzbar. Folgende Punkte bleiben für eine spätere fachliche Freigabe offen.
+
+| Frage | Aktueller Stand |
+|---|---|
+| Soll Studio oder Illustration beim Start erscheinen? | Studio ist als Vorschau voreingestellt. Im laufenden Fall sind beide Darstellungen verfügbar. |
+| Soll A4 trotz optimaler indirekter Reposition das Kanalziel bewusst verfehlen? | Die Hinterkante bleibt bei 8 mm Ausgangsversatz. Bei 71 % Modellobergrenze und 16,9 mm Referenz ergeben sich maximal 86,27 % sagittale Kanalweite. Bei 9 mm wären es 84,56 %. |
+| Soll eine vorangegangene Lordosierung die nachfolgende Distraktion abschwächen? | Die Reihenfolge beeinflusst die Modellantwort bisher nicht. Die Literatur liefert einen mechanistischen Hinweis, aber keinen direkt auf die normierte Eingabe übertragbaren Koeffizienten. |
+| Welche Zielkorridore sollen im Kurs gelten? | ±5° Kyphose, mindestens 90 % anteriore und 95 % posteriore Höhe sowie 85 % sagittale Kanalweite bleiben didaktische Vorgaben. |
+| Sollen Anulus und PLL getrennt untersucht werden? | Die Gegenüberstellung verwendet das vorhandene gemeinsame Modell. Eine getrennte Gewichtung würde zusätzliche Annahmen voraussetzen. |
+| Sollen B- und C-Verletzungen einschließlich gekoppelter A-Morphologien reponierbar werden? | Im Atlas ist jeweils ein dominantes Muster abgebildet. Für erweiterte Repositionsfälle fehlen fallspezifische Kontakt-, Translations-, Rotations- und Stabilitätsmodelle. |
+| Wie sollen klinische Fälle bewertet werden? | Der Test zählt korrekte vollständige Fallantworten. Die Reposition wird anhand einzelner Messwerte und des separaten Load-Sharing-Werts besprochen. Es wurden keine zusätzlichen Gewichte für eine Gesamtpunktzahl erfunden. |
+
+Vor einem Kurseinsatz bleiben ein fachlicher Durchgang der neun Mustervignetten und ein Test auf dem vorgesehenen Endgerät sinnvoll. Bei jedem Fall sind das gezeigte Muster und die Angaben zum neurologischen Befund voneinander unabhängig zu prüfen.
diff --git a/docs/QA.md b/docs/QA.md
new file mode 100644
index 0000000..810bb14
--- /dev/null
+++ b/docs/QA.md
@@ -0,0 +1,53 @@
+# Prüfbericht für Thoracolumbar Trauma Lab 4.0.3
+
+**Prüfstand 12. Dezember 2026**  
+Chromium 138.0.7204.0 unter Linux mit SwiftShader. Der Test öffnete die HTML-Datei über einen lokalen Dateipfad mit deaktivierter Netzwerkverbindung. Die Screenshots unter `screenshots/` sind Originalaufnahmen dieses Durchlaufs.
+
+## Ergebnis
+
+| Prüfung | Beobachtung |
+|---|---|
+| Ausgangspaket | Der unveränderte Builder aller fünf Simulatoren meldete vor der Bearbeitung CHECK OK. |
+| Neues Einzelprojekt | Syntaxprüfung aller JavaScript-Dateien und vollständiger Build erfolgreich. Web- und Offline-Fassung stimmen byteweise überein. Das neue Manifest bezieht sich ausschließlich auf v4.0.3. |
+| Dateigröße | Ursprünglich 1.582.581 Bytes. Neue Einzeldatei 1.749.753 Bytes. Die zusätzlichen 167.172 Bytes entfallen insbesondere auf die eingebettete Sichtbarkeit, den Atlas und die neue Interaktion. |
+| Offlinebetrieb | Keine externen HTTP- oder HTTPS-Anfragen, keine JavaScript- oder WebGL-Fehler, kein sichtbarer Fehlerbalken. |
+| Programmlogik | Alle neun Muster und die zusätzliche A4-Variante geöffnet. Reposition anderer Muster gesperrt. Replay, Strukturabfrage, Schnittwechsel, Ansicht von kranial, Röntgentransparenz, Vergrößerung und Stilwechsel erfolgreich. |
+| Klassifikation | Der unabhängige Antwortschlüssel traf 9/9 Fälle. Ein kompletter Durchgang mit falscher Morphologie erzielte 0/9. Zusätzliche Abgabeversuche änderten den Stand nicht. A3 und A4 ließen sich in die Reposition und zurück zum Quiz übertragen. |
+| Reposition | Stab, Cantilever mit offener und verriegelter polyaxialer Kopplung sowie Schanz-Pins durchgespielt. Laminektomie ohne Impaktion beließ den Versatz unverändert. Volle Impaktion und die Korporektomie änderten ihn wie vorgesehen. |
+| Standarddemo A4 | Schritt 4 im nullbasierten API, entsprechend Debrief. 3,85° Lordose, vordere Höhe 100 %, hintere Höhe 99,54 %, Kanal 100 % nach Korporektomie und expandiertem Ersatz. Alle vier Modellziele erreicht. Keine Warnung im Endzustand. Die Anwendung berechnet für die Reposition keinen separaten 100-Punkte-Score. |
+| Direkter A4-Vergleich | Beim Test mit eingesetztem 4°-Stab, parallelen monoaxialen Endschrauben und 55 % relativer Distraktionskraft wurden mit Anbindung 2,55 mm und 84,91 %, bei gestörter Anbindung 7,70 mm und 54,44 % berechnet. In der Anzeige erscheint der erste Kanalwert als 84,9 % und verfehlt das 85-%-Ziel. Das sind Ausgaben des Lehrmodells. |
+| Layout | Getestet bei 1366 × 820, 1180 × 820, 1024 × 768, 820 × 1180, 390 × 844, 360 × 710 und 320 × 620 CSS-Pixeln. Kein horizontaler Überlauf der Hauptbereiche im Test. Am Telefon auch Fallwechsel, Schnittbilder und Implantatplatzierung geprüft. |
+| Reproduzierbarkeit | Neu berechnete Verschattungsdaten waren bytegleich mit den ausgelieferten Daten. |
+
+## Numerik
+
+`node qa/mechanics.js` prüft 14.262 Kombinationen der beiden Lagerungen, drei Verletzungsvarianten, Trajektorien, Kopftypen, Stabkonturen und Kräfte. Darunter waren 5.665 vollständig eingesetzte Stabkonfigurationen, 2.375 Zustände mit mechanischem Anschlag und 756 offene kraniale polyaxiale Konfigurationen. In 621 zusätzlichen Paarvergleichen wurde die Laminektomie ohne Impaktion überprüft.
+
+| Prüfgröße | Gemessenes Maximum |
+|---|---|
+| Numerische Abweichung der rücktransformierten T12-/L2-Schraubenpunkte | 2,25 × 10⁻¹⁴ mm |
+| Abweichung der analytischen Stablänge von 108 mm | 1,42 × 10⁻¹⁴ mm |
+| Abstand zwischen berechnetem Stab und nominalem T12-/L2-Sitz bei eingesetztem Stab | 6,35 × 10⁻¹¹ mm |
+| Winkelabweichung im sagittalen Kopplungsmodell | 4,38 × 10⁻¹¹ Grad |
+| Verletzung der Toleranzen für Sitz oder Winkel | 0 Fälle |
+| Ungültige numerische Ergebnisse in den geprüften Größen | 0 Fälle |
+
+Sechs Auffälligkeiten im ersten Parametersweep wurden auf die Höhenbegrenzung bei nahezu parallelen Endplatten zurückgeführt. Der finale Test verwendet die korrigierte Tangentenberechnung. Abweichungen im Bereich der Gleitkommarundung geben die numerische Konsistenz des Rechenkerns an. Sie belegen keine entsprechende anatomische Genauigkeit. Weder der reale Kugelkopfkontakt noch eine patientenspezifische L1-Schraubenbahn wurden geprüft.
+
+## Bildzeiten
+
+Referenz ist jeweils die laterale A4-Ansicht im gleichen Browserfenster bei 1366 × 820 und Pixeldichte 1. Die neue Werkzeugleiste und der Replay-Regler verändern die nutzbare Canvas-Größe. Nach drei Aufwärmbildern wurden zwölf erzwungene Zeichenvorgänge und acht Kamerabewegungen mit synchronisierendem Auslesen eines Pixels gemessen. Die Werte sind Mediane eines Durchlaufs. Die Anatomiespalte enthält den Mittelwert des gemeinsamen Teiltests für Wirbel, Bandscheiben, Bänder und Dura über 20 Wiederholungen, ohne die neu hinzugekommenen Faserbündel und Schnitte.
+
+| Fassung | Canvas | Zeichenaufrufe | Dreiecke | Bild erzwungen | Kamera bewegt | Anatomie |
+|---|---|---:|---:|---:|---:|---:|
+| S1 v3.3.0 | 648 × 704 | 32 | 236.345 | 171,60 ms | 196,90 ms | 3,70 ms |
+| v4.0.3 Studio | 668 × 531 | 20 | 158.934 | 367,35 ms | 336,90 ms | 4,21 ms |
+| v4.0.3 Illustration | 668 × 531 | 33 | 258.329 | 179,65 ms | 192,95 ms | 3,87 ms |
+
+Im Ruhezustand erzeugte keine Variante in 1,1 Sekunden ein zusätzliches WebGL-Bild. Die aufwendigeren Oberflächen und Reflexionen machen Studio in dieser Softwareumgebung deutlich langsamer. Ein Klick auf **Studio** schaltet zur Illustration. Der Test unter Software-Rendering erlaubt keine belastbare Aussage zur Bildrate auf einem iPad oder einem Rechner mit Grafikbeschleunigung.
+
+## Grenzen und Wiederholung
+
+Safari, ein physisches iPad, eine echte GPU, native Touchgesten auf Hardware und eine klinische oder biomechanische Validierung wurden nicht getestet. Der Browserdurchlauf prüft die Benutzeroberfläche und mathematische Konsistenz. Ein Diagnose- oder Behandlungsergebnis lässt sich daraus nicht ableiten.
+
+Die Skripte und Rohdaten liegen unter `qa/`. Die Bedienung ist in `START_HIER.md` erläutert. In der fertigen HTML-Datei sind weder Playwright noch die Tests enthalten.
diff --git a/qa/browser-results.txt b/qa/browser-results.txt
new file mode 100644
index 0000000..60e9076
--- /dev/null
+++ b/qa/browser-results.txt
@@ -0,0 +1,10 @@
+Chromium 138.0.7204.0 version 4.0.3 boot ms 881.9000000003725
+Inspection L1 · internal fracture surface
+Superior ['Central endplate', 'No direct ligament attachment. In this model, the fragment stays impacted during distraction.']
+Atlas pass
+Quiz {'correct': 9, 'answered': 9, 'total': 9, 'percent': 100}
+Quiz {'correct': 0, 'answered': 9, 'total': 9, 'percent': 0}
+Matched A4 [[84.90781214456678, 2.5505797475682153], [54.43702114624783, 7.700143426284115]]
+Constructs pass
+Demo {'kyph': -3.8462840295500826, 'ha': 100, 'hp': 99.53945796212182, 'canal': 100, 'supported': True, 'lsc': 9}
+UI PASS, 0 browser errors, 0 network requests
diff --git a/qa/browser.py b/qa/browser.py
new file mode 100644
index 0000000..21e1927
--- /dev/null
+++ b/qa/browser.py
@@ -0,0 +1,159 @@
+"""Reproducible S1 offline UI tests, Playwright with Chromium SwiftShader.
+Optional env variables: CHROMIUM_PATH and SCREENSHOT_DIR. No server needed.
+"""
+from pathlib import Path
+from playwright.sync_api import sync_playwright
+import os,json,shutil,time
+root=Path(__file__).resolve().parents[1]
+spec=json.loads((root/'manifest.json').read_text())['simulators']['S1']
+artifact=(root/'dist'/spec['dir']/(spec['file']+'_offline.html')).resolve()
+capture=os.environ.get('SCREENSHOT_DIR')
+def shot(page,name):
+    if capture:
+        target=Path(capture);target.mkdir(exist_ok=True,parents=True)
+        page.screenshot(path=str(target/(name+'.png')))
+def test(b):
+    errors=[];external=[]
+    t=b.new_page(viewport={'width':1366,'height':820},device_scale_factor=1,offline=True)
+    t.on('pageerror',lambda e: errors.append(str(e)))
+    t.on('console',lambda m: errors.append(m.text[:300]) if m.type in ('error','warning') and 'ReadPixels' not in m.text else None)
+    t.on('request',lambda r:external.append(r.url[:100]) if r.url.startswith(('http:','https:')) else None)
+    t.goto(artifact.as_uri());t.evaluate('document.fonts.ready')
+    t.emulate_media(reduced_motion='reduce')
+    ev=t.evaluate
+    def step(code=''):
+        ev('''async()=>{'''+code+''';await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r())))}''')
+        assert not errors,errors[:3]
+    def click(q):
+        t.locator(q).first.click(timeout=10000)
+    def check_layout():
+        over=ev("""()=>['body','.top','.main','#stage','.layers','.viewbar','#steps','#panel','#sidewrap'].filter(n=>{const x=document.querySelector(n);return x.scrollWidth-x.clientWidth>2})""")
+        assert not over,over
+    step()
+    assert ev('window.__VERSION')==spec['version']
+    assert ev('window.__diag.errors===0&&document.getElementById("errbar").hidden')
+    assert ev('APP.result().M.kyph0===26&&APP.result().retro===8')
+    check_layout();shot(t,'desktop')
+    print('Chromium',b.version,'version',spec['version'],'boot ms',ev('__bootMs'),flush=True)
+    gl=t.locator('#gl').bounding_box();t.mouse.click(gl['x']+gl['width']*.4,gl['y']+gl['height']*.5)
+    assert ev('!document.querySelector("#probeInfo").hidden'),ev('APP.test.pick(.4,.5)')
+    print('Inspection',ev("document.getElementById('probeText').textContent"))
+    shot(t,'inspect')
+    click('#dismissProbe');click('#btnAbout');assert t.locator('#about').is_visible();t.keyboard.press('Escape')
+    click('[data-training=guide]');assert t.locator('#guide').is_visible();t.keyboard.press('Escape')
+    click('[data-view=top]');step();assert ev('!document.getElementById("isolated").hidden')
+    shot(t,'top')
+    print('Superior',ev('APP.test.pick(.5,.42)'),flush=True)
+    click('[data-view=lateral]');click('#look');step();assert not ev('VIEW.opt.studio')
+    shot(t,'illustration')
+    click('#look');step();assert ev('VIEW.opt.studio')
+    for i in [0,.5,1]:
+        step(f'APP.test.phase({i})')
+        m=ev('Array.from(document.querySelectorAll(".m-v"),x=>x.textContent)')
+        assert m[0]==str(int(i*26))+'°'
+        if i==0:assert m[1:]==['100%']*3
+        assert ev('APP.test.trace().edges>0')
+    step('document.getElementById("replay").click()')
+    t.wait_for_function('document.getElementById("phase").value==="100"&&APP.state().phase===1',timeout=20000)
+    for id in ['a0','a1','a2','b1','b2','b3','c','a3','a4','pll']:
+        step('APP.test.choose("'+id+'")')
+        assert ev('APP.state().pattern')==id
+        if id not in ['a3','a4','pll']:
+            step('APP.go("place")')
+            assert ev('APP.state().step===0&&APP.result().classificationOnly&&!APP.result().M')
+        assert ev('APP.test.trace().edges>0&&VIEW.dbg().fibres.geometry.drawRange.count>0')
+        assert ev('''()=>{let x=VIEW.dbg(),a=x.verts[2].body.geometry.attributes.position.array;return a.every(Number.isFinite)&&x.discs.every(d=>d.m.geometry.attributes.position.array.every(Number.isFinite))}''')
+        if id in ['a4','a3','a1','b1','b2','b3','c']:shot(t,id)
+    print('Atlas pass',flush=True)
+    click('[data-slice=sagittal]');step();assert ev('APP.test.trace().plane==="sagittal"&&APP.test.trace().edges>0')
+    click('[data-opt=section]');step();shot(t,'section');click('[data-opt=section]')
+    click('[data-opt=xray]');step();shot(t,'xray');click('[data-opt=xray]')
+    for flag in ['lig','frags','labels']:
+        step('document.querySelector("[data-opt='+flag+']").click()')
+        assert not ev('VIEW.opt.'+flag)
+        click('[data-opt='+flag+']')
+    click('[data-slice=axial]')
+    # Expected keys are independent of the case atlas source.
+    keys={'a0':('N0','–',False),'a1':('N1','M1',False),'a2':('N0','M2',False),'a3':('N2','–',False),
+          'a4':('N3','–',False),'b1':('NX','–',False),'b2':('N3','–',True),'b3':('N0','M2',False),'c':('N4','–',False)}
+    def answer(id,wrong):
+        n,m,plus=keys[id];pick=('c' if id!='c' else 'b2') if wrong else id
+        assert ev('document.querySelector("#submitCode").disabled&&APP.test.pick(.4,.5)===null')
+        ev("""([pick,n,m,plus])=>{document.querySelector('[data-id='+pick+']').click();
+           for(let [selector,value] of [['#qn',n],['#qm',m]]){let box=document.querySelector(selector);box.value=value;box.dispatchEvent(new Event('change',{bubbles:true}))}
+           if(plus)document.getElementById('qPlus').click();
+           document.getElementById('submitCode').click();APP.test.submit()}""",[pick,n,m,plus])
+    for wrong in [False,True]:
+        click('[data-training=restart]' if wrong else '[data-training=challenge]');deck=ev('APP.test.quiz().deck')
+        assert set(deck)==set(keys)
+        for i,id in enumerate(deck):
+            assert ev('APP.state().pattern')==id
+            answer(id,wrong);assert ev('APP.test.score().answered')==i+1
+            if not wrong and id in ('a3','a4'):
+                step("document.querySelector('[data-training=transfer]').click()")
+                assert ev("APP.state().step===1") and ev('APP.state().pattern')==id
+                step("APP.go('place');APP.range('seat',100);APP.range('FD',55);APP.go(3);APP.go(4)")
+                assert ev('APP.state().step===4')
+                step("document.querySelector('[data-training=resume]').click()")
+                assert ev('APP.test.quiz().i')==i and ev('APP.test.score().answered')==i+1
+            ev("document.querySelector('[data-training=next]').click()")
+        step();result=ev("APP.test.score()");print("Quiz",result,flush=True)
+        assert result=={'answered':9,'total':9,'percent':0 if wrong else 100,'correct':0 if wrong else 9}
+        assert ev('APP.test.quiz().review')
+        shot(t,'missed' if wrong else 'perfect')
+    click('[data-review=a4]');step();assert ev('!APP.test.quiz()&&APP.state().pattern==="a4"')
+    for tech in (0,1,2):
+        step(f"APP.go(1);APP.set('tech',{tech});APP.go('place')")
+        if tech==1:
+            step("APP.set('types.cran','poly');APP.go('place');APP.range('A',16)")
+            assert ev("APP.result().o.free&&Math.abs(APP.result().M.kyph-26)<1e-6")
+            step("APP.set('lockC',true);APP.range('cseat',100)")
+        if tech==0: step("APP.range('seat',100)")
+        if tech==2: step("APP.set('cwash',true);APP.range('FJ',25);APP.set('nuts',true)")
+        step("APP.range('FD',55)")
+        assert ev('APP.test.matched()[0].M.kyph0===APP.test.matched()[1].M.kyph0')
+        assert ev('APP.test.matched()[0].retro===APP.result().retro')
+        if tech==0:
+            assert ev('APP.test.matched()[1].retro>APP.result().retro')
+            print('Matched A4',ev('APP.test.matched().map(r=>[r.M.canal,r.retro])'),flush=True)
+        step('document.querySelector(".match").scrollIntoView({block:"center"})')
+        shot(t,'strategy'+str(tech))
+        step("APP.go(3)")
+        old=ev('APP.result().retro');step("APP.set('lam',true)");assert ev('APP.result().retro')==old
+        step("APP.range('V',100)");assert ev('APP.result().retro')<old
+        step("APP.set('ventral',true);APP.range('E',100);APP.go(4)")
+        assert ev('APP.result().M.supported&&APP.result().retro===0')
+        check_layout()
+    print('Constructs pass',flush=True)
+    step("APP.test.choose('a4');document.getElementById('btnReset').click()")
+    click('#btnDemo')
+    t.wait_for_function('!APP.test.running()',timeout=110000)
+    assert ev('APP.state().step===4&&APP.result().M.supported&&APP.result().W.every(w=>w.level!=="warn"&&w.level!=="bad")')
+    m=ev('APP.result().M')
+    assert abs(m['kyph'])<=5 and m['ha']>=90 and m['hp']>=95 and m['canal']>=85
+    print('Demo', {k:m[k] for k in ['kyph','ha','hp','canal','supported','lsc']}, flush=True)
+    shot(t,'demo')
+    step("document.getElementById('btnReset').click()")
+    for w,h in [(1180,820),(1024,768),(820,1180),(390,844),(360,710),(320,620)]:
+        t.set_viewport_size({'width':w,'height':h});step();check_layout()
+        if w in [390,1024,820]:shot(t,'screen'+str(w))
+    t.set_viewport_size({'width':390,'height':844});step()
+    click('[data-pane=data]');click('[data-slice=sagittal]');step()
+    assert ev('APP.test.trace().plane==="sagittal"')
+    shot(t,'mobile-sagittal')
+    click('[data-pane=case]');click('[data-id=a3]');assert ev('APP.state().pattern==="a3"')
+    click('#panel [data-go="1"]');step();click('#panel [data-go=place]');step()
+    assert ev('APP.state().step===2')
+    click('[data-zoom=full]');step();assert ev("document.body.classList.contains('expanded')")
+    t.keyboard.press('Escape');step();assert not ev("document.body.classList.contains('expanded')")
+    check_layout();shot(t,'mobile-reduction')
+    assert not errors and not external,(errors,external)
+    assert ev('__diag.errors===0&&document.getElementById("errbar").hidden')
+    print('UI PASS, 0 browser errors, 0 network requests',flush=True)
+    t.close()
+if __name__=='__main__':
+    with sync_playwright() as p:
+        chrome=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium') or p.chromium.executable_path
+        b=p.chromium.launch(executable_path=chrome,headless=True,args=['--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-background-networking'])
+        try:test(b)
+        finally:b.close()
diff --git a/qa/mechanics-results.json b/qa/mechanics-results.json
new file mode 100644
index 0000000..b8b948b
--- /dev/null
+++ b/qa/mechanics-results.json
@@ -0,0 +1,15 @@
+{
+  "count": 14262,
+  "seats": 5665,
+  "stops": 2375,
+  "angular": 4.381532129184141e-11,
+  "drift": 2.2469334198890888e-14,
+  "gap": 6.345281456975316e-11,
+  "lengthError": 1.4210854715202004e-14,
+  "minTail": 5.535221835506072,
+  "maxK": 26.000000000000057,
+  "minK": -10.000000057288942,
+  "poly": 756,
+  "lam": 621,
+  "missing": 0
+}
diff --git a/qa/mechanics.js b/qa/mechanics.js
new file mode 100644
index 0000000..e67056e
--- /dev/null
+++ b/qa/mechanics.js
@@ -0,0 +1,63 @@
+/* Regression of the kinematic model. No browser, libraries or patient data needed. */
+const M = require('../S1_reduction/src/js/mech.js'), assert=require('node:assert/strict');
+let count=0,seats=0,stops=0,angular=0,drift=0,gap=0,lengthError=0,minTail=Infinity,maxK=-90,minK=90,poly=0,lam=0,missing=0;
+function z(l){const p=M.AN.ped[l];return p.z+Math.tan(p.conv*M.DEG)*(M.AN.xHead[l]-p.x);}
+function evaluate(s){
+ const r=M.evaluate(s),q=r.q,o=r.o,K=r.M.kyph,P=M.pose(q,r.cfg);
+ count++;
+ assert(Object.values(q).every(Number.isFinite));
+ assert([K,r.retro,o.glide,r.M.hp,r.M.ha,r.M.canal,r.M.lsc,o.distr,o.overDistr,P.Lc].every(Number.isFinite));
+ assert(r.M.lsc===r.M.lscParts.reduce((a,b)=>a+b));
+ assert(r.M.canal>=0&&r.M.canal<=100&&r.M.ha>=19.99999&&r.M.ha<=100);
+ assert(o.overDistr<=(r.inj.pll?M.TISS.over:M.TISS.overTorn)+1e-6);
+ maxK=Math.max(maxK,K);minK=Math.min(minK,K);if(o.blocked)stops++;
+ for(const l of ['c','k']){
+  const a=l==='c'?q.thc:-q.thk,origin=l==='c'?P.Qc:P.Ok,sc=M.screwLocal(l,r.cfg['k'+l]);
+  for(const key of ['head','entry','tip']){
+   const p=P[key+l.toUpperCase()],p0=M.rot({x:p.x-origin.x,y:p.y-origin.y},-a);
+   drift=Math.max(drift,Math.hypot(p0.x-sc[key].x,p0.y-sc[key].y));
+  }
+ }
+ if(s.tech<2){
+  let tau=s.tech===1?(o.omegaC!=null?P.sigC-o.omegaC:P.chi-M.halfArc(r.k,P.Lc)+s.A*M.DEG):null;
+  const path=M.rodPath(P,r.k,z('c'),z('k'),tau,s.tech===0?o.rodOut*50:0);
+  assert(path.pts.every(p=>Number.isFinite(p.x+p.y+p.z)));
+  lengthError=Math.max(lengthError,Math.abs(path.length-108));
+  minTail=Math.min(minTail,path.overhangC,path.overhangK);
+  if(o.seated){
+   seats++;
+   const a=path.at(0),b=path.at(path.span),w=M.couplingAt(q,r.k,r.cfg);
+   const dg=Math.max(Math.hypot(a.x-P.headC.x,a.y-P.headC.y,a.z-z('c')),Math.hypot(b.x-P.headK.x,b.y-P.headK.y,b.z-z('k')));
+   const residual=Math.max(s.types.cran==='mono'?Math.abs(w.c-Math.PI/2):s.tech===1?Math.abs(M.wrap(w.c-o.omegaC)):0,s.types.caud==='mono'?Math.abs(w.k-Math.PI/2):0)/M.DEG;
+   if(dg>.009||residual>.01){if(missing<2)console.log('residual',s,dg,residual,q);missing++;}
+   gap=Math.max(gap,dg);angular=Math.max(angular,residual);
+  }
+  if(s.tech===1&&s.types.cran==='poly'&&!s.lockC){
+   assert(Math.abs(K-r.M.kyphStart)<1e-9);assert(!o.seated);poly++;
+  }
+ }
+ if(count%23===1){
+  const l=M.evaluate({...s,lam:true,V:0});
+  assert.equal(l.retro,r.retro);lam++;
+  assert.equal(M.evaluate({...s,lam:true,V:1}).retro,r.inj.r0*(1-.96));
+  if(s.injury!=='a3')assert.equal(M.evaluate({...s,ventral:true,E:1}).retro,0);
+ }
+ return r;
+}
+const init={step:2,postural:false,tech:0,traj:'par',rod:'pre',contour:4,types:{cran:'mono',idx:'poly',caud:'mono'},placed:true,seat:1,FD:0,cseat:1,A:0,lockC:false,FJ:0,cwash:false,nuts:false,lam:false,V:0,ventral:false,E:0};
+for(const injury of ['a3','a4','pll'])for(const postural of [true,false]){
+ const base={...init,injury,postural};
+ for(const traj of ['par','con','div'])for(const cran of ['mono','poly'])for(const caud of ['mono','poly'])for(const tech of [0,1]){
+  const p={...base,tech,traj,types:{cran,caud,idx:'poly'},lockC:tech===1};
+  for(const contour of [0,4,5,10,20])for(const FD of [0,.5,1])for(const A of (tech===1&&cran==='poly'?[0,5,15,20,30]:[0]))evaluate({...p,contour,FD,A,idxScrew:true});
+  for(let n=0;n<=100;n+=5)evaluate({...p,seat:n/100,cseat:n/100,rod:'str',A:17,lockC:false});
+  if(tech===1&&cran==='poly')for(let A=0;A<=30;A++)evaluate({...p,contour:5,A,FD:1});
+  if(tech===0)for(let contour=0;contour<=20;contour++)evaluate({...p,contour,FD:1});
+ }
+ for(const cwash of [true,false])for(const nuts of [true,false])for(const FD of [0,.5,1])for(let n=0;n<=100;n+=2)evaluate({...base,tech:2,cwash,nuts,FJ:n/100,FD});
+ for(let n=0;n<=100;n++)evaluate({...base,FD:n/100});
+ let q0=evaluate(base),q1=evaluate({...base,FD:.6});
+ assert.equal(q0.retro,q0.inj.r0);assert(q1.retro<=q0.retro);
+}
+console.log(JSON.stringify({count,seats,stops,angular,drift,gap,lengthError,minTail,maxK,minK,poly,lam,missing},null,2));
+assert(gap<.01&&angular<.01&&minTail>0&&drift<1e-10&&lengthError<1e-10&&minK>=-M.TISS.lord-1e-5);
diff --git a/qa/timing-results.txt b/qa/timing-results.txt
new file mode 100644
index 0000000..42f98d6
--- /dev/null
+++ b/qa/timing-results.txt
@@ -0,0 +1,3 @@
+Baseline {"idle": 0, "tris": 236345, "draws": 32, "forced": [150.7, 192.6, 162.7, 162.5, 172.9, 174.4, 158, 159.5, 172.1, 171.1, 182.3, 196], "orbit": [209.7, 217.4, 236, 197.9, 192.3, 195.9, 177, 188.4], "anatomy": 3.7, "boot": 457.90000000037253, "view": [648, 704], "errors": 0, "forcedMedian": 171.6, "orbitMedian": 196.9}
+Studio {"idle": 0, "tris": 158934, "draws": 20, "forced": [380.7, 402.1, 424.8, 378.6, 377.7, 347, 371.1, 363.6, 336.8, 327.8, 304.4, 303.3], "orbit": [341.6, 328.3, 314.5, 332.2, 354.8, 344.8, 302.9, 344.4], "anatomy": 4.21, "boot": 510.89999999990687, "view": [668, 531], "errors": 0, "forcedMedian": 367.35, "orbitMedian": 336.9}
+Illustration {"idle": 0, "tris": 258329, "draws": 33, "forced": [159.5, 198.8, 163.1, 181.3, 165.6, 167.1, 201.2, 178, 198.8, 208.3, 175.2, 184.9], "orbit": [198.3, 201.4, 198.2, 189.7, 191.9, 189.1, 193.6, 192.3], "anatomy": 3.87, "boot": 404.6999999997206, "view": [668, 531], "errors": 0, "forcedMedian": 179.65, "orbitMedian": 192.95}
diff --git a/qa/timing.py b/qa/timing.py
new file mode 100644
index 0000000..f0f74fe
--- /dev/null
+++ b/qa/timing.py
@@ -0,0 +1,44 @@
+"""Benchmark real file URLs under Chromium. Pass original S1 as the optional first argument."""
+from pathlib import Path
+import statistics as st,sys,os,json,shutil
+from playwright.sync_api import sync_playwright
+base=Path(__file__).resolve().parents[1]
+spec=json.loads((base/'manifest.json').read_text())['simulators']['S1']
+artifact=(base/'dist'/spec['dir']/(spec['file']+'_offline.html')).resolve()
+def timing(t,mode):
+    if mode=='Illustration':t.evaluate('VIEW.setOpt("studio",false)')
+    t.evaluate('''async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(0))))}''')
+    t.wait_for_timeout(900)
+    info=t.evaluate("""async()=>{
+      const v=VIEW.dbg(),r=v.renderer,gl=r.getContext(),s=v.scene,c=v.camera,buf=new Uint8Array(4),flags=[];
+      let frame=r.info.render.frame;
+      await new Promise(resolve=>setTimeout(resolve,1100));
+      let idle=r.info.render.frame-frame;
+      const tris=r.info.render.triangles,draws=r.info.render.calls;
+      for(let i=0;i<15;i++){
+        const start=performance.now();
+        r.render(s,c);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,buf);
+        if(i>2)flags.push(+(performance.now()-start).toFixed(2));
+      }
+      const travel=[];
+      for(let i=0;i<11;i++){
+         const start=performance.now();v.cam.tAz=v.cam.az+.018;
+         await new Promise(resolve=>requestAnimationFrame(resolve));
+         gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,buf);
+         if(i>2)travel.push(+(performance.now()-start).toFixed(2));
+      }
+      return {idle,tris,draws,forced:flags,orbit:travel,anatomy:+v.bench(20).toFixed(2),boot:window.__bootMs,view:[gl.drawingBufferWidth,gl.drawingBufferHeight],errors:__diag.errors}
+    }""")
+    for k in ['forced','orbit']:info[k+'Median']=round(st.median(info[k]),2)
+    print(mode,json.dumps(info),flush=True)
+    assert info['errors']==0 and info['idle']==0
+if __name__=='__main__':
+    with sync_playwright() as p:
+        chrome=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium') or p.chromium.executable_path
+        b=p.chromium.launch(executable_path=chrome,headless=True,args=['--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-background-networking'])
+        for path,mode in ([(Path(sys.argv[1]),'Baseline')] if len(sys.argv)>1 else [])+[(artifact,'Studio'),(artifact,'Illustration')]:
+            t=b.new_page(viewport={'width':1366,'height':820},device_scale_factor=1,offline=True)
+            t.goto(path.resolve().as_uri())
+            timing(t,mode)
+            t.close()
+        b.close()
diff --git a/tools/release.py b/tools/release.py
new file mode 100644
index 0000000..c00bc08
--- /dev/null
+++ b/tools/release.py
@@ -0,0 +1,16 @@
+"""Rebuild one offline release and refresh the expected local hash."""
+import hashlib, json, pathlib, sys, re, subprocess
+P=pathlib.Path(__file__).resolve().parents[1]
+v=sys.argv[1]
+p=P/'S1_reduction/src/index.template.html'
+s=p.read_text()
+s=re.sub('window.__VERSION="[^"]+"',f'window.__VERSION="{v}"',s)
+s=re.sub(r'v\d+\.\d+(?:\.\d+)?(?= · Anatomy|</small>|</span> <!-- version|</h2>)', 'v'+v,s)
+p.write_text(s)
+d=json.loads((P/'manifest.json').read_text()); sim=d['simulators']['S1']
+sim.update(file='Thoracolumbar_Trauma_Lab_v'+v,title='Thoracolumbar Trauma Lab',version=v)
+(P/'manifest.json').write_text(json.dumps(d,indent=2))
+subprocess.run([sys.executable,'build.py','S1'],cwd=P,check=True)
+z=P/('dist/S1_reduction/'+sim['file']+'_offline.html')
+sim['web_sha256']['index.html']=hashlib.sha256(z.read_bytes()).hexdigest()
+(P/'manifest.json').write_text(json.dumps(d,indent=2))
````
