# C1/2 Fusion Lab · v0.4 → v1.0.0

**Ziel** ist eine frei einsehbare C1/2-Anatomie mit synchroner Schnittdarstellung, einem getrennten Demonstrationsmodus und demselben bewerteten OP-Ablauf. Der Ordner für die nachstehenden Dateinamen ist `S12_c1c2/src/`. Alle Zeilenangaben beziehen sich auf die neue Fassung.

## Von der sichtbaren Funktion zum Code

| Funktion | Einstieg | Verhalten und Prüfkriterium |
|---|---|---|
| Arbeitsfläche | `index.template.html`, `lab.css` | Die Aufgabe wechselt von einer Karte über dem Modell zu einer eigenen Spalte. Rechts liegen Schnitt und Erläuterung. Auf kleinen Geräten wechseln die Reiter. Das Röntgenfenster ist am Dokument angebunden, damit es über beiden Seitenleisten liegt. |
| Knochen, Weichteile, Situs | `js/app.js` ab Z. 70 und 134, `js/finish.js` ab Z. 15, 49 und 86 | Materialeffekte, Oberflächennormalen und lokale Schattierung folgen der Originalgeometrie. Die künstlichen Schnittenden verschließen die freigestellten Gefäß- und Neuralprofile. Die Modellnetze in den Daten bleiben unverändert. |
| Freistellung und Kamera | `js/studio.js` ab Z. 28, 48, 273 und 326 | `applyContext` und `viewPreset` trennen Situs, Kontext und C1/2. `anchorFor` prüft Sichtbarkeit per Strahltest. `updateLabels` projiziert und verteilt die Beschriftungen neu. |
| Getrennter Anatomiemodus | `js/studio.js` ab Z. 118, 202 und 226 | `switchStudy` sichert den OP-Zustand. `studyPreset` wählt eine von acht Ansichten. `buildReference` erzeugt die vier Schrauben und zwei Stäbe eigenständig. Der operative Versuch bleibt erhalten. |
| Berechnung der Schraubenbahn | `js/app.js` ab Z. 1160 und 1321, `js/studio.js` ab Z. 163 und 177 | `evalTraj` behält seine Bewertungslogik und gibt die erste Tiefe des kleinsten Schaftrandabstands zusätzlich als `narrowAt` aus. Die Gefäßanzeige nutzt den Abstand der Schraubenhülle zur modellierten Gefäßwand. |
| Kontrollschnitt | `js/section.js` ab Z. 13, 50, 91, 107, 132 und 168 | `activePath` wählt OP- oder Übungsbahn. `syncSection` verwaltet Lage und Min. `sliceFrame` bestimmt die Ebene. `contourMask` schneidet die Netze. `paintSection` zeichnet die Strukturen und aktualisiert die Ebene in 3D. |
| Mobile Bedienung | `js/section.js` ab Z. 33 | `compactControls` verwendet dieselben Wertebereiche und Eingabeereignisse wie der Hauptregler. Nach dem Drehen des Geräts müssen Beschriftungen und Schnitt zur Szene passen. |
| Implantatsitz | `js/app.js` ab Z. 605, 1819, 1854, 1874 und 1889 | `placeScrew` setzt den exakten Endpunkt. `alignTulip`, `saddle` und `placeRods` verwenden dieselbe lokale Achse. Die Prüfung misst die sichtbaren Kappen und Sitze unabhängig von der Platzierungsfunktion. |
| Ablauf und Bewertung | `js/app.js` ab Z. 1908, 1936 und 2100, `js/boot.js` | Die Vorbereitung und zehn Schritte bleiben verfügbar. Der öffentliche Testzugriff über `APP.test` wird um `lab` erweitert. |

## Einbindereihenfolge und Daten

three.js r147 und OrbitControls r147 bleiben gekoppelt. Die Daten und `js/content.js` stehen vor dem gemeinsamen JavaScript-Block. Innerhalb derselben gekapselten Funktion folgen `app.js`, `section.js`, `finish.js`, `studio.js` und `boot.js`. Die Dateien teilen Variablen und dürfen beim Nachbau nicht einfach in unabhängige Module mit getrennten Gültigkeitsbereichen aufgeteilt werden. Die Basisstile in `style.css` bleiben erhalten. `lab.css` folgt danach. Das eingebettete Schriftpaket wurde auf die Schriftdefinitionen begrenzt.

Positives X zeigt nach Patientenrechts, Y nach kranial, Z nach dorsal. Die Distanzfelder und Landmarken in `data/anatomy.js` sowie der leere klinische Bildspeicher sind unverändert. Die Anatomieansichten verwenden ein eigenes Referenzkonstrukt. Beidseits sind C1-Massa-lateralis- und C2-Pedikelbahnen einstellbar. Die zusätzliche C1-Pedikeloption ist Teil der OP-Übung.

## Sicht- und Funktionstest

1. **Anatomy → Screw corridors → C2 · Left → Cross → Min**. Die Ebene mit dem Ebenensymbol einblenden. Bei der voreingestellten Bahn liegt das modellierte Schaftminimum bei 13,5 mm. Den Winkel verändern und beobachten, wie der Schnitt folgt. Die Tiefenleiste löst die Kopplung.
2. **Screws and rods → Ghost**. Vier Schäfte und zwei Stäbe kontrollieren. Danach in **Procedure** zurückkehren. Die Winkel aus Anatomy dürfen keinen Versuch überschreiben.
3. In Schritt 4 während der Achseinstellung zur Anatomie wechseln. Nach der Rückkehr Schritt, Teilaktion, Winkel, Schnitt und Punktestand vergleichen. Das Öffnen der Anatomie löst keine Röntgenaufnahme aus.

```js
const t = APP.test;
t.lab.study(true);
t.lab.preset('path');
t.lab.plane('bore');
t.lab.showPlane(true);
requestAnimationFrame(() => console.log(t.lab.axis(), t.lab.section()));
```

## Grenzen

**Min** verfolgt das kleinste berechnete Knochenmaß am bewerteten Schaftabschnitt. Der minimale Abstand zum Gefäß kann an einer anderen Tiefe liegen. Die Schnitte sind Modellansichten. Die hochreitende A. vertebralis kommt in der schriftlichen Vignette vor. Eine eigene 3D-Variante ist offen. Die Bewertung ist keine klinische Freigabe. Die offenen fachlichen Entscheidungen sind in `docs/MODELLWERTE.md` aufgeführt.

## Übernahme aus dem ursprünglichen Simulationspaket

Diese Datei ist eine lesbare Textalternative zum vollständigen Übergabe-ZIP. Sie enthält einen Git-Patch mit dem Programmcode, dem Build, den Tests und der Dokumentation für **ein** Modul. Wer das vollständige Übergabepaket hat, kann dort direkt `nachbauen.py` verwenden. Die beiden Wege sind unabhängig.

Für diesen Textweg wird das ursprüngliche Archiv `Spine_Simulators_ChatGPT_Paket_2026-12-12.zip` benötigt. Die großen unveränderten Anatomie- und Bibliotheksdateien stammen daraus. Der Build benötigt Python 3 und Git. Das eingebettete Schriftpaket wird auf die ersten zehn Zeilen mit den Schriften gekürzt.

### Anleitung für Claude

Lege die unveränderte Markdown-Datei und das ursprüngliche Archiv in denselben Ordner. Speichere den folgenden Python-Block dort als `replay.py` und starte `python replay.py`. Der Block liest den Diff unten aus der Markdown-Datei, arbeitet in einem neuen Verzeichnis, prüft die Originaldatei über deren Hash und vergleicht den fertigen HTML-Build mit dem ausgelieferten Stand. Vorhandene Projektverzeichnisse werden nicht überschrieben.

```python
from pathlib import Path
import hashlib, json, subprocess, sys, zipfile

root = Path(__file__).resolve().parent
key = "S12"
src = root / "Spine_Simulators_ChatGPT_Paket_2026-12-12.zip"
md = root / "Claude_S12_C1C2_v1.0.0.md"
out = root / "S12_Reproduktion"
manifest = {'package': 'Original S12 source subset for independent builds', 'created': '2026-12-12', 'owner': 'Prof. Dr. Siegmund Lang (code and IP); all rights reserved', 'simulators': {'S12': {'dir': 'S12_c1c2', 'file': 'S12_C1C2_Harms_Goel_10_Steps_v0.4_no_clinical_images', 'title': '10 Steps to C1/2 Fusion (Harms/Goel)', 'version': '0.4', 'three': 'r147 CDN (web) / inline (offline)', 'web_sha256': {'index.html': '2757499ba655bfd51a01dc5bab3c30ae68bc4576a14c2a44a54118239efd40e0'}}}}
files = ['NOTICE.md', 'S12_c1c2/src/data/anatomy.js', 'S12_c1c2/src/data/clinical_images.js', 'S12_c1c2/src/index.template.html', 'S12_c1c2/src/js/app.js', 'S12_c1c2/src/js/content.js', 'S12_c1c2/src/style.css', 'build.py', 'tools/mesh_io.py', 'vendor/OrbitControls.r147.js', 'vendor/fonts_embedded.css', 'vendor/three.LICENSE.txt', 'vendor/three.r147.min.js']
sha = lambda data: hashlib.sha256(data).hexdigest()
if sha(src.read_bytes()) != "2b5d7a130317edf6ad12900d235ffaed98843c5844f7859f45e2edf95444489b":
    raise SystemExit("Unexpected source archive. Check the original file.")
patch = md.read_bytes().replace(b"\r\n", b"\n").split(b"\n````diff\n",1)[1].split(b"\n````\n",1)[0]+b"\n"
if sha(patch) != "d5a75a154bdf332dc0112efcd9f4095aa8b295c76d78103f055bd0700d9e2d52":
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
font = out / "vendor/fonts_embedded.css"
font.write_bytes(b"".join(font.read_bytes().splitlines(keepends=True)[:10]))
run(sys.executable,"build.py",key)
run(sys.executable,"build.py",key,"--check")
result = out / "dist/S12_c1c2/C1C2_Fusion_Lab_v1.0.0_offline.html"
if sha(result.read_bytes()) != "d74c2fbc19a965ee4fd6c3924137928dcb9ad841047d4668f763748a2fd6de2b":
    raise SystemExit("Rebuild differs from release.")
print("OK",result)
```

## Änderungen am Quellcode

````diff
diff --git a/S12_c1c2/src/index.template.html b/S12_c1c2/src/index.template.html
index 3e8a087..5398b06 100644
--- a/S12_c1c2/src/index.template.html
+++ b/S12_c1c2/src/index.template.html
@@ -1,40 +1,53 @@
 <!DOCTYPE html>
-<html lang="en">
+<html lang="en" data-theme="light">
 <head>
 <meta charset="utf-8">
 <meta name="viewport" content="width=device-width, initial-scale=1">
-<title>10 Steps to C1/2 Fusion</title>
+<title>C1/2 Fusion Lab · Harms / Goel · 1.0.0</title>
 <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
 <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap" rel="stylesheet">
-<style>@@INCLUDE(S12_c1c2/src/style.css)@@</style>
+<style>@@INCLUDE(S12_c1c2/src/style.css)@@
+@@INCLUDE(S12_c1c2/src/lab.css)@@</style>
 </head>
 <body>
 <script>
-(function(){var shown=0;function bar(m){var b=document.getElementById('errbar');if(!b){b=document.createElement('div');b.id='errbar';b.className='errbar';(document.body||document.documentElement).appendChild(b);}b.textContent=(shown?b.textContent+'\n':'Error: ')+m;b.className='errbar show';shown++;}
-window.onerror=function(msg,src,line,col){bar(msg+' (line '+line+(col?':'+col:'')+')');};
+window.__VERSION="1.0.0";window.__diag={errors:[],ignored:0};
+(function(){var shown=0;function bar(m){window.__diag.errors.push(m);var b=document.getElementById('errbar');if(!b){b=document.createElement('div');b.id='errbar';b.className='errbar';(document.body||document.documentElement).appendChild(b);}b.textContent=(shown?b.textContent+'\n':'Error: ')+m;b.className='errbar show';shown++;}
+window.onerror=function(msg,src,line,col){if(!line&&/^Script error\.?$/i.test(msg)){window.__diag.ignored++;return;}bar(msg+' (line '+line+(col?':'+col:'')+')');};
 window.addEventListener('unhandledrejection',function(e){bar('Promise: '+(e.reason&&e.reason.message?e.reason.message:e.reason));});window.__errbar=bar;})();
 </script>
 
 <header class="top">
   <div class="brand">
-    <svg viewBox="0 0 40 40" aria-hidden="true"><rect x="1" y="1" width="38" height="38" rx="9" fill="var(--ao-blue)"/><ellipse cx="20" cy="13" rx="12" ry="5" fill="#fff" opacity=".95"/><path d="M12 20h16l-2 8H14z" fill="#fff" opacity=".7"/><circle cx="20" cy="31.5" r="2.2" fill="#fff"/></svg>
-    <div><h1>10 Steps to C1/2 Fusion</h1><p>Harms/Goel technique: C1 lateral mass and C2 pedicle screws. Interactive 3D trainer, concept prototype v0.4</p></div>
+    <svg viewBox="0 0 42 46" aria-hidden="true"><path fill="#126aa5" d="M2 12Q18 2 34 8L31 16Q17 11 4 20Z"/><path fill="#299caa" d="M5 23Q19 14 31 19L31 26Q19 23 7 31Z"/><path fill="#185c8a" d="M8 34Q20 26 33 29L36 38Q21 35 9 43Z"/><path d="M39 37Q33 22 39 5" stroke="#15486c" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>
+    <div><h1>C1/2 <span>Fusion Lab</span></h1><p>Harms / Goel <span>·</span> <b>v1.0.0</b></p></div>
   </div>
-  <div class="tools">
-    <div class="grp" role="group" aria-label="View"><button data-view="surgeon">Surgeon</button><button data-view="posterior">Posterior</button><button data-view="lateral">Lateral</button><button data-view="axial">Axial</button></div>
-    <span class="glabel">C-arm</span>
-    <div class="grp" role="group" aria-label="C-arm"><button id="bAP">AP</button><button id="bLat">Lateral</button></div>
-    <button class="tb" id="bSoft" title="Wound with skin and retracted muscles, as seen at the table">Situs</button>
-    <button class="tb" id="bGhost">See-through bone</button>
-    <button class="tb" id="bLabels">Labels</button>
-    <button class="tb" id="bImgs">Clinical images</button>
-    <button class="tb" id="bLog">Log</button>
-    <button class="tb" id="bAbout">About</button>
+  <div class="switch" aria-label="Workspace"><button id="practice" aria-pressed="true" data-i="steps">Procedure</button><button id="study" aria-pressed="false" data-i="cube">Anatomy</button></div>
+  <div class="headtools">
+    <button id="bXray" data-i="xray" title="Capture AP and lateral views" aria-label="Capture two C-arm images"><span>X-ray</span></button>
+    <button id="bXrayLast" title="Last C-arm images" aria-label="Last C-arm images"><b id="shotN">0</b> <span>shots</span></button>
+    <button id="bLog" title="Procedure log" aria-label="Procedure log" data-i="list"></button>
+    <button id="bAbout" title="About and sources" aria-label="About and sources" data-i="info"></button>
+    <button id="bImgs" hidden>Clinical images</button>
   </div>
 </header>
+<nav class="rail" id="rail" aria-label="Procedure steps"></nav>
 <main class="app">
-  <nav class="rail" id="rail" aria-label="Steps"></nav>
-  <section class="stagewrap">
+  <div id="left">
+    <div class="dock" id="dock"></div>
+    <section id="explore" aria-label="Anatomy controls">
+      <div class="eyebrow">Anatomy</div><h2>Explore C1/2</h2>
+      <p class="intro">Isolate a structure, rotate the model or inspect a reference construct.</p>
+      <div class="studygrid" id="structures"></div>
+      <div class="modelNotes" id="modelNotes"></div>
+      <button id="restore" data-i="reset">Reset anatomy</button>
+    </section>
+  </div>
+  <section class="stagewrap" aria-label="Interactive 3D model">
+    <div class="viewbar bar">
+      <div class="viewoptions"><button data-view="overview">Oblique</button><button data-view="posterior">Posterior</button><button data-view="lateral">Lateral</button><button data-view="axial">Superior</button><button data-view="surgeon">Surgeon</button></div>
+      <button id="light" title="Switch studio background and lighting" aria-label="Switch lighting"><i></i><span>Studio</span></button>
+    </div>
     <div class="stage">
       <div id="view"></div>
       <div class="splash">Loading anatomy</div>
@@ -43,17 +56,51 @@ window.addEventListener('unhandledrejection',function(e){bar('Promise: '+(e.reas
       <div class="stepcap" id="stepcap"></div>
       <div class="hud" id="hud" style="display:none"></div>
       <div class="toast" id="toast" role="status" aria-live="polite"></div>
-      <div class="xbox"><button class="xbtn" id="bXray" aria-label="Take C-arm images in two planes: AP and lateral"><svg viewBox="0 0 36 36" aria-hidden="true"><path d="M27 6a13 13 0 1 0 0 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="24" y="2.5" width="9" height="7" rx="1.5" fill="currentColor"/><rect x="24" y="26.5" width="9" height="7" rx="1.5" fill="currentColor"/><path d="M28.5 11v14" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2 2.4"/></svg><span><b>X-ray</b><small>AP + lateral</small></span></button><button class="xlast" id="bXrayLast" aria-label="Show the last C-arm images">Last images · <b id="shotN">0</b> shots</button><button class="xlast" id="bSoft2" aria-pressed="false" aria-label="Show or hide skin, drape, muscles and retractors">Muscles and skin: <b>off</b></button></div>
-      <div class="xrbg" id="xrbg"></div>
-      <div class="xr" id="xr" role="dialog" aria-label="C-arm images"><div class="xrh"><span>C-arm</span><span id="xrState"></span><span id="xrCount"></span><button id="xrClose" aria-label="Hide C-arm images">×</button></div>
-        <div class="xrv"><figure data-v="ap"><canvas id="xrAP" width="512" height="512"></canvas><figcaption>AP (open-mouth)</figcaption></figure><figure data-v="lat"><canvas id="xrLAT" width="512" height="512"></canvas><figcaption>LAT</figcaption></figure></div>
-        <p class="xrn">Both planes are taken at the moment you press "X-ray" and show the field as it is then: drill holes, wires, screws, rods, retractors and instruments in the wound. Tap an image for the live C-arm view.</p></div>
+      <canvas id="compass" width="172" height="172" aria-hidden="true"></canvas>
+      <div class="zoom">
+        <button id="zoomIn" data-i="plus" title="Zoom in" aria-label="Zoom in"></button>
+        <button id="zoomOut" data-i="minus" title="Zoom out" aria-label="Zoom out"></button>
+        <button id="fit" data-i="frame" title="Recenter on current view" aria-label="Recenter"></button>
+        <button id="expand" data-i="full" title="Expand or restore 3D view" aria-label="Expand 3D view"></button>
+      </div>
+      <div id="readout"></div>
       <div class="posfig-wrap" id="posfig"></div>
     </div>
-    <div class="dock" id="dock"></div>
+    <div class="viewfoot bar">
+      <button id="isolate" data-i="crop" title="Isolate C1 and C2 or include the head and lower neck">C1/2</button>
+      <button id="bSoft" data-i="situs" title="Skin, wound and muscle layers">Situs</button>
+      <button id="bGhost" data-i="ghost" title="See through the bone">Ghost</button>
+      <button id="bLabels" data-i="tag">Labels</button>
+      <button id="outline" data-i="pen">Edges</button>
+      <button id="bSoft2" hidden>Muscles <span>off</span></button>
+    </div>
+    <div class="under">
+      <span class="gesture" data-i="rotate">Drag to rotate · Scroll or pinch to zoom</span>
+      <div class="beam"><span>C-arm</span><button id="bAP" title="Live AP fluoroscopy">AP</button><button id="bLat" title="Live lateral fluoroscopy">LAT</button></div>
+    </div>
   </section>
-  <aside class="panel" id="panel"></aside>
+  <nav class="tabs" aria-label="Panel"><button data-pane="task" aria-pressed="true">Task</button><button data-pane="section">Section</button><button data-pane="guide">Guide</button><button id="toolsMobile" aria-label="More tools" data-i="list"></button></nav>
+  <aside class="right">
+    <section id="slice" aria-label="Model section">
+      <div class="sheader"><strong id="sliceTitle">C1/2 section</strong><div><button data-plane="axial" aria-pressed="true">Axial</button><button data-plane="sagittal">Sagittal</button><button data-plane="bore" hidden>Cross</button></div></div>
+      <div class="sbody"><canvas id="scan" width="460" height="300" aria-label="Calculated section through the teaching model"></canvas>
+      <button id="sEnlarge" data-i="full" aria-label="Enlarge section" title="Enlarge section"></button></div>
+      <div class="slider"><label id="slValue" for="slDepth">Level</label><input id="slDepth" type="range" min="-22" max="21" step="0.5" value="8" aria-label="Section level"><button id="slMin" hidden aria-pressed="false" title="Track minimum sampled bone margin" aria-label="Track minimum sampled bone margin">Min</button><button id="slLink" data-i="plane" aria-label="Show plane in 3D" title="Show section plane in 3D"></button></div>
+      <div id="slTune" hidden><select id="quickKind" aria-label="Trajectory control"><option value="a">Medial</option><option value="b">Cranial</option><option value="L">Drill stop</option></select><input id="quickEdit" type="range" aria-label="Adjust trajectory"><output id="quickOut" for="quickEdit"></output></div>
+      <div id="sLegend"></div>
+    </section>
+    <aside class="panel" id="panel" aria-label="Step guide"></aside>
+    <section id="studyPanel" class="panel" aria-label="Construct guide"></section>
+  </aside>
 </main>
+<footer id="credit">Educational concept demonstrator, not for clinical decision-making. Not an AO product. <span>BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International</span> <b>v1.0.0</b></footer>
+      <div class="xrbg" id="xrbg"></div>
+      <div class="xr" id="xr" role="dialog" aria-modal="true" aria-label="C-arm images"><div class="xrh"><span>C-arm</span><span id="xrState"></span><span id="xrCount"></span><button id="xrClose" aria-label="Hide C-arm images">×</button></div>
+        <div class="xrv"><figure data-v="ap"><canvas id="xrAP" width="512" height="512"></canvas><figcaption>AP (open-mouth)</figcaption></figure><figure data-v="lat"><canvas id="xrLAT" width="512" height="512"></canvas><figcaption>LAT</figcaption></figure></div>
+        <p class="xrn">X-ray captures both views of the current model. Select a projection for the live C-arm view.</p></div>
+<div class="about" id="mobileTools" role="dialog" aria-modal="true" aria-label="Tools"><div class="card">
+  <h2>Procedure tools</h2><div class="col"><button class="chip" data-proxy="bAP">Live C-arm · AP</button><button class="chip" data-proxy="bLat">Live C-arm · Lateral</button><button class="chip" data-proxy="bLog">Procedure log</button><button class="primary" id="toolClose">Close</button></div>
+</div></div>
 <div class="gal" id="gal" role="dialog" aria-modal="true" aria-label="Clinical images">
   <div class="gh"><p id="galCap"></p><button class="nav" id="galPrev" aria-label="Previous image">‹</button><button class="nav" id="galNext" aria-label="Next image">›</button><button class="nav" id="galClose" aria-label="Close">×</button></div>
   <div class="gv"><img id="galImg" alt=""></div>
@@ -62,7 +109,7 @@ window.addEventListener('unhandledrejection',function(e){bar('Promise: '+(e.reas
 </div>
 <div class="about" id="log" role="dialog" aria-modal="true" aria-labelledby="logH"><div class="card"><h2 id="logH">Procedure log: 10 steps</h2><div id="logBody"></div><div class="row"><button class="primary" id="logClose">Close</button></div></div></div>
 <div class="about" id="about" role="dialog" aria-modal="true" aria-labelledby="aboutH"><div class="card">
-  <h2 id="aboutH">About this trainer</h2>
+  <h2 id="aboutH">C1/2 Fusion Lab · v1.0.0</h2>
   <p>Concept prototype of an interactive teaching tool for posterior atlantoaxial fusion in the Harms/Goel technique, built around the ten standardised steps of the AO Spine lecture "10 Steps to C1/2 Fusion" (M. Loibl).</p>
   <h3>Learning objectives</h3>
   <ul><li>Read the preoperative CT for the course of the vertebral artery and choose the C2 screw accordingly (Alignment and Stability: planning).</li>
@@ -70,16 +117,17 @@ window.addEventListener('unhandledrejection',function(e){bar('Promise: '+(e.reas
   <li>Place the C2 pedicle and C1 lateral mass (or C1 pedicle) trajectories within the bone corridors, away from canal, vertebral artery and the structures in front of C1.</li>
   <li>Handle the C2 root and the venous plexus and prepare the C1/2 joints and the posterior fusion bed (Biology).</li></ul>
   <h3>How to use it</h3>
-  <ul><li>Work through the steps on the left. Each step has actions in the panel at the bottom of the 3D view; highlighted structures can be tapped directly.</li>
-  <li>Drag to rotate, pinch or scroll to zoom, two fingers or right-drag to pan.</li>
-  <li>"X-ray" in the 3D view takes an AP (open-mouth) and a lateral image at any moment of the operation; each press counts as two shots. The C-arm buttons in the toolbar switch to live AP or lateral fluoroscopy. "Situs" in the toolbar, or "Muscles and skin" in the 3D view, shows the wound as at the table: skin and drape, the spindle-shaped wound with its layers, the retracted muscles and the retractors, in every step and closed to all sides. Switched off, only bones, nerves and vessels remain; "See-through bone" shows trajectories and screws inside the bone; "Clinical images" opens the photographs and images of the lecture for the current step.</li>
-  <li>"Play rest of step" runs the remaining actions with default choices.</li>
+  <ul><li>Procedure keeps the ten steps in order. Select a step to replay earlier actions with the recorded choices. Play step completes the current step using defaults for open choices. Only the procedure affects your score.</li>
+  <li>Anatomy pauses the exercise. Explore layers or inspect the reference screw and rod geometry. Return to Procedure to resume. The high-riding artery is a separate written scenario. No patient images are embedded.</li>
+  <li>Drag to rotate, pinch or scroll to zoom, two fingers or right-drag to pan. C1/2 isolates the two vertebrae. Situs shows the operative field. Ghost reveals deeper structures. Edges adds ink outlines. The lighting button toggles the background.</li>
+  <li>Axial and sagittal sections intersect the original C1 and C2 meshes. The distance fields shade the bone interior. The section includes schematic vessels and neural profiles. Cross is perpendicular to the selected axis. The ring marks the 3.5 mm envelope at the selected depth. Min follows the first sampled point with the smallest bone margin along the scored shaft. Dragging the depth slider releases it. Use the plane button to locate the section in 3D. On small screens the Section tab in Screw corridors also lets you adjust an angle or the drill stop while viewing the cut. All sections are computed illustrations, not clinical CT. The two sides of C1 are asymmetric in this model. The context view has a narrowed right C3 foramen with possible model overlap.</li>
+  <li>X-ray captures two views. The shot count reopens the most recent images. AP and LAT switch live fluoroscopy on and off.</li>
   <li>Errors have consequences: a torn venous plexus or an opened vertebral artery bleeds, and you have to decide how to stop it. The debrief lists each complication with its lesson and source.</li></ul>
   <h3>What is modelled and what is not</h3>
   <ul><li>Bone corridors are computed from signed distance fields of the C1 and C2 models (1 mm grid) for a 3.5 mm screw. The vertebral artery is a tube of up to 4.4 mm diameter threaded through the foramina transversaria of C4, C3, C2 (oblique canal) and C1 and the groove on the C1 arch of this model; inside the narrow foramina its radius is reduced to fit. In this atlas the right C3 foramen is almost closed, so the artery passes through bone there. "Ideal" entry points and angles apply to this model, not to patients.</li>
   <li>Dura and spinal cord follow the canal of the model; cord dimensions, rootlets of C1 to C3, the dentate ligaments and the pial arteries and veins are typical shapes, not segmented from images. The C2 root, ganglion, venous plexus, greater occipital nerve and posterior atlantoaxial membrane are schematic, placed in free space of the model and checked against the bone. Muscle retraction is a geometric displacement, not a tissue simulation. The head is posed in 12° capital flexion; the mouth is open (bite block) for the AP view. C-arm images are rendered from the 3D model.</li>
   <li>Instruments and implants are generic representations after product photographs (power drill after the Stryker System 8 cordless driver, without logos; Kerrison after the B. Braun SQ.line; Pennybacker double-ended dissector, 229 mm; blunt nitinol K-wires; 3.5 mm polyaxial screws with full thread for C2 and smooth shank for C1 as in the lecture), not manufacturer designs. The drill stop collar sits on the drill at the chosen depth beyond the drill guide. No reduction manoeuvre, no occipitocervical extension.</li>
-  <li>Wound and bleeding (v0.3): the wound is a spindle between the ends of your incision, widest at C1/C2 (half-width 30 mm at the skin, 27 mm at the bone, narrower towards the occiput), with drawn layers (dermis, fat, fascia, muscle) and two generic self-retaining retractors. Blood is a visual model: drops under slowed gravity, a pool that fills the hollows of the bony field connected to the bleeding point, trickles and stains. Arterial bleeding is bright and beats with the pulse of the artery (75 per minute), venous bleeding is dark and steady. Volumes, speeds and times are not physiological measurements. After a vertebral artery injury the trainer lets you finish the steps; in a patient the plan would be reassessed. Cerebrospinal fluid (v0.4) uses the same model as a clear fluid without stains; the dura counts as opened when the 2 mm drill path reaches the dural tube of the model. Hand-held instruments are steered around bone and through the wound opening; instruments bound to a drilled track keep their axis.</li></ul>
+  <li>Wound and bleeding: the wound is a spindle between the ends of your incision, widest at C1/C2 (half-width 30 mm at the skin, 27 mm at the bone, narrower towards the occiput), with drawn layers (dermis, fat, fascia, muscle) and two generic self-retaining retractors. Blood is a visual model: drops under slowed gravity, a pool that fills the hollows of the bony field connected to the bleeding point, trickles and stains. Arterial bleeding is bright and beats with the pulse of the artery (75 per minute), venous bleeding is dark and steady. Volumes, speeds and times are not physiological measurements. After a vertebral artery injury the trainer lets you finish the steps; in a patient the plan would be reassessed. Cerebrospinal fluid (v0.4) uses the same model as a clear fluid without stains; the dura counts as opened when the 2 mm drill path reaches the dural tube of the model. Hand-held instruments are steered around bone and through the wound opening; instruments bound to a drilled track keep their axis.</li></ul>
   <h3>Sources</h3>
   <ul><li>Loibl M. 10 Steps to C1/2 Fusion: the Harms/Goel technique. AO Spine course lecture, 2020. Clinical images by permission of the author only.</li>
   <li>Harms J, Melcher RP. Posterior C1-C2 fusion with polyaxial screw and rod fixation. Spine 2001;26:2467-71. doi:10.1097/00007632-200111150-00014</li>
@@ -97,12 +145,15 @@ window.addEventListener('unhandledrejection',function(e){bar('Promise: '+(e.reas
   <li>Janjua MB et al. Cureus 2017;9:e1074. doi:10.7759/cureus.1074; Menger RP et al. Int J Spine Surg 2015;9:43. doi:10.14444/2043 (bleeding from the venous plexus as an obstacle of the technique).</li>
   <li>AO Surgery Reference: C1 lateral mass screws (drill guide 25 mm, tip not beyond the posterior cortex of the C1 tubercle); C2 pedicle screw insertion (entry at the cranial lamina edge line and the pars midline, starting hole 2 mm lateral; 30–45° medial); C2 pars screw insertion.</li>
   <li>Anatomy: occiput, skull, mandible, C1–C4, discs, suboccipital and posterior neck muscles, skin: BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. Mitsuhashi N et al. Nucleic Acids Res 2009;37:D782–D785. Models decimated, posed and analysed for this trainer.</li>
-  <li>3D rendering: three.js r147 (MIT License, © 2010–2022 three.js authors).</li></ul>
+  <li>3D rendering by three.js r147 and OrbitControls (MIT, © 2010–2022 three.js authors). Fonts include IBM Plex and Archivo (SIL OFL 1.1).</li></ul>
   <h3>Numbers in this trainer</h3>
   <ul><li>From the literature: safe zone 1.5 cm on the C1 arch (Loibl); C2 entry 5 mm lateral and inferior to the medial pedicle border (Loibl) and at the cranial lamina edge line, 2 mm lateral to the pars midline (AO Surgery Reference); 3.5 mm screws, 3 mm rods (Harms 2001); C1 drill end point at the posterior cortex of the anterior tubercle (AO Surgery Reference); C1 pedicle screw not below an arch of 3.5 mm (Viezens 2019); high-riding artery about one in four patients (Klepinowski 2021, Vaněk 2017).</li>
   <li>From the model geometry: bone corridors, ideal entry points and angles (C2 left 23° medial / 34° cranial, right 19° / 25°, entry 3 mm below the lamina edge, between the AO and the Loibl landmark; C1 lateral mass 10° / 14°), anterior tubercle and anterior arch end points, ideal drill stops, rod span.</li>
   <li>Management of bleeding: tamponade or screw insertion for a vertebral artery injury inside the screw hole, embolisation for uncontrollable bleeding in the open field, prompt endovascular consultation (Neo 2008); local control first, occlusion or ligation only with known collateral flow (Peng 2009); one death after bilateral injury, observation or angiography after the operation chosen equally often (Wright and Lauryssen 1998). "Put the other artery at no risk after an injury" and the warning against monopolar cautery at the C2 ganglion are teaching statements of this trainer. Canal breach and dura (v0.4): 17.3% cortical breaches of freehand C2 pedicle screws without neurological sequelae, dura 3.5 mm (SD 1.6) from the medial pedicle rim (Bydon 2014); cervical dural tears managed by observation or lumbar CSF shunt without long-term sequelae (Hannallah 2008). "Wax, abandon the track, redirect", "seal and watch" and "no sucker on a dural opening" are teaching statements of this trainer; bleeding from the muscle beside the midline follows the lecture.</li>
   <li>Didactic assumptions, not literature values: the drill opens the artery when its 2 mm path reaches the artery wall, the screw when its 3.5 mm path does; wound widths, blood flow, pool heights and pulse rate of the model; score weights (bleeding 4 points; full radiation points up to 24 shots, half up to 40); cortical contact accepted down to 1.0 mm outside the cortex; C1 bicortical accepted up to 2.5 mm through the anterior cortex of the lateral mass and short of the anterior cortex of the arch projection; C2 drill stop at least 2 mm short of the anterior cortex; drill stops in 2 mm steps; dissection 1.5–1.8 cm on the arch counts as "beyond the safe zone", more than 1.8 cm as entering the artery groove; tap tolerances 2.5–3 mm; screw length options; rod length rule (at least 2.5 mm beyond each head, at most 10 mm extra); score weights.</li></ul>
+  <p>[Didactic assumption] Section colours, cortical shading, vessel sheen, fluid tint, display clipping and the reference construct are illustrations. No new clinical thresholds. The reported VA gap in the drill task is the sampled screw surface to model vessel wall distance. A negative value indicates overlap. The grid spacing is 1 mm. Margins are sampled every 0.5 mm from 6 mm depth. The last 5 mm of C1 and 2 mm of C2 are excluded from the shaft margin, as the endpoint is assessed separately. The VA gap uses the full sampled length. Bone margins down to −0.3 mm are within model grid tolerance. VA gaps below 1.5 mm receive an amber cue in Procedure, overlaps a red cue.</p>
+  <p>[Didactic assumption] The isolated view clips the soft structures at Y = −23 and +21 mm. The axial and sagittal fields are 96 and 85 mm wide. Cross spans 41 mm, initially at 10 mm or half the path if shorter. Depth rings are spaced 5 mm apart. Anatomy uses the existing model controls and reference lengths. It does not change scoring.</p>
+  <p>[Didactic assumption] For illustration, the tulip pivots at the recorded screw head. The common saddle offset is 4.8 mm. With a 2.4 mm cup floor and a 1.75 mm rod radius, the cup starts 0.65 mm above the pivot and the underside of the cap is 5.9 mm from the cup origin. These are schematic dimensions. The rod selection rule is unchanged.</p>
   <p class="foot">Educational concept demonstrator, not for clinical decision-making. Not an AO product. Concept and clinical content: S. Lang, Regensburg.</p>
   <div class="row"><button class="primary" id="aboutClose">Close</button></div>
 </div></div>
@@ -112,6 +163,17 @@ window.addEventListener('unhandledrejection',function(e){bar('Promise: '+(e.reas
 <script>@@INCLUDE(S12_c1c2/src/data/anatomy.js)@@</script>
 <script>@@INCLUDE(S12_c1c2/src/data/clinical_images.js)@@</script>
 <script>@@INCLUDE(S12_c1c2/src/js/content.js)@@</script>
-<script>@@INCLUDE(S12_c1c2/src/js/app.js)@@</script>
+<script type="text/plain" id="licences">@@INCLUDE(vendor/three.LICENSE.txt)@@
+@@INCLUDE(vendor/fonts.OFL.txt)@@</script>
+<script>
+(function () {
+'use strict';
+@@INCLUDE(S12_c1c2/src/js/app.js)@@
+@@INCLUDE(S12_c1c2/src/js/section.js)@@
+@@INCLUDE(S12_c1c2/src/js/finish.js)@@
+@@INCLUDE(S12_c1c2/src/js/studio.js)@@
+@@INCLUDE(S12_c1c2/src/js/boot.js)@@
+})();
+</script>
 </body>
 </html>
diff --git a/S12_c1c2/src/js/app.js b/S12_c1c2/src/js/app.js
index c5a97a1..8107ee9 100644
--- a/S12_c1c2/src/js/app.js
+++ b/S12_c1c2/src/js/app.js
@@ -1,9 +1,8 @@
-(function () {
 /* 10 Steps to C1/2 Fusion (Harms/Goel) — interactive 3D trainer (concept prototype)
    Scene units: mm. Axes: X = patient right, Y = cranial, Z = posterior. Origin: midline, lowest point of C1, mid-depth of C1.
    v0.2: the user plans and drills both sides; the vertebral artery runs through the foramina transversaria of C4 to C1.
    v0.3: situs view (spindle-shaped wound with retracted muscles in every step), bleeding with management decisions, X-ray in two planes at any time. */
-'use strict';
+
 if (!window.THREE || !THREE.OrbitControls) { const sp = document.querySelector('.splash'); if (sp) sp.textContent = 'The 3D library could not be loaded. Check the internet connection and reload.'; return; }
 const T = THREE, D = window.HARMS_DATA, C = window.HARMS_CONTENT, IMG = window.HARMS_IMG || {}, CAP = window.HARMS_CAPTIONS || {}, LM = D.lm;
 const $ = s => document.querySelector(s);
@@ -31,22 +30,22 @@ const controls = new T.OrbitControls(camera, renderer.domElement);
 controls.target.set(0, 4, 10); controls.enableDamping = false; controls.minDistance = 40; controls.maxDistance = 900; controls.update();
 T.ColorManagement.legacyMode = false;
 renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
-renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
-const hemi = new T.HemisphereLight(0xfff6ea, 0x6f6557, 0.55); scene.add(hemi);
-const key = new T.DirectionalLight(0xfff1de, 1.15); key.position.set(-120, 170, 320); key.target.position.set(0, 0, 0); scene.add(key, key.target);
-key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.camera.near = 120; key.shadow.camera.far = 900;
-key.shadow.camera.left = -170; key.shadow.camera.right = 170; key.shadow.camera.top = 190; key.shadow.camera.bottom = -170; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.9; key.shadow.radius = 3;
-const head = new T.DirectionalLight(0xffffff, 0.32); head.position.set(0.3, 0.6, 1); camera.add(head); scene.add(camera);
-const fill = new T.DirectionalLight(0xd9e4ff, 0.28); fill.position.set(160, -40, 120); scene.add(fill);
-const rim = new T.DirectionalLight(0xffffff, 0.22); rim.position.set(40, 120, -200); scene.add(rim);
-const floor = new T.Mesh(new T.PlaneGeometry(1600, 1600), new T.ShadowMaterial({ opacity: 0.11 })); floor.position.set(0, 0, -135); floor.receiveShadow = true; scene.add(floor);
+renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.97;
+const hemi = new T.HemisphereLight(0xfff8ef, 0x8895a4, 0.4); scene.add(hemi);
+const key = new T.DirectionalLight(0xfff5e6, 1.32); key.position.set(-173, 238, 230); key.target.position.set(0, 0, 0); scene.add(key, key.target);
+key.castShadow = true; key.shadow.mapSize.set(1536, 1536); key.shadow.camera.near = 120; key.shadow.camera.far = 900;
+key.shadow.camera.left = -170; key.shadow.camera.right = 170; key.shadow.camera.top = 190; key.shadow.camera.bottom = -170; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.38; key.shadow.radius = 3;
+const head = new T.DirectionalLight(0xf3f9ff, 0.24); head.position.set(0.3, 0.6, 1); camera.add(head); scene.add(camera);
+const fill = new T.DirectionalLight(0xb6dbff, 0.37); fill.position.set(210, -30, 75); scene.add(fill);
+const rim = new T.DirectionalLight(0xe9f7ff, 0.84); rim.position.set(88, 125, -179); scene.add(rim);
+const floor = new T.Mesh(new T.PlaneGeometry(1600, 1600), new T.ShadowMaterial({ opacity: 0.11 })); floor.position.set(0, 0, -135); floor.visible = false; floor.receiveShadow = true; scene.add(floor);
 let envMap = null;
 try {
   const es = new T.Scene(); es.background = new T.Color(0x9aa3ad);
   const room = new T.Mesh(new T.BoxGeometry(40, 20, 40), new T.MeshBasicMaterial({ color: 0x6f7780, side: T.BackSide })); es.add(room);
   const panel = (w, h, x, y, z, c, ry = 0, rx = 0) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: c, side: T.DoubleSide })); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); es.add(m); };
-  panel(16, 3, 0, 9.5, 0, 0xffffff, 0, Math.PI / 2); panel(10, 6, -19.5, 3, 0, 0xf2f6ff, Math.PI / 2); panel(10, 6, 19.5, 2, 6, 0xd8e0ea, -Math.PI / 2);
-  panel(30, 4, 0, -9.5, 0, 0x3a3f45, 0, Math.PI / 2); panel(8, 8, 0, 4, -19.5, 0xffffff);
+  panel(23, 3, 0, 9.5, 0, 0xffffff, 0, Math.PI / 2); panel(12, 4, -19.5, 3, 0, 0xf2f6ff, Math.PI / 2); panel(10, 6, 19.5, 2, 6, 0xd8e0ea, -Math.PI / 2);
+  panel(3, 14, -8, 1, 18, 0xe7f7ff); panel(4, 14, 8, 2, 18, 0xfffcf6); panel(30, 4, 0, -9.5, 0, 0x3a3f45, 0, Math.PI / 2); panel(8, 8, 0, 4, -19.5, 0xffffff);
   const pm = new T.PMREMGenerator(renderer); envMap = pm.fromScene(es, 0.03).texture; pm.dispose();
 } catch (e) { console.warn('env map', e); }
 let needRender = true; const req = () => { needRender = true; };
@@ -55,8 +54,8 @@ let fluoro = null;
 function resize() {
   const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
   renderer.setSize(w, h, false); camera.aspect = w / h;
-  const dk = document.getElementById('dock'), dh = dk && dk.style.display !== 'none' ? dk.offsetHeight : 0;
-  if (window.innerWidth > 900 && !fluoro) camera.setViewOffset(w, h, -w * 0.1, clamp(dh * 0.5, h * 0.1, h * 0.3), w, h); else camera.clearViewOffset(); // keep the target above the action dock
+  camera.clearViewOffset();
+  camera.zoom = !fluoro && !softOn && isSolo() ? Math.min(1, w / (h * 1.12)) : !fluoro ? Math.min(1, w / (h * .84)) : 1;
   camera.updateProjectionMatrix(); req();
 }
 new ResizeObserver(resize).observe(host);
@@ -68,37 +67,56 @@ float bnH(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fr
 float bnN(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
   return mix(mix(mix(bnH(i), bnH(i + vec3(1.0, 0.0, 0.0)), f.x), mix(bnH(i + vec3(0.0, 1.0, 0.0)), bnH(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
              mix(mix(bnH(i + vec3(0.0, 0.0, 1.0)), bnH(i + vec3(1.0, 0.0, 1.0)), f.x), mix(bnH(i + vec3(0.0, 1.0, 1.0)), bnH(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z); }`;
-function speckle(mat, amp, cell) { /* v0.3: smooth mottling at two scales, sparse pores (faded below pixel size), warm tint where the baked occlusion is dark */
+/* [Didactic assumption] Band-limited cortical pores, fine relief and marrow tint in recesses. Surface shading only. */
+function speckle(mat, amp, cell) {
   mat.onBeforeCompile = sh => {
     sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLP = position;');
-    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLP;' + BONEGL).replace('vec4 diffuseColor = vec4( diffuse, opacity );',
-      'float bm1 = bnN(vLP * 0.42), bm2 = bnN(vLP * 1.9 + 9.0); vec3 bq = vLP / 0.7, bi = floor(bq); float bpx = length(fwidth(vLP));\nfloat bpore = (1.0 - smoothstep(0.08, 0.2, length(fract(bq) - 0.25 - 0.5 * vec3(bnH(bi), bnH(bi + 3.1), bnH(bi + 7.7))))) * step(0.7, bnH(bi + 11.3)) * (1.0 - smoothstep(0.12, 0.4, bpx / 0.7));\nvec4 diffuseColor = vec4( diffuse * (1.0 - ' + amp.toFixed(2) + ' * (0.6 * bm1 + 0.4 * bm2)) * (1.0 - 0.4 * bpore), opacity );')
-      .replace('#include <color_fragment>', '#include <color_fragment>\n#ifdef USE_COLOR\ndiffuseColor.rgb *= mix(vec3(0.94, 0.80, 0.70), vec3(1.0), smoothstep(0.3, 0.95, vColor.r));\n#endif');
+    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLP;' + BONEGL)
+      .replace('vec4 diffuseColor = vec4( diffuse, opacity );', `
+        float px = max(length(dFdx(vLP)),length(dFdy(vLP)));
+        float fine = 1.-smoothstep(.10,.36,px);
+        float n1 = bnN(vLP*.36), n2 = bnN(vLP*1.98+13.7), n3 = bnN(vLP*5.2);
+        float pits = smoothstep(.60,.88,n3*.84+n2*.16) * fine;
+        float freckles = smoothstep(.61,.91,n2*.78+n1*.22);
+        float relief = fine*((n3-.5)*.032 - pits*.055) + (n2-.5)*.048;
+        vec3 boneTint = vec3(1.0) + vec3(.23,.30,.39)*(n1-.5) + (n2-.5)*.12 + fine*(n3-.5)*.14;
+        boneTint *= vec3(1.) - vec3(.46,.51,.55)*pits - vec3(.17,.24,.31)*freckles;
+        vec4 diffuseColor = vec4( diffuse * boneTint, opacity );`)
+      .replace('#include <color_fragment>', `#include <color_fragment>
+        #ifdef USE_COLOR
+        diffuseColor.rgb *= mix(vec3(.77,.57,.45),vec3(1.),smoothstep(.22,.96,vColor.r));
+        #endif`)
+      .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
+        vec3 bx=dFdx(-vViewPosition),by=dFdy(-vViewPosition);
+        vec3 qx=cross(by,normal),qy=cross(normal,bx);
+        float detB=dot(bx,qx);
+        vec3 gradB=sign(detB)*(dFdx(relief)*qx+dFdy(relief)*qy);
+        normal=normalize(normal-gradB/max(.000001,abs(detB))); `);
   };
-  mat.customProgramCacheKey = () => 'spk3_' + amp + '_' + cell; return mat;
+  mat.customProgramCacheKey = () => 'cortex10_' + amp + '_' + cell; return mat;
 }
 const M = {
-  bone: speckle(std(0xe8dcc2, 0, 0.62, { vertexColors: true, envMapIntensity: 0.3, clearcoat: 0.22, clearcoatRoughness: 0.42 }), 0.14, 2.1),
+  bone: speckle(std(0xe9dbbc, 0, 0.66, { vertexColors: true, envMapIntensity: 0.3, clearcoat: 0.12, clearcoatRoughness: 0.52 }), 0.14, 2.1),
   boneCtx: speckle(std(0xe2d8c1, 0, 0.8, { vertexColors: true, envMapIntensity: 0.16 }), 0.14, 2.1),
   skull: speckle(std(0xe6dcc6, 0, 0.82, { vertexColors: true, envMapIntensity: 0.14 }), 0.12, 1.6),
   hl: std(0x8fc0ee, 0, 0.5, { emissive: 0x0b3a6a, emissiveIntensity: 0.6 }),
-  disc: std(0xe9dde2, 0, 0.42, { vertexColors: true, envMapIntensity: 0.4 }),
+  disc: std(0xe5bfb3, 0, 0.45, { vertexColors: true, envMapIntensity: 0.4 }),
   dura: std(0xdfe4ec, 0, 0.24, { envMapIntensity: 0.9, transparent: true, opacity: 0.66, depthWrite: false, clearcoat: 0.7, clearcoatRoughness: 0.16 }),
   cord: std(0xefe6d8, 0, 0.42, { envMapIntensity: 0.35 }), rootlet: std(0xf2e7c4, 0, 0.45, { envMapIntensity: 0.3 }),
   pialA: std(0xb4352c, 0, 0.32, { envMapIntensity: 0.4 }), pialV: std(0x6b3248, 0, 0.34, { envMapIntensity: 0.4 }),
   dent: std(0xf4f1ea, 0, 0.5, { transparent: true, opacity: 0.5, depthWrite: false, side: T.DoubleSide }),
   nerveT: std(0xf0dc90, 0, 0.45, { transparent: true, opacity: 0.42, depthWrite: false, envMapIntensity: 0.3 }),
-  root: std(0xecd486, 0, 0.36, { envMapIntensity: 0.45, clearcoat: 0.65, clearcoatRoughness: 0.18 }), drg: std(0xe4bf62, 0, 0.38, { envMapIntensity: 0.45, clearcoat: 0.65, clearcoatRoughness: 0.18 }),
+  root: std(0xf3ca63, 0, 0.38, { envMapIntensity: 0.45, clearcoat: 0.65, clearcoatRoughness: 0.18 }), drg: std(0xe5a73d, 0, 0.34, { envMapIntensity: 0.45, clearcoat: 0.65, clearcoatRoughness: 0.18 }),
   rootHl: std(0xffd75e, 0, 0.4, { emissive: 0x7a5200, emissiveIntensity: 0.9 }),
-  va: std(0xa42f29, 0, 0.3, { envMapIntensity: 0.6, clearcoat: 0.85, clearcoatRoughness: 0.14 }), vaHl: std(0xe0453a, 0, 0.3, { emissive: 0x6a0a05, emissiveIntensity: 0.8 }),
-  vein: std(0x43407e, 0, 0.26, { envMapIntensity: 0.65, clearcoat: 0.85, clearcoatRoughness: 0.12 }), veinC: std(0x7d6a5c, 0, 0.6),
+  va: std(0xb12623, 0, 0.34, { envMapIntensity: 0.46, clearcoat: 0.5, clearcoatRoughness: 0.22 }), vaHl: std(0xe0453a, 0, 0.3, { emissive: 0x6a0a05, emissiveIntensity: 0.8 }),
+  vein: std(0x28528c, 0, 0.29, { envMapIntensity: 0.65, clearcoat: 0.85, clearcoatRoughness: 0.12 }), veinC: std(0x7d6a5c, 0, 0.6),
   membrane: std(0xe7dcc2, 0, 0.72, { transparent: true, opacity: 0.6, depthWrite: false, side: T.DoubleSide, envMapIntensity: 0.25 }),
   muscle: std(0xa9463b, 0, 0.5, { envMapIntensity: 0.3 }), muscleDeep: std(0x93392f, 0, 0.55, { envMapIntensity: 0.3 }),
   skin: std(0xe9bfa2, 0, 0.6, { side: T.DoubleSide }),
   blood: std(0x8c1d1a, 0, 0.18, { envMapIntensity: 0.8, transparent: true, opacity: 0.92 }),
   steel: std(0xd6dce2, 1.0, 0.24), steelD: std(0xa9b2bb, 1.0, 0.42), steelS: std(0xc2c9d0, 1.0, 0.33),
   grip: std(0x2f3a48, 0.25, 0.55), gripBlue: std(0x1f6fb2, 0.35, 0.4), noir: std(0x22262b, 0.55, 0.45), gold: std(0xc99a3a, 1.0, 0.3),
-  ti: std(0xa4aeb8, 1.0, 0.36), tiC2: std(0x3e9c86, 0.85, 0.3), tiC1: std(0x9a4fa8, 0.85, 0.3), rod: std(0xcfd5db, 1.0, 0.22),
+  ti: std(0xa4b6c4, 0.92, 0.28), tiC2: std(0x56b6ad, 0.81, 0.29), tiC1: std(0x5d97d1, 0.78, 0.29), rod: std(0xc3d1db, 0.92, 0.21),
   alu: std(0xdadde1, 0.92, 0.3), aluD: std(0xaeb3b9, 0.9, 0.4), batt: std(0x232528, 0.15, 0.62), battL: std(0x5d636b, 0.3, 0.5), blueAno: std(0x1f78c8, 0.85, 0.28),
   niti: std(0xb7b2aa, 0.88, 0.3), drillBit: std(0xe3e7ea, 1.0, 0.18, { side: T.DoubleSide }),
   holeBottom: std(0x5c241a, 0, 0.9, { envMapIntensity: 0.0 }),
@@ -113,11 +131,11 @@ M.skin.onBeforeCompile = sh => {
   sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = transformed;');
   sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('vec4 diffuseColor = vec4( diffuse, opacity );', [
     'float wx = abs(vWP.x), wy = vWP.y;',
-    'float inWin = (1.0 - step(46.0, wx)) * step(-58.0, wy) * (1.0 - step(96.0, wy));',
-    'float band = inWin * clamp(step(43.0, wx) + step(wy, -54.5) + step(92.5, wy), 0.0, 1.0);',
-    'vec3 prep = vec3(0.80, 0.58, 0.46);',
-    'vec3 drape = vec3(0.27, 0.53, 0.60) * (0.93 + 0.07 * sin(vWP.x * 0.17 + vWP.y * 0.04));',
-    'vec3 col = mix(drape, prep, inWin); col = mix(col, vec3(0.70, 0.80, 0.82), band);',
+    'vec2 corner = abs(vWP.xy - vec2(0.,19.)) - vec2(35.,66.); float rimDist = length(max(corner,vec2(0.))) + min(max(corner.x,corner.y),0.) - 11.; float inWin = 1.0 - smoothstep(-.25,.25,rimDist);',
+    'float band = inWin * smoothstep(-3.3,-2.7,rimDist);',
+    'vec3 prep = vec3(.71,.438,.313) * (1.0 - .28 * smoothstep(-6.3,-2.7,rimDist));',
+    'vec3 drape = vec3(0.095, 0.33, 0.39) * (0.93 + 0.07 * sin(vWP.x * 0.17 + vWP.y * 0.04));',
+    'vec3 col = mix(drape, prep, inWin); col = mix(col, vec3(.255,.525,.55) * (0.85+.22*sin(rimDist*1.95)), band);',
     'vec4 diffuseColor = vec4( gl_FrontFacing ? col : vec3( 0.95, 0.83, 0.50 ), opacity );'].join('\n'));
 };
 M.skin.customProgramCacheKey = () => 'skinH4';
@@ -141,7 +159,7 @@ function fibres(mat, key, expr) {
 fibres(M.dura, 'dura', '0.95 + 0.05 * sin((vFP.x * 1.7 + vFP.z * 2.3) * 3.0 + sin(vFP.y * 0.45) * 2.0)');
 fibres(M.membrane, 'memb', '0.9 + 0.1 * sin(vFP.x * 4.2 + sin(vFP.y * 0.9) * 1.6) * sin(vFP.x * 1.3 + 0.7)');
 fibres(M.cord, 'cord', '0.97 + 0.03 * sin(vFP.y * 1.9 + vFP.x * 0.8)');
-const outlineMats = {};
+let ink = false; const outlineMats = {};
 function outlineMat(w, color) {
   const k = w + '_' + color; if (outlineMats[k]) return outlineMats[k];
   const m = new T.MeshBasicMaterial({ color, side: T.BackSide, toneMapped: false });
@@ -149,7 +167,7 @@ function outlineMat(w, color) {
   m.customProgramCacheKey = () => 'ol' + k; outlineMats[k] = m; return m;
 }
 function addOutline(mesh, w = 0.32, color = 0x4b3f31) {
-  w = w * 0.6; const o = new T.Mesh(mesh.geometry, outlineMat(w, color)); o.userData.outline = true; o.raycast = () => {}; mesh.add(o); mesh.userData.ol = o; return o;
+  w = w * 0.46; const o = new T.Mesh(mesh.geometry, outlineMat(w, color)); o.userData.outline = true; o.userData.ink = true; o.visible = ink; o.raycast = () => {}; mesh.add(o); mesh.userData.ol = o; return o;
 }
 // C-arm materials: multiply blending, density adds up through overlapping surfaces (linear values, see lesson B10)
 const xm = (c, extra = {}) => { const m = new T.MeshBasicMaterial(Object.assign({ toneMapped: false, transparent: true, blending: T.MultiplyBlending, premultipliedAlpha: true, depthWrite: false, depthTest: false, side: T.DoubleSide }, extra)); m.color.setRGB(((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255); return m; };
@@ -161,7 +179,7 @@ const HOLE_U = { nHoles: { value: 0 }, holeP: { value: [new T.Vector4(), new T.V
     prev(sh); sh.uniforms.nHoles = HOLE_U.nHoles; sh.uniforms.holeP = HOLE_U.holeP; sh.uniforms.holeD = HOLE_U.holeD;
     sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos;').replace('#include <project_vertex>', '#include <project_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
     sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nuniform int nHoles;\nuniform vec4 holeP[4];\nuniform vec4 holeD[4];')
-      .replace('vec4 diffuseColor = vec4( diffuse', 'for (int i = 0; i < 4; i++) { if (i >= nHoles) break; vec3 hq = vWPos - holeP[i].xyz; float ht = dot(hq, holeD[i].xyz); if (ht > -3.0 && ht < holeD[i].w) { if (length(hq - ht * holeD[i].xyz) < holeP[i].w) discard; } }\nvec4 diffuseColor = vec4( diffuse');
+      .replace('vec4 diffuseColor = vec4( diffuse', 'for (int i = 0; i < 4; i++) { if (i >= nHoles) break; vec3 hq = vWPos - holeP[i].xyz; float ht = dot(hq, holeD[i].xyz); if (ht > -3.0 && ht < holeD[i].w) { float wall = length(hq - ht * holeD[i].xyz) - holeP[i].w; if (wall < 0.0) discard; boneTint *= mix(vec3(0.52,0.27,0.16), vec3(1.0),smoothstep(0.0,0.42,wall)); } }\nvec4 diffuseColor = vec4( diffuse');
   };
   mat.customProgramCacheKey = () => prevKey() + '_holes';
 })(M.bone);
@@ -183,7 +201,7 @@ function geomOf(o) {
   const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setIndex(new T.BufferAttribute(f, 1));
   g.computeVertexNormals();
   const col = new Float32Array(v.length);
-  if (o.ao) { const ao = new Uint8Array(buf(o.ao)); for (let i = 0; i < ao.length; i++) { const t = 0.42 + 0.58 * ao[i] / 255; col[i * 3] = t; col[i * 3 + 1] = t; col[i * 3 + 2] = t; } } else col.fill(1);
+  if (o.ao) { const ao = new Uint8Array(buf(o.ao)); for (let i = 0; i < ao.length; i++) { const t = 0.225 + 0.775 * Math.pow(ao[i] / 255, 1.35); col[i * 3] = t; col[i * 3 + 1] = t; col[i * 3 + 2] = t; } } else col.fill(1);
   g.setAttribute('color', new T.BufferAttribute(col, 3));
   return g;
 }
@@ -295,7 +313,7 @@ A.cord = new T.Mesh(profTube(-50, 40, 0.8, 64, (y, a) => { const p = cordPt(y, a
 A.VA = {}; A.root = {}; A.drg = {}; A.gon = {}; A.vr = {}; A.plexus = {};
 for (const sd of [-1, 1]) {
   const s = String(sd);
-  const va = new T.Mesh(varTube(LM.VA[s], LM.VAr[s], 220, 16), M.va); va.userData.side = sd; gVasc.add(va); addOutline(va, 0.22, 0x5a1d18); A.VA[sd] = va;
+  const va = new T.Mesh(varTube(LM.VA[s], LM.VAr[s], 260, 28), M.va); va.userData.side = sd; gVasc.add(va); addOutline(va, 0.22, 0x5a1d18); A.VA[sd] = va;
   const rt = new T.Mesh(tubeGeo(LM.root[s], 1.2, 30), M.root); gNeural.add(rt); A.root[sd] = rt;
   const dg = new T.Mesh(new T.SphereGeometry(1, 22, 14), M.drg); dg.scale.set(3.4, 2.3, 2.5); dg.position.copy(VA_(LM.drg[s])); gNeural.add(dg); A.drg[sd] = dg;
   const go = new T.Mesh(tubeGeo(LM.gon[s], 0.42, 60, 6), M.nerveT); go.renderOrder = 2; gNeural.add(go); A.gon[sd] = go; // greater occipital nerve: thin and translucent, lateral, within the retracted muscles
@@ -584,19 +602,24 @@ function arcRing(r1, r2, a0, a1, h, m) {
   for (let i = n; i >= 0; i--) { const a = lerp(a0, a1, i / n); s.lineTo(r1 * Math.cos(a), r1 * Math.sin(a)); }
   const g = new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: 0.2, bevelThickness: 0.2, bevelSegments: 1, curveSegments: 4 }); g.rotateX(-Math.PI / 2); return new T.Mesh(g, m);
 }
+/* [Didactic assumption] The pivot is the recorded head centre. Keep the 4.8 mm
+   bearing offset and the original 2.4 mm cup height. Both tulips of a pair swivel
+   into a common normal plane, so the distance between saddle centres is unchanged. */
+const SEAT={radius:1.75, arm:4.8, floor:2.4};
+const cupOffset=SEAT.arm-SEAT.radius-SEAT.floor;
 function makeScrew(len, shank, tulipMat) { // tip at y = -len, head centre at y = 0; shank = smooth part below the head (mm)
   const g = new T.Group(), r0 = 1.75, rc = 1.25;
   const core = lathe([[0, -len], [0.7, -len + 0.6], [rc, -len + 2.5], [rc, -shank - 0.5], [r0 * 0.88, -shank], [r0 * 0.88, -1.5], [1.6, -0.6], [1.6, 0], [0, 0]], M.ti, 20);
   const thEnd = -shank - 1.2, pts = [], pitch = 1.25, n = Math.round((thEnd + len - 0.8) / pitch * 12);
   for (let i = 0; i <= n; i++) { const y = -len + 0.8 + (thEnd + len - 0.8) * i / n, a = (y + len) / pitch * Math.PI * 2; const r = y < -len + 3 ? lerp(0.9, r0 - 0.25, (y + len - 0.8) / 2.2) : r0 - 0.25; pts.push(V(r * Math.cos(a), y, r * Math.sin(a))); }
   g.add(core, new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), n, 0.32, 5), M.ti));
-  const ball = sph(2.4, M.ti, 18); ball.position.y = 0.8; g.add(ball);
-  const tul = new T.Group(); tul.position.y = 0.4;
+  const ball = sph(2.4, M.ti, 18); ball.position.y = 0; g.add(ball);
+  const tul = new T.Group(); tul.position.y = cupOffset;
   const base = lathe([[2.1, 0], [3.6, 0], [4.1, 0.9], [4.2, 2.4], [2.6, 2.4], [2.1, 1.4]], tulipMat, 26);
   const arm1 = arcRing(2.6, 4.2, rad(32), rad(148), 8.2, tulipMat); arm1.position.y = 2.4;
   const arm2 = arcRing(2.6, 4.2, rad(212), rad(328), 8.2, tulipMat); arm2.position.y = 2.4;
   for (let k = 0; k < 4; k++) for (const [a0, a1] of [[rad(36), rad(144)], [rad(216), rad(324)]]) { const th = arcRing(2.55, 2.85, a0, a1, 0.35, M.steelD); th.position.y = 4.6 + k * 1.2; tul.add(th); }
-  const set = lathe([[0, 0], [2.45, 0], [2.5, 2.4], [1.4, 2.4], [1.4, 1.2], [0, 1.2]], M.gold, 6); set.position.y = 7.4; set.visible = false;
+  const set = lathe([[0, 0], [2.45, 0], [2.5, 2.4], [1.4, 2.4], [1.4, 1.2], [0, 1.2]], M.gold, 6); set.position.y = SEAT.floor + 2*SEAT.radius; set.visible = false;
   tul.add(base, arm1, arm2, set);
   g.add(tul); g.userData = { tulip: tul, set, len, shank, label: (shank ? 'Polyaxial screw 3.5 × ' + len + ' mm, ' + shank + ' mm smooth shank' : 'Polyaxial screw 3.5 × ' + len + ' mm, full thread') };
   tag(g, 'metal'); return g;
@@ -666,8 +689,8 @@ M.wound.onBeforeCompile = sh => {
   sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vW;\nvarying vec3 vBW;\nuniform vec3 uCDerm, uCFat, uCSept, uCMus, uCFas, uBCol;\nuniform float uStainZ;\nuniform sampler2D uBMap;\nuniform vec4 uBRect;' + FXGL)
     .replace('#include <color_fragment>', `#include <color_fragment>
     float wdz = vW.x, wtf = vW.y; vec3 wp = vBW; float wpx = length(fwidth(wp.yz)) + 1e-4;
-    vec2 wv = fxVor(wp.yz / 2.6 + 3.0); float wsep = (1.0 - smoothstep(0.03, 0.15, wv.x)) * (1.0 - smoothstep(0.25, 0.7, wpx / 2.6));
-    vec3 wfat = mix(uCFat * (0.8 + 0.34 * wv.y), uCSept, wsep * 0.75);
+    vec2 wv = fxVor(wp.yz / 2.6 + 3.0 + .38 * fxN3(wp * .9)); float wsep = (1.0 - smoothstep(0.03, 0.15, wv.x)) * (1.0 - smoothstep(0.25, 0.7, wpx / 2.6));
+    vec3 wfat = mix(uCFat * (.67 + .3 * wv.y + .34*smoothstep(.03,.46,wv.x)), uCSept, wsep * .36);
     float wk1 = 1.0 - smoothstep(0.15, 0.45, wpx / 0.6), wf1 = fxN3(vec3(wp.x / 0.6, wp.z / 0.6, wp.y / 15.0)), wf2 = fxN3(vec3(wp.x / 2.8, wp.z / 2.8, wp.y / 48.0) + 7.0);
     float wgr = (1.0 - smoothstep(0.0, 0.08, abs(wf2 - 0.5))) * (1.0 - smoothstep(0.2, 0.6, wpx / 1.2));
     vec3 wmus = uCMus * (1.0 + 0.36 * wk1 * (wf1 - 0.5) * 2.0) * (0.8 + 0.42 * wf2) * (1.0 - 0.3 * wgr);
@@ -678,7 +701,14 @@ M.wound.onBeforeCompile = sh => {
     vec2 wuv = clamp((vec2(wp.x * 0.93, wp.y) - uBRect.xy) * uBRect.zw, 0.0, 1.0);
     float wst = (1.0 - smoothstep(uStainZ - 0.6, uStainZ + 1.0, wp.z + (fxN3(wp * 0.7) - 0.5) * 2.4)) * smoothstep(0.25, 0.7, texture2D(uBMap, wuv).r);
     wcol = mix(wcol, uBCol * (0.7 + 0.5 * wf2), wst * 0.85);
-    diffuseColor.rgb = wcol;`)
+    diffuseColor.rgb = wcol * (.94+.12*fxN3(wp * 1.8));`)
+    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
+    float reliefW = mix(.23*smoothstep(.018,.58,wv.x),.24*wf1+.25*wf2,wtM) * wtD * (1.-.61*wst);
+    vec3 wx0=dFdx(-vViewPosition), wy0=dFdy(-vViewPosition);
+    vec3 qxW=cross(wy0,normal),qyW=cross(normal,wx0);
+    float detW=dot(wx0,qxW);
+    vec3 gradW=sign(detW)*(dFdx(reliefW)*qxW+dFdy(reliefW)*qyW);
+    normal=normalize(normal-gradW/max(abs(detW),.00001));`)
     .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(mix(0.44, 0.58, wtM), 0.2, wst);');
 };
 M.wound.customProgramCacheKey = () => 'wound03';
@@ -713,7 +743,7 @@ for (const sd of [-1, 1]) {
 const BED = {}; const BEDN = { NY: 56, NX: 7 };
 for (const sd of [-1, 1]) {
   const nv = (BEDN.NY + 1) * (BEDN.NX + 1), g = new T.BufferGeometry(), idx = [];
-  g.setAttribute('position', new T.BufferAttribute(new Float32Array(nv * 3), 3)); g.setAttribute('aW', new T.BufferAttribute(new Float32Array(nv * 2).fill(60), 2));
+  g.setAttribute('position', new T.BufferAttribute(new Float32Array(nv * 3), 3)); g.setAttribute('aW', new T.BufferAttribute(Float32Array.from({length:nv * 2},(_,i)=>i%2?9:60), 2));
   for (let j = 0; j < BEDN.NY; j++) for (let i = 0; i < BEDN.NX; i++) { const a = j * (BEDN.NX + 1) + i, c = a + BEDN.NX + 1; if (sd > 0) idx.push(a, a + 1, c, a + 1, c + 1, c); else idx.push(a, c, a + 1, a + 1, c, c + 1); }
   g.setIndex(idx); const m = new T.Mesh(g, M.wound); m.raycast = () => {}; m.receiveShadow = true; m.frustumCulled = false; gWound.add(m); BED[sd] = m;
 }
@@ -811,7 +841,13 @@ const BLD = (() => {
       .replace('#include <color_fragment>', `#include <color_fragment>
       vec2 puv = (vBW.xy - uBRect.xy) * uBRect.zw; if (puv.x < 0.0 || puv.x > 1.0 || puv.y < 0.0 || puv.y > 1.0) discard;
       vec4 pm = texture2D(uBMap, puv); if (pm.b < 0.4) discard;
-      float pdep = uLvl - (pm.g * 96.0 - 16.0); diffuseColor.rgb = mix(uPC1, uPC2, smoothstep(0.2, 3.5, pdep));`)
+      float pdep = uLvl - (pm.g * 96.0 - 16.0); diffuseColor.rgb = mix(uPC1, uPC2, smoothstep(0.2, 3.5, pdep));
+      if (uPC1.b > uPC1.r) {
+        float shore = 1.0 - smoothstep(0.45,0.76,pm.b);
+        float crest = pow(1.0-abs(dot(normalize(vViewPosition),mat3(viewMatrix)*vec3(0.,0.,1.))),3.);
+        diffuseColor.rgb += vec3(.32,.68,.78) * (shore + crest);
+        diffuseColor.a = mix(0.61,0.93,shore);
+      }`)
       .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
       { vec2 pe = vec2(0.3, 0.0); float phx = poolH(vBW.xy + pe.xy) - poolH(vBW.xy - pe.xy), phy = poolH(vBW.xy + pe.yx) - poolH(vBW.xy - pe.yx);
         normal = normalize(mat3(viewMatrix) * normalize(vec3(-phx / 0.6, -phy / 0.6, 1.0))); if (!gl_FrontFacing) normal = -normal; geometryNormal = normal; }`);
@@ -944,9 +980,9 @@ const BLD = (() => {
       /* colours are linear values (the renderer converts to sRGB): arterial blood bright, venous blood dark */
       const art = o.kind === 'art'; mat.color.setRGB(art ? 0.36 : 0.13, art ? 0.008 : 0.005, art ? 0.01 : 0.014); jmat.color.copy(mat.color);
       const csf = o.kind === 'csf'; /* cerebrospinal fluid: clear, watery, no stain */
-      mat.transparent = csf; mat.opacity = csf ? 0.74 : 1; pmat.transparent = csf; pmat.opacity = csf ? 0.52 : 1; pmat.depthWrite = !csf; mat.needsUpdate = true; pmat.needsUpdate = true;
+      mat.transparent = csf; mat.opacity = csf ? 0.74 : 1; pmat.transparent = csf; pmat.opacity = csf ? 0.67 : 1; pmat.depthWrite = !csf; mat.needsUpdate = true; pmat.needsUpdate = true;
       if (csf) mat.color.setRGB(0.78, 0.86, 0.88);
-      PU.uPC1.value.setRGB(art ? 0.26 : 0.1, art ? 0.007 : 0.004, art ? 0.009 : 0.012); PU.uPC2.value.setRGB(art ? 0.085 : 0.032, 0.002, art ? 0.004 : 0.007); if (csf) { PU.uPC1.value.setRGB(0.72, 0.84, 0.88); PU.uPC2.value.setRGB(0.42, 0.6, 0.7); } BU.uBCol.value.setRGB(0.26, 0.018, 0.02); req();
+      PU.uPC1.value.setRGB(art ? 0.26 : 0.1, art ? 0.007 : 0.004, art ? 0.009 : 0.012); PU.uPC2.value.setRGB(art ? 0.085 : 0.032, 0.002, art ? 0.004 : 0.007); if (csf) { PU.uPC1.value.setRGB(0.20, 0.55, 0.67); PU.uPC2.value.setRGB(0.07, 0.23, 0.34); } BU.uBCol.value.setRGB(0.26, 0.018, 0.02); req();
     },
     stop() { B.on = false; updJets(); }, suction(v) { B.suck = v; },
     dry() { jets.forEach(J => { J.m.visible = false; }); B.on = false; B.suck = 0; B.level = B.base; pool.visible = false; wet.fill(0); thin(); req(); },
@@ -1015,48 +1051,20 @@ function addLabel(text, obj, local, cls = '') {
 function removeLabel(L) { const i = labels.indexOf(L); if (i >= 0) labels.splice(i, 1); L.el.remove(); if (L.ln) L.ln.remove(); if (L.dot) L.dot.remove(); }
 const vaL = LM.VA['-1'], vaPt = vaL[Math.round(vaL.length * 0.68)];
 const anatLabels = [
+  addLabel('Anterior tubercle', A.C1, VA_(LM.C1_ant_tub), 'anat'),
+  addLabel('Dens', A.C2, VA_(LM.C2_dens), 'anat'),
+  addLabel('Spinous process', A.C2, VA_(LM.C2_spinous), 'anat'),
   addLabel('C1 (atlas)', A.C1, V(-34, 14, 6), 'anat'), addLabel('C2 (axis)', A.C2, V(-22, -14, 14), 'anat'), addLabel('Occiput', A.OCC, V(-40, 70, 50), 'anat'),
   addLabel('Vertebral artery', A.VA[-1], VA_(vaPt), 'anat vessel'), addLabel('C2 root and ganglion', A.drg[-1], V(-0.6, -0.6, 0.6), 'anat neural'),
   addLabel('Venous plexus', A.plexus[-1], V(-25, -1, 6), 'anat vessel'), addLabel('Dura', A.dura, V(3, -16, 12), 'anat neural'),
   addLabel('C1/2 joint', A.C1, VA_(LM.joint['-1'].lat), 'anat'), addLabel('Posterior tubercle C1', A.C1, VA_(LM.C1_post_tub), 'anat')
 ];
 let showAnat = true;
-const STEP_LABELS = { 0: ['C1 (atlas)', 'C2 (axis)', 'Occiput'], 1: ['Occiput', 'C2 (axis)'], 2: ['C1 (atlas)', 'C2 (axis)', 'Vertebral artery', 'Posterior tubercle C1'], 3: ['C2 (axis)', 'Dura'], 4: ['C2 (axis)', 'Vertebral artery'],
-  5: ['Venous plexus', 'C2 root and ganglion', 'C1/2 joint'], 6: ['C1 (atlas)', 'Vertebral artery', 'C2 root and ganglion'], 7: ['C1 (atlas)', 'C2 (axis)'], 8: ['C1 (atlas)', 'C2 (axis)'], 9: ['C1/2 joint', 'C2 root and ganglion'], 10: ['C1 (atlas)', 'C2 (axis)', 'Occiput'], 11: [] };
+const STEP_LABELS = { 0: ['C1 (atlas)', 'C2 (axis)', 'Vertebral artery', 'C2 root and ganglion'], 1: ['Occiput', 'C2 (axis)'], 2: ['C1 (atlas)', 'C2 (axis)', 'Vertebral artery', 'Posterior tubercle C1'], 3: ['C2 (axis)', 'Dura'], 4: ['C2 (axis)', 'Vertebral artery'],
+  5: ['Venous plexus', 'C2 root and ganglion', 'C1/2 joint'], 6: ['C1 (atlas)', 'Vertebral artery', 'C2 root and ganglion'], 7: ['C1 (atlas)', 'C2 (axis)'], 8: ['C1 (atlas)', 'C2 (axis)'], 9: ['C1/2 joint', 'C2 root and ganglion'], 10: ['C1 (atlas)', 'C2 (axis)', 'Vertebral artery'], 11: ['C1 (atlas)', 'C2 (axis)'] };
 const _v = new T.Vector3();
 function visibleDeep(o) { while (o) { if (!o.visible) return false; o = o.parent; } return true; }
-function updateLabels() {
-  const w = host.clientWidth, h = host.clientHeight, shown = [];
-  for (const L of labels) {
-    const isAnat = L.el.classList.contains('anat');
-    const hide = () => { L.el.style.display = 'none'; L.ln.style.display = 'none'; L.dot.style.display = 'none'; };
-    if ((isAnat && (!showAnat || !(STEP_LABELS[S.step] || []).includes(L.el.textContent))) || !visibleDeep(L.obj) || fluoro) { hide(); continue; }
-    L.obj.localToWorld(_v.copy(L.local)); _v.project(camera);
-    if (_v.z > 1 || Math.abs(_v.x) > 1.05 || Math.abs(_v.y) > 1.05) { hide(); continue; }
-    L.el.style.display = ''; L.ln.style.display = ''; L.dot.style.display = '';
-    shown.push({ L, px: (_v.x + 1) / 2 * w, py: (1 - _v.y) / 2 * h, bw: L.el.offsetWidth || 90, bh: L.el.offsetHeight || 20, dy: 0 });
-  }
-  // keep labels from overlapping: push later boxes down below the ones already placed (box = label rectangle at px + 22, py - 24)
-  shown.sort((a, b) => a.py - b.py);
-  for (let i = 0; i < shown.length; i++) {
-    const A1 = shown[i];
-    for (let it = 0; it < 6; it++) {
-      let moved = false;
-      for (let j = 0; j < i; j++) {
-        const B1 = shown[j], ax = A1.px + 22, ay = A1.py - 24 + A1.dy, bx = B1.px + 22, by = B1.py - 24 + B1.dy;
-        if (ax < bx + B1.bw + 4 && bx < ax + A1.bw + 4 && ay < by + B1.bh + 3 && by < ay + A1.bh + 3) { A1.dy = by + B1.bh + 3 - (A1.py - 24); moved = true; }
-      }
-      if (!moved) break;
-    }
-  }
-  for (const o of shown) {
-    const { L, px, py, dy } = o;
-    L.el.style.transform = `translate(${px.toFixed(1)}px,${(py + dy).toFixed(1)}px)`;
-    L.ln.setAttribute('x1', px.toFixed(1)); L.ln.setAttribute('y1', py.toFixed(1)); L.ln.setAttribute('x2', (px + 22).toFixed(1)); L.ln.setAttribute('y2', (py + dy - 14).toFixed(1));
-    L.dot.setAttribute('cx', px.toFixed(1)); L.dot.setAttribute('cy', py.toFixed(1));
-  }
-}
-
+/* Surface callouts are placed in studio.js. */
 /* ---------------- instruments in the scene ---------------- */
 function placeAlong(o, tip, dirOut, roll = 0) { o.position.copy(tip); o.quaternion.setFromUnitVectors(V(0, 1, 0), dirOut.clone().normalize()); if (roll) o.rotateY(roll); }
 function alignRoll(o, localAxis, worldDir) {
@@ -1164,10 +1172,11 @@ function evalTraj(key, sd, e, a, b, L, t0 = 6) {
     where = Object.entries(comp).sort((x, y) => y[1] - x[1])[0][0];
   }
   const status = va < 0 ? 'va' : minC >= -0.3 ? 'ok' : minC >= -1.0 ? 'contact' : 'breach'; // -0.3 mm: grid tolerance of the 1 mm distance field [didactic]
-  return { minC, where, va, status, tExit, d, L };
+  return { minC, where, va, status, tExit, d, L, narrowAt:worst ? worst.t : null };
 }
 function trajText(key, r) {
   if (r.status === 'va') return 'Vertebral artery in the path of the screw.';
+  if (r.status === 'ok' && r.minC < 0) return 'Within model grid tolerance. Sampled margin ' + fmtSigned(r.minC) + ' mm.';
   if (r.status === 'ok') return 'Contained in bone, ' + r.minC.toFixed(1) + ' mm clearance around a 3.5 mm screw.';
   if (r.status === 'contact') return 'Cortical contact (' + (-r.minC).toFixed(1) + ' mm): ' + BREACH_TXT[key][r.where] + '. Acceptable.';
   return 'Breach of ' + (-r.minC).toFixed(1) + ' mm through the ' + BREACH_TXT[key][r.where] + '.';
@@ -1178,11 +1187,11 @@ function drawTraj() {
   if (!traj.line) { traj.line = new T.Group(); traj.line.add(unitCyl(0.45, M.trajOk), unitCyl(0.28, M.trajOk)); gInst.add(traj.line); }
   const r = evalTraj(traj.key, traj.sd, traj.e, traj.a, traj.b, traj.depth || traj.L), d = r.d;
   const mat = r.status === 'ok' ? M.trajOk : r.status === 'contact' ? M.trajWarn : M.trajBad;
-  traj.line.children[0].material = mat; traj.line.children[1].material = M.trajOk;
+  traj.line.children[0].material = mat; traj.line.children[1].material = mat;
   stretch(traj.line.children[0], traj.e, traj.e.clone().addScaledVector(d, traj.depth || traj.L)); stretch(traj.line.children[1], traj.e, traj.e.clone().addScaledVector(d, -55));
-  traj.line.visible = true; traj.res = r; req(); return r;
+  traj.line.visible = true; traj.res = r; if (!fast) refreshPath(); req(); return r;
 }
-function hideTraj() { if (traj.line) traj.line.visible = false; traj.on = false; req(); }
+function hideTraj() { if (traj.line) traj.line.visible = false; traj.on = false; if (!fast) refreshPath(); req(); }
 // end point on the lateral image for C1: posterior cortex of the anterior tubercle [model geometry: canal ray at y = 8 mm]
 const C1_ANT_POST_CORTEX_Z = LM.c1depth.tubPostZ, C1_ARCH_ANT_Z = LM.c1depth.archAntZ;
 function exitDepth(key, e, d, L) { // first depth at which the drill leaves the bone again (anterior cortex), null if it stays inside
@@ -1210,11 +1219,11 @@ function c2DepthEval(e, d, depth) {
 /* ---------------- C-arm, views, ghost, soft-tissue policy ---------------- */
 let ghost = false, softOn = true, softAuto = true; const camMem = {};
 function setFluoro(mode) {
-  if (mode === fluoro) return;
+  if (mode === fluoro || LAB.study) return;
   camTok++;
   if (!fluoro && mode) { camMem.p = camera.position.clone(); camMem.t = controls.target.clone(); camMem.fov = camera.fov; }
   fluoro = mode; camera.layers.set(mode ? 1 : 0);
-  document.body.classList.toggle('fluoro', !!mode);
+  document.body.classList.toggle('fluoro', !!mode); $('#readout').textContent = mode === 'lat' ? 'LIVE · LAT' : 'LIVE · AP'; applyContext();
   scene.background = mode ? new T.Color(0xd8d8d5) : null; resize();
   if (mode === 'ap') { camera.position.set(0, 4, 900); controls.target.set(0, 4, 0); camera.fov = 13; camera.up.set(0, 1, 0); }
   else if (mode === 'lat') { camera.position.set(-900, 4, 4); controls.target.set(0, 4, 4); camera.fov = 13; }
@@ -1225,6 +1234,7 @@ X.lucent = new T.MeshBasicMaterial({ color: 0x2a2a2a, toneMapped: false, transpa
 const XR = { n: 512, cam: new T.PerspectiveCamera(12, 1, 100, 3000), rt: null, pix: null, last: {} };
 XR.cam.layers.set(1);
 function xrayShot(view, count = true, show = true) {
+  if (LAB.study) return;
   if (!XR.rt) { XR.rt = new T.WebGLRenderTarget(XR.n, XR.n); XR.pix = new Uint8Array(XR.n * XR.n * 4); }
   const c = view === 'ap' ? [V(0, 4, 900), V(0, 4, 0)] : [V(-900, 4, 4), V(0, 4, 4)];
   XR.cam.position.copy(c[0]); XR.cam.up.set(0, 1, 0); XR.cam.lookAt(c[1]); XR.cam.updateMatrixWorld();
@@ -1243,7 +1253,7 @@ function xrayShot(view, count = true, show = true) {
   }
   ctx.putImageData(img, 0, 0); ctx.fillStyle = '#f4f4f4'; ctx.font = 'bold 28px sans-serif'; ctx.fillText(view === 'ap' ? 'R' : 'L', 34, 68);
   if (count && !fast) { RES.shots++; S.shot[view]++; }
-  XR.last[view] = true; if (!fast && show) showXR(); cv.parentElement.classList.remove('flash'); void cv.offsetWidth; cv.parentElement.classList.add('flash');
+  XR.last[view] = true; $('#bXrayLast').disabled = false; if (!fast && show) showXR(); cv.parentElement.classList.remove('flash'); void cv.offsetWidth; cv.parentElement.classList.add('flash');
   const lbl = document.getElementById('xrCount'); if (lbl) lbl.textContent = RES.shots + ' shot' + (RES.shots === 1 ? '' : 's');
   const stl = document.getElementById('xrState'); if (stl && typeof xrStateText === 'function') stl.textContent = xrStateText();
   hud();
@@ -1251,12 +1261,12 @@ function xrayShot(view, count = true, show = true) {
 function showXR() { document.getElementById('xr').classList.add('show'); document.getElementById('xrbg').classList.add('show'); }
 function hideXR() { document.getElementById('xr').classList.remove('show'); document.getElementById('xrbg').classList.remove('show'); }
 function setGhost(on) {
-  ghost = on; [M.bone, M.boneCtx, M.skull].forEach(m => { m.transparent = on; m.opacity = on ? 0.3 : 1; m.depthWrite = !on; m.needsUpdate = true; });
-  world.traverse(o => { if (o.userData.outline && o.parent && [M.bone, M.boneCtx, M.skull].includes(o.parent.material)) o.visible = !on; });
+  ghost = on; [M.bone, M.boneCtx, M.skull].forEach(m => { m.transparent = on; m.opacity = on ? 0.225 : 1; m.depthWrite = !on; m.needsUpdate = true; });
+  world.traverse(o => { if (o.userData.ink && o.parent && [M.bone, M.boneCtx, M.skull].includes(o.parent.material)) o.visible = ink && !on; });
   syncToolbar(); req();
 }
 const VIEWS = {
-  overview: { p: V(-330, 170, 470), t: V(0, 18, 30) },
+  overview: { p: V(-154, 55, 218), t: V(0, 4, 7) },
   incision: { p: V(150, 70, 380), t: V(0, 18, 45) },
   wound: { p: V(-80, 50, 230), t: V(0, 4, 22) },
   surgeon: { p: V(-70, -25, 160), t: V(-8, 0, 8) },
@@ -1280,15 +1290,19 @@ const VIEWS_S = {
 let curView = 'overview', camTok = 0; const axialClip = new T.Plane(V(0, -1, 0), 21);
 function applySoft() { /* situs: skin, drape, muscles, wound walls and retractors together, in every view and closed to all sides; off: bones, nerves and vessels only */
   const on = softOn; situsOn = on; gMus.visible = on; A.skin.visible = false; A.skinP[-1].visible = A.skinP[1].visible = on; DRAPE.visible = on; gWound.visible = on && skinCut.on; if (on) { gSkull.visible = false; gMand.visible = false; } /* the atlas skin is only used for the C-arm image */
-  skullParts.forEach(m => m.visible = !on && (curView === 'lateral' || ['overview', 'incision'].includes(curView))); syncToolbar(); req(); }
+  skullParts.forEach(m => m.visible = !on && (curView === 'lateral' || ['overview', 'incision'].includes(curView))); applyContext(); syncToolbar(); req(); }
 function setSoft(on, byUser) { softOn = on; if (byUser) { softAuto = false; if (!fluoro && !busy) setView(curView, 500); } applySoft(); }
-function softPolicy(step) { if (softAuto) softOn = step === 1; for (const sd of [-1, 1]) A.gon[sd].visible = step <= 5 && choices.root !== 1; applySoft(); }
-async function setView(name, ms = 700) {
+function softPolicy(step) { if (softAuto) softOn = step === 1; if (step === 1) softOn = true; for (const sd of [-1, 1]) A.gon[sd].visible = step <= 5 && choices.root !== 1; applySoft(); }
+async function setView(name, ms = 500) {
   if (fluoro) setFluoro(null);
-  const v = (softOn && S.step >= 1 && skinCut.on && VIEWS_S[name]) || VIEWS[name]; if (!v) return; curView = name;
-  const ax = name === 'axial'; gSkull.visible = !ax; gMand.visible = !ax && !['surgeon', 'c1', 'c2', 'c1R', 'c2R', 'joint'].includes(name);
-  applySoft();
-  [M.dura, M.cord, M.rootlet, M.pialA, M.pialV, M.dent, M.nerveT, M.va, M.vein, M.root, M.drg, M.membrane].forEach(m => { m.clippingPlanes = ax ? [axialClip] : []; m.needsUpdate = true; });
+  if (!VIEWS[name]) return;
+  if (softOn && NO_SOFT_VIEWS.has(name)) {
+    if (S.step===1 && S.act===0 && !LAB.study) return toast('Place the incision on the skin first.');
+    softOn = false;
+  }
+  curView = name;
+  const v = viewPreset(name);
+  applySoft(); resize(); syncToolbar();
   const p0 = camera.position.clone(), t0 = controls.target.clone(), tok = ++camTok;
   await tween(ms, t => { if (tok !== camTok) return; camera.position.lerpVectors(p0, v.p, t); controls.target.lerpVectors(t0, v.t, t); controls.update(); });
   syncToolbar();
@@ -1308,17 +1322,18 @@ function hud() {
   let h = '';
   if (traj.on && traj.e && traj.res) {
     const r = traj.res;
-    h += row('Medial', traj.a.toFixed(0) + '°') + row('Cranial', fmtSigned(traj.b) + '°');
-    h += row('Bone corridor', r.status === 'va' ? 'artery' : r.status === 'ok' ? 'contained' : r.status === 'contact' ? 'cortex contact' : 'breach', r.status === 'ok' ? 'ok' : r.status === 'contact' ? 'warn' : 'bad');
-    h += row('Clearance', fmtSigned(r.minC) + ' mm', r.minC >= 0 ? 'ok' : r.minC >= -1 ? 'warn' : 'bad');
-    h += row('Vertebral artery', (r.va + SCREW_R).toFixed(1) + ' mm', r.va < 0 ? 'bad' : r.va < 1.5 ? 'warn' : 'ok');
+    
+    h += row('Bone corridor', r.status === 'va' ? 'artery' : r.status === 'ok' ? (r.minC < 0 ? 'grid tolerance' : 'contained') : r.status === 'contact' ? 'cortex contact' : 'breach', r.status === 'ok' ? 'ok' : r.status === 'contact' ? 'warn' : 'bad');
+    h += row('Bone margin', fmtSigned(r.minC) + ' mm', r.minC >= 0 ? 'ok' : r.minC >= -1 ? 'warn' : 'bad');
+    h += row('VA gap', fmtSigned(r.va) + ' mm', r.va < 0 ? 'bad' : r.va < 1.5 ? 'warn' : 'ok');
     if (traj.depth) {
       const dd = traj.key === 'C1' ? c1DepthEval(traj.e, r.d, traj.depth, traj.a, traj.b, traj.sd) : c2DepthEval(traj.e, r.d, traj.depth);
-      h += row('Drill stop', traj.depth.toFixed(0) + ' mm') + row(traj.key === 'C1' ? 'Lateral image' : 'Depth', { uni: 'unicortical', bi: 'bicortical', ok: 'inside', deep: 'too deep', short: 'short' }[dd.k], dd.ok ? 'ok' : dd.k === 'short' ? 'warn' : 'bad');
+      h += row(traj.key === 'C1' ? 'Lateral image' : 'Depth', { uni: 'unicortical', bi: 'bicortical', ok: 'inside', deep: 'too deep', short: 'short' }[dd.k], dd.ok ? 'ok' : dd.k === 'short' ? 'warn' : 'bad');
     }
   }
   const el = document.getElementById('dockVals'); if (el) { el.innerHTML = h; el.style.display = h ? '' : 'none'; }
-  const sn = document.getElementById('shotN'); if (sn) sn.textContent = String(RES.shots);
+  if (!fast) syncSection();
+  const sn = document.getElementById('shotN'); if (sn) { sn.textContent = String(RES.shots); const unit=sn.nextElementSibling; if (unit) unit.textContent=RES.shots===1?'shot':'shots'; }
 }
 
 /* ---------------- prone positioning plate (SVG, side view, head to the left) ----------------
@@ -1359,7 +1374,7 @@ function posSVG(P) {
   ${POS_Q.map((q, i) => `<g transform="translate(18 ${236 + (i % 3) * 18}) translate(${i > 2 ? 320 : 0} 0)"><circle cx="6" cy="-4" r="5" fill="${ok(q.k)}"/><text x="16" y="0" font-size="11.5" fill="#1d2329">${esc(q.q)}</text></g>`).join('')}
   </svg>`;
 }
-function showPos(on) { const el = $('#posfig'); if (!el) return; el.innerHTML = on ? `<div class="posfig">${posSVG(S.pos)}</div>` : ''; el.classList.toggle('show', !!on); document.body.classList.toggle('posmode', !!on); resize(); }
+function showPos(on) { const el = $('#posfig'); if (!el) return; el.innerHTML = on ? `<div class="posfig">${posSVG(S.pos)}</div>` : ''; el.classList.toggle('show', !!on); document.body.classList.toggle('posmode', !!on); markPlane(section.linked); resize(); }
 
 /* ---------------- tap games ---------------- */
 const TAPTXT = {
@@ -1397,12 +1412,12 @@ function safeZone(on) {
 const OUT_L = V(-0.35, -0.25, 1).normalize(), OUT_P = V(0, -0.1, 1).normalize();
 const STEPS = [];
 STEPS[0] = [
-  { label: 'Review the preoperative imaging', hint: 'Open the case images (X-ray, dynamic views, MRI, CT angiography). One CT angiogram shows a high-riding vertebral artery. Decide the C2 screw on that side.', cta: 'Plan confirmed', ui: 'choice', view: 'overview', gallery: 'prep',
+  { label: 'Plan the C2 fixation', hint: 'In this case, CT angiography shows a high-riding vertebral artery on one side. Which fixation would you choose there?', cta: 'Confirm plan', ui: 'choice', view: 'overview', gallery: 'prep',
     options: [['C2 pedicle screw as planned on both sides', false, 'The planned pedicle trajectory crosses the artery on that side. A pedicle or transarticular screw through that isthmus risks the vertebral artery.'],
-      ['High-riding side: C2 pars or laminar screw; confirm the corridor on CT', true, 'Correct: avoid the narrow isthmus over a high-riding artery. When a C2 pedicle screw is not possible, a pars or laminar screw is the alternative (AO Surgery Reference).'],
-      ['Transarticular C1/2 screw (Magerl) on that side', false, 'The transarticular screw passes through the same isthmus and carries the same risk to a high-riding artery.']],
+      ['C2 pars or laminar screw after confirming the corridor on CT', true, 'Correct: avoid the narrow isthmus over a high-riding artery. When a C2 pedicle screw is not possible, a pars or laminar screw is the alternative (AO Surgery Reference).'],
+      ['Transarticular C1/2 screw (Magerl)', false, 'The transarticular screw passes through the same isthmus and carries the same risk to a high-riding artery.']],
     can: () => S.choice != null || fast, auto: () => { S.choice = 1; },
-    run: async () => { if (S.choice == null) S.choice = 1; if (RES.planOk == null) RES.planOk = STEPS[0][0].options[S.choice][1]; if (!RES.planOk) warn('Planning: the high-riding vertebral artery was not respected in the C2 screw plan.'); S.choice = null; toast('The 3D model in this trainer has a normal artery course on both sides: C2 pedicle screws are possible.', 'ok', 5200); } },
+    run: async () => { if (S.choice == null) S.choice = 1; if (RES.planOk == null) RES.planOk = STEPS[0][0].options[S.choice][1]; if (!RES.planOk) warn('Planning: the high-riding vertebral artery was not respected in the C2 screw plan.'); S.choice = null; toast('The artery variant belongs to the written case. The model uses the standard bilateral course.', 'ok', 5200); } },
   { label: 'Position the patient prone', hint: 'Set each positioning feature. The plate shows the consequences.', cta: 'Confirm positioning', ui: 'position', view: 'overview',
     enter: () => { showPos(true); }, can: () => POS_Q.every(q => S.pos[q.k] === q.c) || fast, auto: () => { POS_Q.forEach(q => S.pos[q.k] = q.c); },
     run: async () => { if (fast) POS_Q.forEach(q => S.pos[q.k] = q.c); if (RES.posOk == null) RES.posOk = !S.posErr; showPos(false); toast('Mayfield clamp, Concorde position, operative site above heart level, shoulders taped.', 'ok'); } },
@@ -1482,12 +1497,12 @@ function archMarkers() { dropFx('archM'); const g = new T.Group(); S.arch.forEac
    vertebral artery after Neo 2008 (tamponade or screw insertion for an injury in the screw hole, embolisation when the open field cannot be controlled, prompt endovascular consultation),
    Peng 2009 (control the local bleeding; occlusion or ligation only with known collateral flow) and Wright and Lauryssen 1998 (one death after bilateral injury;
    observation or angiography after the operation, evenly divided). "Put the other artery at no risk" is the reasoning of this trainer, not a quoted recommendation. */
-let autoRun = false, softBefore = null, tipSitus = false; const COMPFX = [];
+let autoRun = false, softBefore = null; const COMPFX = [];
 function compKeep(o, key, parent = gInst) { o.userData.ckey = key; parent.add(o); COMPFX.push(o); req(); return o; }
 function compDrop(key) { for (let i = COMPFX.length - 1; i >= 0; i--) if (key == null || COMPFX[i].userData.ckey === key) { const o = COMPFX[i]; o.parent && o.parent.remove(o); COMPFX.splice(i, 1); } req(); }
 function compCard(cfg, tried, fb, done, lock) {
   dockEl.style.display = '';
-  dockEl.innerHTML = `<div class="comp"><span class="ctag">${esc(cfg.tag || 'Complication')}</span><h3>${esc(cfg.title)}</h3><p class="hint">${esc(cfg.text)}</p>
+  pane('task'); document.body.classList.remove('expanded'); dockEl.scrollTop=0; dockEl.innerHTML = `<div class="comp"><span class="ctag">${esc(cfg.tag || 'Complication')}</span><h3>${esc(cfg.title)}</h3><p class="hint">${esc(cfg.text)}</p>
     <div class="col">${cfg.options.map((o, j) => `<button class="chip wide" data-comp="${j}" ${done || lock || tried.has(j) ? 'disabled' : ''} aria-pressed="${done && o[1] ? 'true' : 'false'}">${esc(o[0])}</button>`).join('')}</div>
     ${fb ? `<p class="fb ${fb.kind}">${esc(fb.msg)}</p>` : ''}</div>`;
   resize();
@@ -1809,6 +1824,7 @@ async function placeScrew(k) {
   const leak = h.va != null && h.va < 0 && !h.bled; compDrop('wax_' + k);
   await tween(fast ? 0 : 800, t => { placeAlong(sc, start.clone().lerp(head, leak && !fast ? 0.6 * t : t), out); sc.rotateY(-t * 14); });
   if (leak) await vaBleed({ where: 'screw', lv: isC1 ? 'C1' : 'C2', sd: h.sd, k, p: h.e.clone().addScaledVector(out, 0.8), dir: out, finish: () => tween(600, t => { placeAlong(sc, start.clone().lerp(head, 0.6 + 0.4 * t), out); }) });
+  sc.position.copy(head); // Exact final seat after interpolation.
   sc.userData.head = head; sc.userData.out = out; S.screws[k] = sc; setHole(k, h.parent, h.e, h.d, SCREW_R * 0.95, Math.max(4, len - proud - 0.5));
 }
 STEPS[9] = [
@@ -1835,7 +1851,7 @@ function jointGap(sd) { // posterior opening of the lateral atlantoaxial joint:
 }
 const ROD = [10, 20, 35];
 function rodSpan() { const a = S.screws.C1L, b = S.screws.C2L; if (!a || !b) return 20; return saddle(a).distanceTo(saddle(b)); }
-function saddle(sc) { return sc.userData.head.clone().add(V(0, 0, 4.8)); }
+function saddle(sc) { return sc.userData.head.clone().addScaledVector(sc.userData.seatUp || V(0,0,1),SEAT.arm); }
 function rodEval(L) { const need = rodSpan() + 5; return L < need ? 'short' : L > need + 10 ? 'long' : 'ok'; } // 2.5 mm beyond each saddle, at most 10 mm extra [didactic]
 STEPS[10] = [
   { label: 'Choose the rod length', hint: 'The rod must engage both heads with a short overhang; a long cranial end hits the occiput in extension.', cta: 'Cut the rods', ui: 'rod', view: 'lateral',
@@ -1863,6 +1879,7 @@ async function placeRods() {
     const lo = pb.clone().addScaledVector(dir, -3), hi = lo.clone().addScaledVector(dir, L);
     const rod = new T.Mesh(new T.CylinderGeometry(1.75, 1.75, 1, 18), M.rod); tag(rod, 'metal'); addOutline(rod, 0.2, 0x3a4048); gImpl.add(rod);
     const from = lo.clone().add(V(0, 0, 14)); await tween(fast ? 0 : 600, t => { stretch(rod, from.clone().lerp(lo, t), from.clone().lerp(lo, t).addScaledVector(dir, L)); });
+    stretch(rod,lo,hi);
     S.rods.push({ mesh: rod, sd, hi });
     for (const sc of [a, b]) { alignTulip(sc, dir); sc.userData.set.visible = true; }
   }
@@ -1872,35 +1889,38 @@ function alignAllTulips() { for (const sd of [-1, 1]) { const a = S.screws[sd <
 function alignTulip(sc, rodDir) {
   const tul = sc.userData.tulip, up = V(0, 0, 1).addScaledVector(rodDir, -rodDir.z).normalize(), xx = rodDir.clone().normalize(), zz = xx.clone().cross(up).normalize();
   const m = new T.Matrix4().makeBasis(xx, up, zz), qW = new T.Quaternion().setFromRotationMatrix(m), qP = new T.Quaternion(); sc.getWorldQuaternion(qP);
-  tul.quaternion.copy(qP.invert().multiply(qW)); req();
+  tul.quaternion.copy(qP.invert().multiply(qW));
+  tul.position.set(0,cupOffset,0).applyQuaternion(tul.quaternion);
+  sc.userData.seatUp=up;
+  req();
 }
 
 /* ---------------- step engine ---------------- */
 let busy = false;
 async function runCurrent() {
-  if (busy) return; const a = STEPS[S.step][S.act]; if (!a) return;
+  if (busy || LAB.study || S.step > 10) return; const a = STEPS[S.step][S.act]; if (!a) return;
   if (a.can && !a.can()) return;
   if (fluoro) setFluoro(null); hideXR();
-  busy = true; updateDock();
+  busy = true; syncToolbar(); updateDock();
   try { const r = await a.run(); if (r !== false) { S.act++; S.done[S.step] = S.act; } } catch (err) { console.error(err); toast('Error: ' + err.message, 'bad'); }
-  busy = false; enterAction(); renderPanel(); renderRail();
+  busy = false; enterAction(); renderPanel(); renderRail(); syncToolbar();
 }
 function enterAction() {
   setPick(null); feedback = null; if (traj.on) hideTraj();
   while (STEPS[S.step] && STEPS[S.step][S.act] && STEPS[S.step][S.act].skip && STEPS[S.step][S.act].skip()) { S.act++; S.done[S.step] = S.act; }
   const a = STEPS[S.step][S.act];
-  if (a) { if (a.view && !fast) setView(a.view); if (a.enter) a.enter(); }
+  if (a) { if (a.view && !fast && a.view !== curView) setView(a.view); if (a.enter) a.enter(); }
   updateDock(); hud();
 }
 async function autoplay() {
-  if (busy) return; const st = S.step; autoRun = true;
+  if (busy || LAB.study || S.step > 10 || autoRun) return; const st = S.step; autoRun = true;
   try {
     while (S.step === st && S.act < STEPS[st].length) {
       const before = S.act, a = STEPS[st][S.act];
       if (a.auto && !(a.can && a.can() && !['traj', 'traj1'].includes(a.ui))) { busy = true; try { await a.auto(); } catch (e) { console.error(e); } busy = false; }
       await runCurrent(); if (S.act === before) break;
     }
-  } finally { autoRun = false; }
+  } finally { autoRun = false; syncToolbar(); }
 }
 function resetScene() {
   clearInsts(); setFluoro(null); hideTraj(); traj.touched = {};
@@ -1914,8 +1934,11 @@ function resetScene() {
   freshState();
 }
 async function gotoStep(n) {
+  if (LAB.study) switchStudy(false);
+  if (busy || autoRun || !Number.isInteger(n) || n < 0) return;
+  pane('task'); document.body.classList.remove('finished'); $('#panel').scrollTop = 0; dockEl.scrollTop = 0;
   if (n >= STEPS.length) { await gotoStep(STEPS.length - 1); await autoplay(); showDebrief(); return; }
-  if (busy) return; busy = true; document.body.classList.add('loading');
+  busy = true; document.body.classList.add('loading');
   resetScene(); fast = true;
   try {
     for (let s = 0; s < n; s++) {
@@ -1929,19 +1952,20 @@ async function gotoStep(n) {
   if (n < STEPS.length) await setView(STEPS[n][0].view || 'posterior', 500);
   busy = false; document.body.classList.remove('loading');
   enterAction(); renderPanel(); renderRail(); hud();
-  if (n === 2 && !tipSitus && softAuto) { tipSitus = true; toast('Tip: "Situs" in the toolbar shows the wound with the retracted muscles in every step.', 'info', 6500); }
+  syncToolbar();
 }
 
 /* ---------------- UI: rail, panel, dock, gallery ---------------- */
+const caption = ['Plan','Approach','C1 arch','Isthmus','C2 drill','Plexus','C1 drill','Wires','Screws','Joint','Rods'];
 const railEl = $('#rail'), panelEl = $('#panel'), dockEl = $('#dock'), capEl = $('#stepcap');
 function stepDone(i) { return S.done[i] >= STEPS[i].length; }
 function renderRail() {
-  railEl.innerHTML = C.map((c, i) => `<button class="rs ${i === S.step ? 'cur' : ''} ${stepDone(i) ? 'done' : ''}" data-step="${i}" title="${esc(c.title)}"><span class="n">${stepDone(i) ? '✓' : c.num === 0 ? 'P' : c.num}</span><span class="t">${esc(c.short)}</span></button>`).join('') +
+  railEl.innerHTML = C.map((c, i) => `<button class="rs ${i === S.step ? 'cur' : ''} ${stepDone(i) ? 'done' : ''}" data-step="${i}" title="${esc(c.title)}"><span class="n">${stepDone(i) ? '✓' : c.num === 0 ? 'P' : c.num}</span><span class="t">${esc(caption[i])}</span></button>`).join('') +
     `<button class="rs deb ${S.step === 11 ? 'cur' : ''}" data-step="11"><span class="n">✓</span><span class="t">Debrief</span></button>`;
   capEl.innerHTML = S.step < 11 ? `<span class="sn">${C[S.step].num === 0 ? 'Preparation' : 'Step ' + C[S.step].num}</span> ${esc(C[S.step].short)}` : 'Debrief';
-  const cur = railEl.querySelector('.cur'); if (cur && railEl.scrollWidth > railEl.clientWidth) cur.scrollIntoView({ block: 'nearest', inline: 'center' });
+  const cur = railEl.querySelector('.cur'); if (cur) cur.setAttribute('aria-current','step'); if (cur && railEl.scrollWidth > railEl.clientWidth) cur.scrollIntoView({ block: 'nearest', inline: 'center' });
 }
-railEl.addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (!b) return; const n = +b.dataset.step; if (n === 11) { showDebrief(); return; } gotoStep(n); });
+railEl.addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (!b || busy || autoRun) return; const n = +b.dataset.step; if (n === 11) { showDebrief(); return; } gotoStep(n); });
 function listHTML(arr, cls) { return `<ul class="${cls}">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; }
 function thumbs(keys, set) { const ks = keys.filter(k => IMG[k]); if (!ks.length) return ''; return `<div class="thumbs">${ks.map((k, i) => `<button class="th" data-gal="${set}" data-i="${i}" title="${esc(CAP[k] || '')}"><img src="${IMG[k]}" alt="${esc(CAP[k] || '')}" loading="lazy"></button>`).join('')}</div>`; }
 const GSETS = {};
@@ -1952,10 +1976,9 @@ function renderPanel() {
   panelEl.innerHTML = `
     <div class="ph"><span class="pnum">${c.num}</span><h2>${esc(c.title)}</h2></div>
     <p class="goal">${esc(c.goal)}</p>
-    <h3>In this step</h3>
-    <ol class="acts">${acts.map((a, i) => `<li class="${i < S.act ? 'done' : i === S.act ? 'cur' : ''}">${esc(a.label)}</li>`).join('')}</ol>
+    <details><summary>Actions · ${S.act} / ${acts.length}</summary><ol class="acts">${acts.map((a, i) => `<li class="${i < S.act ? 'done' : i === S.act ? 'cur' : ''}">${esc(a.label)}</li>`).join('')}</ol></details>
     ${GSETS['s' + S.step].length ? `<h3>Clinical images (lecture case)</h3>${thumbs(c.imgs, 's' + S.step)}` : ''}
-    <h3>Instruments and implants</h3>${listHTML(c.instruments, 'inst-list')}
+    <details><summary>Instruments and implants</summary>${listHTML(c.instruments, 'inst-list')}</details>
     <h3 class="h-pearl">Pearls</h3>${listHTML(c.pearls, 'pearls')}
     <h3 class="h-pit">Pitfalls</h3>${listHTML(c.pitfalls, 'pits')}
     <h3>Check yourself</h3>
@@ -2008,16 +2031,21 @@ function updateDock(keepFb) {
   if (S.step === 11) { dockEl.innerHTML = ''; dockEl.style.display = 'none'; return; }
   dockEl.style.display = '';
   const acts = STEPS[S.step], a = acts[S.act], n = acts.length;
+  const dKey = S.step + ':' + S.act;
+  if (dockEl.dataset.current !== dKey) { dockEl.scrollTop = 0; dockEl.dataset.current = dKey; }
+  const taskTitle = `<div class="stephead"><span class="sn">${S.step ? 'Step ' + S.step + ' · ' + caption[S.step] : 'Preparation'}</span><div class="dots">${acts.map((_, i) => `<i class="${i < S.act ? 'd' : i === S.act ? 'c' : ''}"></i>`).join('')}<span class="cnt">${Math.min(n,S.act+1)} / ${n}</span></div></div>`;
+  dockEl.dataset.ui=a?a.ui:'finished';
+  const checklist = n < 5 && !traj.on ? `<div class="sublist"><b class="minor">In this step</b>${acts.map((item,i)=>`<div class="${i===S.act?'now':i<S.act?'passed':''}"><span>${i<S.act?'✓':i+1}</span>${esc(item.label)}</div>`).join('')}</div>` : '';
   const dots = acts.map((_, i) => `<i class="${i < S.act ? 'd' : i === S.act ? 'c' : ''}"></i>`).join('');
   if (!a) {
     const last = S.step === 10;
-    dockEl.innerHTML = `${stepHead()}<div class="dots">${dots}</div><h3>${C[S.step].num === 0 ? 'Preparation' : 'Step ' + C[S.step].num} complete</h3><div class="vals" id="dockVals" style="display:none"></div>
-      <div class="row"><button class="primary" id="dNext">${last ? 'Open debrief' : 'Next: ' + esc(C[S.step + 1].short)}</button><button class="ghost" id="dRedo">Repeat step</button></div>`;
+    dockEl.innerHTML = `${taskTitle}<h3>${C[S.step].num === 0 ? 'Preparation' : 'Step ' + C[S.step].num} complete</h3><div class="vals" id="dockVals" style="display:none"></div>
+      ${checklist}<div class="row end"><button class="primary" id="dNext">${last ? 'Open debrief' : 'Next: ' + esc(C[S.step + 1].short)}</button><button class="ghost" id="dRedo">Repeat step</button></div>`;
     $('#dNext').onclick = () => last ? showDebrief() : gotoStep(S.step + 1); $('#dRedo').onclick = () => gotoStep(S.step); hud();
     return;
   }
   let ctrl = '';
-  if (a.gallery) ctrl += `<div class="row"><button class="chip" id="cGal">Open case images (${(GSETS['s' + S.step] || []).length})</button></div>`;
+  if (a.gallery && (GSETS['s' + S.step] || []).length) ctrl += `<div class="row"><button class="chip" id="cGal">Open case images (${(GSETS['s' + S.step] || []).length})</button></div>`;
   if (a.ui === 'choice') ctrl += `<div class="col">${a.options.map((o, j) => `<button class="chip wide" data-ch="${j}" aria-pressed="${S.choice === j}">${esc(o[0])}</button>`).join('')}</div>${S.choice != null ? `<p class="fb ${a.options[S.choice][1] ? 'ok' : 'bad'}">${esc(a.options[S.choice][2])}</p>` : ''}`;
   if (a.ui === 'position') ctrl = POS_Q.map((q, i) => `<div class="dq"><p class="dqh"><span class="dqn">${i + 1}</span>${esc(q.q)}</p><div class="row">${q.a.map((t, j) => `<button class="chip" data-pos="${q.k}:${j}" aria-pressed="${S.pos[q.k] === j}">${esc(t)}</button>`).join('')}</div>${S.pos[q.k] != null ? `<p class="fb ${S.pos[q.k] === q.c ? 'ok' : 'bad'}">${esc(q.why[S.pos[q.k]])}</p>` : ''}</div>`).join('');
   if (a.ui === 'fluoro1') ctrl = `<div class="row"><button class="chip" id="fLat">Lateral shot</button></div>`;
@@ -2037,10 +2065,11 @@ function updateDock(keepFb) {
   if (a.ui === 'rod') ctrl = `<p class="dqh">Distance between the C1 and C2 heads: ${rodSpan().toFixed(0)} mm</p><div class="row">${ROD.map(L => `<button class="chip" data-rod="${L}" aria-pressed="${S.rodLen === L}">${L} mm</button>`).join('')}</div>${S.rodLen ? `<p class="fb ${rodEval(S.rodLen) === 'ok' ? 'ok' : 'bad'}">${rodEval(S.rodLen) === 'ok' ? 'Engages both heads with a short overhang.' : rodEval(S.rodLen) === 'short' ? 'Too short: does not reach both heads.' : 'Long cranial end: contact with the occiput in extension.'}</p>` : ''}`;
   const can = !a.can || a.can();
   const hint = a.hintFn ? a.hintFn() : a.hint;
-  dockEl.innerHTML = `${stepHead()}<div class="dots">${dots}<span class="cnt">${S.act + 1} of ${n}</span></div>
+  dockEl.innerHTML = `${taskTitle}
     <h3>${esc(a.label)}</h3><p class="hint">${esc(hint)}</p><div class="vals" id="dockVals" style="display:none"></div>${ctrl}
     ${feedback && keepFb !== false ? `<p class="fb ${feedback.kind}">${esc(feedback.msg)}</p>` : ''}
-    <div class="row main"><button class="primary" id="dGo" ${can && !busy ? '' : 'disabled'}>${esc(a.cta)}</button><button class="ghost" id="dAuto" ${busy ? 'disabled' : ''}>Play rest of step</button></div>`;
+    ${S.step===0 && S.act===0 ? '<div class="scenario">The high-riding artery is part of the written case. The 3D model shows the reference anatomy.</div>' : ''}
+    ${checklist}<div class="row main"><button class="primary" id="dGo" ${can && !busy ? '' : 'disabled'}>${esc(a.cta)}</button><button class="ghost" id="dAuto" ${busy ? 'disabled' : ''}>${icon("play")} Play step</button></div>`;
   bindDock(a); hud(); resize();
 }
 function bindDock(a) {
@@ -2105,6 +2134,8 @@ function score() {
   return { total: Math.round(parts.reduce((a, p) => a + p.pts, 0)), parts, max: parts.reduce((a, p) => a + p.max, 0) };
 }
 function showDebrief() {
+  if (busy || LAB.study || autoRun) return;
+  setPick(null); hideTraj(); showPos(false); hideXR(); setFluoro(null); document.body.classList.add('finished'); panelEl.scrollTop=0; pane('guide');
   const r = RES; S.step = 11; renderRail(); updateDock(); hud();
   const sc = score(), fin = !!S.finished;
   const qn = C.filter(c => quiz[c.key] != null), qr = qn.filter(c => quiz[c.key] === c.quiz.c).length;
@@ -2128,7 +2159,16 @@ function showDebrief() {
 
 /* ---------------- toolbar ---------------- */
 function syncToolbar() {
-  document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', !fluoro && b.dataset.view === curView));
+  $('#isolate').setAttribute('aria-pressed', isSolo());
+  $('#outline').setAttribute('aria-pressed', ink);
+  $('#bSoft').disabled = LAB.study;
+  $('#isolate').disabled = (S.step===1 && S.act===0) || !!fluoro;
+  $('#bSoft').disabled = !!fluoro || LAB.study;
+  $('#bGhost').disabled = !!fluoro;
+  $('#bLabels').disabled = !!fluoro;
+  $('#outline').disabled = !!fluoro;
+  $('#study').disabled = (busy || autoRun) && !LAB.study;
+  document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', !fluoro && b.dataset.view === (['c2','c2R','c1','c1R','jointP','joint','arch','wound','incision'].includes(curView) ? 'surgeon' : curView)));
   $('#bAP').setAttribute('aria-pressed', fluoro === 'ap'); $('#bLat').setAttribute('aria-pressed', fluoro === 'lat');
   $('#bGhost').setAttribute('aria-pressed', ghost); $('#bLabels').setAttribute('aria-pressed', showAnat); $('#bSoft').setAttribute('aria-pressed', softOn); { const b2 = $('#bSoft2'); if (b2) { b2.setAttribute('aria-pressed', softOn); b2.lastElementChild.textContent = softOn ? 'on' : 'off'; } }
 }
@@ -2136,7 +2176,7 @@ document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click'
 $('#bAP').onclick = () => setFluoro(fluoro === 'ap' ? null : 'ap');
 $('#bLat').onclick = () => setFluoro(fluoro === 'lat' ? null : 'lat');
 $('#bGhost').onclick = () => setGhost(!ghost);
-$('#bSoft').onclick = () => setSoft(!softOn, true); $('#bSoft2').onclick = () => setSoft(!softOn, true);
+$('#bSoft').onclick = () => { if (softOn && S.step === 1 && S.act === 0) return toast('Place the incision on the skin first.'); if (!softOn && NO_SOFT_VIEWS.has(curView)) curView='surgeon'; setSoft(!softOn, true); }; $('#bSoft2').onclick = () => setSoft(!softOn, true);
 $('#xrClose').onclick = () => hideXR(); $('#xrbg').onclick = () => hideXR(); $('#bXray').onclick = xrayBoth; $('#bXrayLast').onclick = () => showXR();
 document.querySelectorAll('.xrv figure').forEach(f => f.addEventListener('click', () => { hideXR(); setFluoro(f.dataset.v); }));
 $('#bLabels').onclick = () => { showAnat = !showAnat; syncToolbar(); req(); };
@@ -2150,7 +2190,7 @@ $('#aboutClose').onclick = () => $('#about').classList.remove('open');
 const ray = new T.Raycaster(); let downAt = null;
 renderer.domElement.addEventListener('pointerdown', e => { downAt = [e.clientX, e.clientY]; });
 renderer.domElement.addEventListener('pointerup', e => {
-  if (!downAt || !pick.active || busy) return; if (Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) return;
+  if (!downAt || !pick.active || busy || LAB.study || fluoro || S.step>10) return; if (Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) return;
   const r = renderer.domElement.getBoundingClientRect(); const ndc = new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
   ray.setFromCamera(ndc, camera); const hits = ray.intersectObjects(pick.active.objs.filter(o => visibleDeep(o)), false);
   if (hits.length) pick.active.fn(hits[0]);
@@ -2167,34 +2207,10 @@ function loop(now) {
   const beat = pulseOn && !fluoro && !document.hidden && gVasc.visible && now - lastPulse > 48 && now - lastInput < 30000;
   if (full || beat) {
     PULSE.value = pulseOn ? pulseFn(now / 1000) : 0; lastPulse = now;
-    if (HOLES.length) updateHoles(); SMK.mat.uniforms.scale.value = renderer.domElement.height / (2 * Math.tan(rad(camera.fov / 2)));
+    if (HOLES.length && !LAB.study) updateHoles(); SMK.mat.uniforms.scale.value = renderer.domElement.height / (2 * Math.tan(rad(camera.fov / 2)));
     renderer.shadowMap.autoUpdate = !!full; if (full) renderer.shadowMap.needsUpdate = true;
-    const t0 = performance.now(); renderer.render(scene, camera); if (full) updateLabels();
+    const t0 = performance.now(); renderer.render(scene, camera); if (full) { if (!tweens.length || now-LAB.lastRaycast>=115) {updateLabels(); LAB.lastRaycast=now;} drawCompass(); }
     if (!full) { if (performance.now() - t0 > 40) { if (++slowN > 12) pulseOn = false; } else slowN = Math.max(0, slowN - 1); }
     needRender = false;
   }
 }
-freshState(); resetResults(); resize();
-for (const id of ['xrAP', 'xrLAT']) { const cv = document.getElementById(id), x = cv.getContext('2d'); x.fillStyle = '#1b1f23'; x.fillRect(0, 0, 512, 512); x.fillStyle = '#7d8790'; x.font = '36px sans-serif'; x.textAlign = 'center'; x.fillText('no image yet', 256, 268); }
-gotoStep(0).then(() => { document.body.classList.add('ready'); });
-requestAnimationFrame(loop);
-window.APP = { test: {
-  BLD, floorH, WND, wshape: y => wshape(y), comp: () => RES.comp, xrayBoth, xrStateText, pulse: on => { pulseOn = !!on; return pulseOn; },
-  pickComp: j => { const b = dockEl.querySelector('[data-comp="' + j + '"]'); if (b && !b.disabled) { b.click(); return 'ok'; } return 'none'; }, compOpen: () => !!dockEl.querySelector('[data-comp]:not([disabled])'),
-  bldStep: (n, dt = 1 / 60) => { for (let i = 0; i < n; i++) BLD.step(dt); req(); return BLD.info(); },
-  bleedAt: (kind, x, y, z, o = {}) => { softOn = true; applySoft(); BLD.start(Object.assign({ kind, src: [V(x, y, Math.max(z, floorH(x, y) + 0.4))], dir: V(0.1, -0.1, 1), jet: 430, flow: 250, rise: 3.4, over: 7 }, o)); return BLD.info(); },
-  softState: () => ({ softOn, softAuto, curView, drape: DRAPE.visible, wound: gWound.visible }), shaft: (tip, d, r, t0) => shaftHits(VA_(tip), VA_(d).normalize(), r, t0), duraGap: (x, y, z) => duraGap(V(x, y, z)), canal: (lv, sd, e, a, b, L) => canalReach(lv, VA_(e), dirOf(sd, a, b), L),
-  hitlog: () => HITLOG,
-  insts: () => S.insts.map(o => [o.userData.label, o.userData.out ? shaftHits(o.position, o.userData.out) : -1]), musT, skinCut, updateMuscles,
-  cam: (px, py, pz, tx, ty, tz) => { camTok++; camera.position.set(px, py, pz); controls.target.set(tx, ty, tz); controls.update(); req(); },
-  pickAt: (x, y, z, obj) => { if (!pick.active) return 'no pick'; pick.active.fn({ point: V(x, y, z), object: obj ? A[obj] : null }); return 'ok'; },
-  RES, S, score, evalTraj: (k, sd, e, a, b, L) => evalTraj(k, sd, VA_(e), a, b, L), sdfAt: (k, x, y, z) => sdfAt(k, V(x, y, z)), vaDist: (x, y, z, sd) => vaDist(V(x, y, z), sd), xrayShot, setView, gotoStep, traj, drawTraj, dirOf: (sd, a, b) => dirOf(sd, a, b).toArray(),
-  gallery: async (n, dist = 330, ry = 0.5, rx = 0) => { hideXR(); dockEl.style.display = 'none'; resize(); camera.clearViewOffset(); camera.updateProjectionMatrix(); clearInsts(); camTok++; const o = I[n] ? I[n]() : n === 'screwC1' ? makeScrew(30, 10, M.tiC1) : n === 'screwC2' ? makeScrew(24, 0, M.tiC2) : null; if (!o) return 'no'; showInst(o); o.position.set(0, -500, 0); o.rotation.set(rx, ry, 0); const box = new T.Box3().setFromObject(o), c = box.getCenter(new T.Vector3()), sz = box.getSize(new T.Vector3()).length(); camera.position.set(c.x + sz * 0.9, c.y + sz * 0.25, c.z + sz * 1.9); controls.target.copy(c); controls.update(); req(); return [sz.toFixed(0)]; },
-  skinInfo: () => { A.skin.geometry.computeBoundingBox(); return { idx: A.skin.geometry.index.count, vis: A.skin.visible, gm: gSoft.visible, bb: A.skin.geometry.boundingBox, pos0: Array.from(A.skin.geometry.attributes.position.array.slice(0, 6)), cut: skinCut }; },
-  groups: { gC1, gC2, gCtx, gSkull, gMand, gNeural, gVasc, gMus, gSoft, gInst, gImpl, floor }, req, A,
-  snap: () => { renderer.render(scene, camera); return renderer.domElement.toDataURL('image/png'); }, camView: () => JSON.stringify(camera.view),
-  hideTraj, camInfo: () => ({ view: JSON.stringify(camera.view), cw: renderer.domElement.width, ch: renderer.domElement.height, hw: host.clientWidth, hh: host.clientHeight, css: renderer.domElement.style.cssText, near: camera.near, p: camera.position.toArray(), t: controls.target.toArray(), fov: camera.fov, layers: camera.layers.mask, fl: fluoro, view: curView }), sceneDbg: () => { const out = []; world.traverse(o => { if (o.isMesh && o.visible && visibleDeep(o)) { o.geometry.computeBoundingSphere(); const c = o.localToWorld(o.geometry.boundingSphere.center.clone()); if (c.distanceTo(camera.position) < o.geometry.boundingSphere.radius * Math.max(o.scale.x, o.scale.y, o.scale.z) + 20) out.push([o.userData.label || o.parent.userData.label || o.type, o.geometry.type, c.toArray().map(v => +v.toFixed(0))]); } }); return out; },
-  clean: on => { document.body.classList.toggle('clean', !!on); dockEl.style.display = on ? 'none' : ''; resize(); req(); }, setGhost, setSoft, showDebrief, smoke: (x, y, z, ms) => smoke(V(x, y, z), ms), smk: () => ({ active: SMK.active, alive: SMK.P.filter(q => q.life > 0).length, vis: Array.from(SMK.al).filter(a => a > 0.01).length, scale: SMK.mat.uniforms.scale.value, p0: SMK.P.filter(q => q.life > 0).slice(0, 2).map(q => q.p.toArray().map(v => +v.toFixed(1))), sz: Array.from(SMK.sz).filter(v => v > 0).slice(0, 3) }), c1DepthEval: (e, a, b, d, sd) => c1DepthEval(VA_(e), dirOf(sd, a, b), d, a, b, sd).k, c2DepthEval: (e, a, b, d, sd) => c2DepthEval(VA_(e), dirOf(sd, a, b), d).k, idealDepth: (lv, e, a, b, sd) => idealDepth(lv, VA_(e), a, b, sd), busy: () => busy, choices: () => choices, step: () => S.step, act: () => S.act, runCurrent, autoplay, setFluoro, IDEAL, idealC1Depth: (e, a, b) => idealC1Depth(VA_(e), a, b)
-} };
-
-})();
diff --git a/S12_c1c2/src/js/boot.js b/S12_c1c2/src/js/boot.js
new file mode 100644
index 0000000..c2311f8
--- /dev/null
+++ b/S12_c1c2/src/js/boot.js
@@ -0,0 +1,25 @@
+freshState(); resetResults(); startLab(); resize();
+for (const id of ['xrAP', 'xrLAT']) { const cv = document.getElementById(id), x = cv.getContext('2d'); x.fillStyle = '#1b1f23'; x.fillRect(0, 0, 512, 512); x.fillStyle = '#7d8790'; x.font = '36px sans-serif'; x.textAlign = 'center'; x.fillText('no image yet', 256, 268); }
+gotoStep(0).then(() => { document.body.classList.add('ready'); });
+requestAnimationFrame(loop);
+window.APP = { version: window.__VERSION, test: {
+  lab: { study: switchStudy, preset: studyPreset, section: sectionState, plane: choosePlane, state: () => ({study:LAB.study, solo:isSolo(), preset:LAB.preset, softOn, ghost, ink}), axis: activePath, reference, showPlane: markPlane, view:()=>curView },
+  ready:()=>!busy&&!autoRun, saddle,
+  BLD, floorH, WND, wshape: y => wshape(y), comp: () => RES.comp, xrayBoth, xrStateText, pulse: on => { pulseOn = !!on; return pulseOn; },
+  pickComp: j => { const b = dockEl.querySelector('[data-comp="' + j + '"]'); if (b && !b.disabled) { b.click(); return 'ok'; } return 'none'; }, compOpen: () => !!dockEl.querySelector('[data-comp]:not([disabled])'),
+  bldStep: (n, dt = 1 / 60) => { for (let i = 0; i < n; i++) BLD.step(dt); req(); return BLD.info(); },
+  bleedAt: (kind, x, y, z, o = {}) => { softOn = true; applySoft(); BLD.start(Object.assign({ kind, src: [V(x, y, Math.max(z, floorH(x, y) + 0.4))], dir: V(0.1, -0.1, 1), jet: 430, flow: 250, rise: 3.4, over: 7 }, o)); return BLD.info(); },
+  softState: () => ({ softOn, softAuto, curView, drape: DRAPE.visible, wound: gWound.visible }), shaft: (tip, d, r, t0) => shaftHits(VA_(tip), VA_(d).normalize(), r, t0), duraGap: (x, y, z) => duraGap(V(x, y, z)), canal: (lv, sd, e, a, b, L) => canalReach(lv, VA_(e), dirOf(sd, a, b), L),
+  hitlog: () => HITLOG,
+  insts: () => S.insts.map(o => [o.userData.label, o.userData.out ? shaftHits(o.position, o.userData.out) : -1]), musT, skinCut, updateMuscles,
+  cam: (px, py, pz, tx, ty, tz) => { camTok++; camera.position.set(px, py, pz); controls.target.set(tx, ty, tz); controls.update(); req(); },
+  pickAt: (x, y, z, obj) => { if (!pick.active) return 'no pick'; pick.active.fn({ point: V(x, y, z), object: obj ? A[obj] : null }); return 'ok'; },
+  RES, S, score, evalTraj: (k, sd, e, a, b, L) => evalTraj(k, sd, VA_(e), a, b, L), sdfAt: (k, x, y, z) => sdfAt(k, V(x, y, z)), vaDist: (x, y, z, sd) => vaDist(V(x, y, z), sd), xrayShot, setView, gotoStep, traj, drawTraj, dirOf: (sd, a, b) => dirOf(sd, a, b).toArray(),
+  gallery: async (n, dist = 330, ry = 0.5, rx = 0) => { hideXR(); dockEl.style.display = 'none'; resize(); camera.clearViewOffset(); camera.updateProjectionMatrix(); clearInsts(); camTok++; const o = I[n] ? I[n]() : n === 'screwC1' ? makeScrew(30, 10, M.tiC1) : n === 'screwC2' ? makeScrew(24, 0, M.tiC2) : null; if (!o) return 'no'; showInst(o); o.position.set(0, -500, 0); o.rotation.set(rx, ry, 0); const box = new T.Box3().setFromObject(o), c = box.getCenter(new T.Vector3()), sz = box.getSize(new T.Vector3()).length(); camera.position.set(c.x + sz * 0.9, c.y + sz * 0.25, c.z + sz * 1.9); controls.target.copy(c); controls.update(); req(); return [sz.toFixed(0)]; },
+  skinInfo: () => { A.skin.geometry.computeBoundingBox(); return { idx: A.skin.geometry.index.count, vis: A.skin.visible, gm: gSoft.visible, bb: A.skin.geometry.boundingBox, pos0: Array.from(A.skin.geometry.attributes.position.array.slice(0, 6)), cut: skinCut }; },
+  groups: { gC1, gC2, gCtx, gSkull, gMand, gNeural, gVasc, gMus, gSoft, gInst, gImpl, floor }, req, A,
+  snap: () => { renderer.render(scene, camera); return renderer.domElement.toDataURL('image/png'); }, camView: () => JSON.stringify(camera.view),
+  hideTraj, camInfo: () => ({ view: JSON.stringify(camera.view), cw: renderer.domElement.width, ch: renderer.domElement.height, hw: host.clientWidth, hh: host.clientHeight, css: renderer.domElement.style.cssText, near: camera.near, p: camera.position.toArray(), t: controls.target.toArray(), fov: camera.fov, layers: camera.layers.mask, fl: fluoro, view: curView }), sceneDbg: () => { const out = []; world.traverse(o => { if (o.isMesh && o.visible && visibleDeep(o)) { o.geometry.computeBoundingSphere(); const c = o.localToWorld(o.geometry.boundingSphere.center.clone()); if (c.distanceTo(camera.position) < o.geometry.boundingSphere.radius * Math.max(o.scale.x, o.scale.y, o.scale.z) + 20) out.push([o.userData.label || o.parent.userData.label || o.type, o.geometry.type, c.toArray().map(v => +v.toFixed(0))]); } }); return out; },
+  clean: on => { document.body.classList.toggle('clean', !!on); dockEl.style.display = on ? 'none' : ''; resize(); req(); }, setGhost, setSoft, showDebrief, smoke: (x, y, z, ms) => smoke(V(x, y, z), ms), smk: () => ({ active: SMK.active, alive: SMK.P.filter(q => q.life > 0).length, vis: Array.from(SMK.al).filter(a => a > 0.01).length, scale: SMK.mat.uniforms.scale.value, p0: SMK.P.filter(q => q.life > 0).slice(0, 2).map(q => q.p.toArray().map(v => +v.toFixed(1))), sz: Array.from(SMK.sz).filter(v => v > 0).slice(0, 3) }), c1DepthEval: (e, a, b, d, sd) => c1DepthEval(VA_(e), dirOf(sd, a, b), d, a, b, sd).k, c2DepthEval: (e, a, b, d, sd) => c2DepthEval(VA_(e), dirOf(sd, a, b), d).k, idealDepth: (lv, e, a, b, sd) => idealDepth(lv, VA_(e), a, b, sd), busy: () => busy, choices: () => choices, step: () => S.step, act: () => S.act, runCurrent, autoplay, setFluoro, IDEAL, idealC1Depth: (e, a, b) => idealC1Depth(VA_(e), a, b)
+} };
+
diff --git a/S12_c1c2/src/js/finish.js b/S12_c1c2/src/js/finish.js
new file mode 100644
index 0000000..cfdabf9
--- /dev/null
+++ b/S12_c1c2/src/js/finish.js
@@ -0,0 +1,114 @@
+/* [Didactic assumption] All presentation dimensions and material settings are display choices.
+   Model thresholds, geometry and reference trajectories are inherited from S12. */
+/* Display-only surfaces for an isolated model. The cut faces are built from the same
+   cord profiles and the clipped VA mesh. They are excluded from hits and fluoroscopy. */
+const neuroCaps=new T.Group(),vascularCaps=new T.Group();
+gNeural.add(neuroCaps);gVasc.add(vascularCaps);
+function face(parent,center,points,material){
+  const vertices=[...center.toArray()],idx=[];
+  for(const p of points)vertices.push(...p.toArray());
+  for(let i=0;i<points.length;i++)idx.push(0,i+1,(i+1)%points.length+1);
+  const g=new T.BufferGeometry();
+  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(idx);g.computeVertexNormals();
+  const mesh=new T.Mesh(g,material);mesh.raycast=()=>{};parent.add(mesh);return mesh;
+}
+function closeProfiles(){
+  const ringMat=std(0xccdce7,0,.32,{side:T.DoubleSide});
+  const csfMat=std(0x82acc2,0,.25,{side:T.DoubleSide,transparent:true,opacity:.59,depthWrite:false,envMapIntensity:.35});
+  const cordMat=std(0xe4c3a6,0,.58,{side:T.DoubleSide,envMapIntensity:.45});
+  const vaMat=std(0x7d231e,0,.55,{side:T.DoubleSide,envMapIntensity:.24});
+  for(const y of [21,-23]){
+    const outline=[],cord=[],cy=canalZ(y);
+    for(let i=0;i<96;i++){
+      const a=i/96*2*Math.PI;
+      outline.push(V(Math.cos(a)*KF(DAX,y)*(1+.01*Math.sin(7*a+y*.3)),y,cy+Math.sin(a)*KF(DAZ,y)));
+      cord.push(cordPt(y,a));
+    }
+    const sec=face(neuroCaps,V(0,y,cy),outline,csfMat);sec.renderOrder=2;
+    face(neuroCaps,V(0,y,cordZ(y)),cord,cordMat);
+    neuroCaps.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(outline,true),96,.17,6,true),ringMat));
+    for(const sd of [-1,1]){
+      const geo=A.VA[sd].geometry, pts=geo.attributes.position, ii=geo.index.array;
+      const cut=[];
+      for(let j=0;j<ii.length;j+=3){
+        for(let l=0;l<3;l++){
+          const a=V().fromBufferAttribute(pts,ii[j+l]),b=V().fromBufferAttribute(pts,ii[j+(l+1)%3]);
+          if(a.y<=y && b.y>y)cut.push(a.lerp(b,(y-a.y)/(b.y-a.y)));
+        }
+      }
+      if(cut.length>=3){
+        const c=cut.reduce((acc,p)=>acc.add(p),V()).multiplyScalar(1/cut.length);
+        cut.sort((a,b)=>Math.atan2(a.z-c.z,a.x-c.x)-Math.atan2(b.z-c.z,b.x-c.x));
+        face(vascularCaps,c,cut,vaMat);
+      }
+    }
+  }
+}
+/* Bake a small amount of inter-surface occlusion at the original vertices.
+   The original vertex locations, triangles and distance fields do not change. */
+function shadeContacts(){
+  for(const [bone,other] of [[A.C1,'C2'],[A.C2,'C1']]){
+    const {position,color}=bone.geometry.attributes,p=V();
+    for(let i=0;i<position.count;i++){
+      p.fromBufferAttribute(position,i);
+      const near=sstep(-4.2,-.25,sdfAt(other,p)),va=Math.abs(p.x)<7?0:1-sstep(-.2,3,vaDist(p,p.x>0?1:-1));
+      const ao=1-.31*near;
+      color.setXYZ(i,color.getX(i)*ao*(1-.18*va),color.getY(i)*ao*(1-.35*va),color.getZ(i)*ao*(1-.43*va));
+    }
+    color.needsUpdate=true;
+    const g=bone.geometry, index=g.index.array,normal=g.attributes.normal;
+    const sums=new Float32Array(normal.count*3),weight=new Float32Array(normal.count);
+    /* Smooth only the shading normals at the coarse source edges. */
+    for(let j=0;j<index.length;j+=3)for(let k=0;k<3;k++){
+      const a=index[j+k],b=index[j+(k+1)%3];
+      const factor=Math.max(0,normal.getX(a)*normal.getX(b)+normal.getY(a)*normal.getY(b)+normal.getZ(a)*normal.getZ(b))**3;
+      weight[a]+=factor;
+      for(let i=0;i<3;i++)sums[3*a+i]+=factor*normal.array[3*b+i];
+    }
+    for(let i=0;i<normal.count;i++){
+      if(!weight[i])continue;
+      p.fromBufferAttribute(normal,i).multiplyScalar(.69).addScaledVector(V().fromArray(sums,3*i),.31/weight[i]).normalize();
+      normal.setXYZ(i,p.x,p.y,p.z);
+    }
+    normal.needsUpdate=true;
+  }
+}
+function tissue(mat,kind,glsl){
+  const prev=mat.onBeforeCompile;
+  mat.onBeforeCompile=(sh,r)=>{
+    if(prev)prev(sh,r);
+    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 tissueP;').replace('#include <begin_vertex>','#include <begin_vertex>\ntissueP=position;');
+    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 tissueP;'+BONEGL)
+      .replace('#include <color_fragment>','#include <color_fragment>\n'+glsl+'\n');
+  };
+  mat.customProgramCacheKey=()=>'tissue_'+kind;
+}
+function finishMaterials(){
+  for(const [i,m] of [M.va,M.vaHl,M.vein].entries()){
+    tissue(m,'vessel'+i,`
+      float uneven=bnN(tissueP*.83);
+      float capillary=bnN(tissueP*4.);
+      diffuseColor.rgb *= (0.90+.25*uneven+.12*(capillary-.5));
+      diffuseColor.rgb *= vec3(1.,.92+uneven*.13,.92+uneven*.09);
+    `);
+  }
+  for(const [i,m] of [M.root,M.drg,M.muscle,M.muscleDeep,M.disc].entries()){
+    const root=i<2;
+    tissue(m,'fibre'+i,`
+      vec3 along=tissueP*${root?'vec3(.17,4.2,4.2)':i===4?'vec3(.42,6.,.42)':'vec3(3.2,.12,3.8)'};
+      float ff=bnN(along);
+      float broad=bnN(tissueP*.72);
+      diffuseColor.rgb *= (1.+(ff-.5)*.51*(1.-smoothstep(.2,.6,length(fwidth(tissueP))))+(broad-.5)*.22);
+    `);
+  }
+  for(const [i,m] of [M.skin,M.skinP].entries()){
+    tissue(m,'drape'+i,`
+      float cloth=bnN(tissueP*.096);
+      float grain=bnN(tissueP*2.7);
+      float weave=sin(tissueP.x*16.)*sin(tissueP.y*16.);
+      float fold=sin(.86*abs(tissueP.x)+.16*tissueP.y+cloth*3.)*.085;
+      vec3 sterile=vec3(.020,.156,.191)*(.65+cloth*.56+.14*grain+.045*weave+fold);
+      diffuseColor.rgb = mix(sterile, diffuseColor.rgb*(.86+.25*cloth+.09*grain),inWin);
+    `);
+  }
+}
diff --git a/S12_c1c2/src/js/section.js b/S12_c1c2/src/js/section.js
new file mode 100644
index 0000000..8443ee2
--- /dev/null
+++ b/S12_c1c2/src/js/section.js
@@ -0,0 +1,263 @@
+/* [Didactic assumption] Display windows and texture shading are illustrative. Contours use the original meshes.
+   Model sections use the same two signed distance fields and VA radii as the evaluator.
+   Axial display is radiological. Sagittal display puts anterior on the left. Cross is normal
+   to the active trajectory. Only real cylinder intersections are coloured in a section. */
+const section = {kind:'axial', level:8, pinned:false, linked:false, key:'', paint:'', raf:0, basis:null, axis:null};
+const scan = $('#scan'), depthSlider = $('#slDepth'), scanCTX = scan.getContext('2d');
+const planeCanvas = document.createElement('canvas'), sliceTexture = new T.CanvasTexture(planeCanvas);
+sliceTexture.encoding = T.sRGBEncoding; sliceTexture.minFilter=T.LinearFilter; sliceTexture.generateMipmaps=false;
+const sheet = new T.Group(), sheetImage = new T.Mesh(new T.PlaneGeometry(1,1),
+  new T.MeshBasicMaterial({map:sliceTexture,side:T.DoubleSide,transparent:true,opacity:.83,toneMapped:false,depthWrite:false,depthTest:false}));
+const sheetRim = new T.LineSegments(new T.EdgesGeometry(sheetImage.geometry),new T.LineBasicMaterial({color:0x249eca,transparent:true,opacity:.74,depthTest:false,depthWrite:false,toneMapped:false}));
+sheet.add(sheetImage,sheetRim); sheetImage.renderOrder=10; sheetRim.renderOrder=11; world.add(sheet); sheet.visible=false;
+function activePath(){
+  if (LAB.study) return LAB.preset==='path' ? LAB.axis : null;
+  if (!traj.on || !traj.e || !traj.res) return null;
+  return {k:traj.k, e:traj.e, d:traj.res.d, L:traj.depth||traj.L, res:traj.res};
+}
+function sectionState(){
+  const s=section, b=s.basis;
+  return {kind:s.kind,level:s.level,pinned:s.pinned,linked:s.linked,axis:s.axis ? s.axis.k:null,
+    center:b?b.o.toArray():null,normal:b?b.n.toArray():null};
+}
+function choosePlane(kind){
+  if (!['axial','sagittal','bore'].includes(kind) || (kind==='bore' && !activePath())) return;
+  section.kind=kind; section.key=''; syncSection(true);
+}
+function markPlane(on){
+  section.linked=!!on; $('#slLink').setAttribute('aria-pressed',String(section.linked));
+  sheet.visible=section.linked && !fluoro && !softOn && !document.body.classList.contains('posmode');
+  $('#slLink').disabled=!!fluoro||softOn||document.body.classList.contains('posmode'); req();
+}
+// Reuse the primary control, including its limits and handler, on compact screens.
+function compactControls() {
+  const panel=$('#slTune'), key=$('#quickKind').value;
+  const src=LAB.study && LAB.preset==='path' && $('#path_'+key);
+  panel.hidden=!src;
+  $('#slice').classList.toggle('hasTune',!!src);
+  if(!src) return;
+  const dest=$('#quickEdit');
+  for(const name of ['min','max','step','value'])dest[name]=src[name];
+  dest.setAttribute('aria-label',$('#quickKind').selectedOptions[0].textContent);
+  $('#quickOut').textContent=src.value+(key==='L'?' mm':'°');
+}
+$('#quickKind').onchange=compactControls;
+$('#quickEdit').oninput=e=>{
+  const src=$('#path_'+$('#quickKind').value);
+  if(!LAB.study || !src)return;
+  src.value=e.target.value;src.dispatchEvent(new Event('input',{bubbles:true}));
+};
+function syncSection(force=false){
+  if (fast) return;
+  const s=section, a=activePath(), state=LAB.study?LAB.preset+'-'+LAB.pathKey:'task'+S.step;
+  const current=state+(a ? ':'+a.k : '');
+  if (!a && s.kind==='bore') s.kind='axial';
+  if (!force && s.key!==current && a && !s.axis) s.kind='bore';
+  if (s.key!==current){
+    s.key=current;
+    if (s.kind==='bore' && a) s.level=Math.min(10,a.L/2);
+    else if (a) {
+      const q=a.e.clone().addScaledVector(a.d,a.L/2);
+      s.level=Math.round((s.kind==='sagittal'?q.x:q.y)*2)/2;
+    } else if (s.kind==='sagittal') s.level=0;
+    else if (LAB.study) s.level=LAB.preset==='C2'?-10:LAB.preset==='construct'?4:8;
+    else s.level=[0,2,5,6,9].includes(S.step)?8:-6;
+  }
+  s.axis=a;
+  const bore=s.kind==='bore', sag=s.kind==='sagittal';
+  const lo=bore?0:sag?-37:-24, hi=bore?a.L:sag?37:21;
+  if(!bore) s.pinned=false;
+  const minButton=$('#slMin');
+  minButton.hidden=!bore || !Number.isFinite(a.res.narrowAt);
+  if(s.pinned && !minButton.hidden)s.level=a.res.narrowAt;
+  minButton.setAttribute('aria-pressed',String(s.pinned));
+  s.level=clamp(s.level,lo,hi);
+  const post=LAB.study && LAB.preset==='construct' ? 'reference' : LAB.study ? 'base' : Object.keys(S.holes).join(',')+Object.keys(S.screws).join(',')+'#'+S.act;
+  const stamp=[s.kind,s.level,current,post,a && [a.e.x,a.e.y,a.e.z,...a.d.toArray(),a.L],document.body.classList.contains('wideSection')].join('|');
+  if (s.paint===stamp && !force) return;
+  s.paint=stamp;compactControls();
+  depthSlider.min=String(lo); depthSlider.max=String(hi); depthSlider.value=s.level;
+  $('#slValue').textContent=(bore?'Depth ':sag?'X ':'Y ')+(s.level>0 && !bore?'+':'')+s.level+' mm';
+  $('#sliceTitle').textContent=a?a.k.substring(0,2)+' · '+(a.k.endsWith('L')?'L':'R'):'C1/2 section';
+  document.querySelectorAll('[data-plane]').forEach(b=>{b.hidden=b.dataset.plane==='bore'&&!a;b.setAttribute('aria-pressed',s.kind===b.dataset.plane);});
+  const legend=[['#f5e6bf','Bone'],['#ff7569','VA'],['#89c7ec','Dura']];
+  if (a) legend.push(['#6de5e7','Ø 3.5']);
+  else if (post==='reference'||(!LAB.study && Object.keys(S.screws).length)) legend.push(['#6de5e7','Shaft']);
+  else if (!LAB.study && Object.keys(S.holes).length) legend.push(['#6de5e7','Track']);
+  else legend.push(['#f4b994','Cord']);
+  $('#sLegend').innerHTML=legend.map(([c,t])=>'<span><i style="background:'+c+'"></i>'+t+'</span>').join('');
+  if (!s.raf) s.raf=requestAnimationFrame(()=>{s.raf=0;paintSection();});
+}
+function sliceFrame(s){
+  const sag=s.kind==='sagittal', cross=s.kind==='bore', a=s.axis;
+  let o,u,v,width;
+  if (cross && a) {
+    o=a.e.clone().addScaledVector(a.d,s.level);
+    u=V(0,1,0).cross(a.d).normalize();
+    v=u.clone().cross(a.d).normalize(); width=41;
+  } else if (sag) { o=V(s.level,-.5,-1); u=V(0,0,1); v=V(0,-1,0); width=85; }
+  else { o=V(0,s.level,2.4); u=V(-1,0,0); v=V(0,0,1); width=96; }
+  const n=u.clone().cross(v).normalize();
+  return {o,u,v,n,width};
+}
+function mapOnSlice(frame,p) {
+  const q=p.clone().sub(frame.o);
+  return [q.dot(frame.u),q.dot(frame.v),q.dot(frame.n)];
+}
+function tracksForSlice(){
+  const primary=section.axis;
+  if (primary) return [{...primary,r:SCREW_R}];
+  const screws=LAB.study?(LAB.preset==='construct'?reference.screws:{}):S.screws;
+  const items=Object.values(screws).map(sc=>({e:sc.userData.head,d:sc.userData.out.clone().negate(),L:sc.userData.len,r:SCREW_R}));
+  if (!LAB.study) for (const [k,h] of Object.entries(S.holes)) if (!screws[k]) items.push({e:h.e,d:h.d,L:h.L,r:h.r||DRILL_R});
+  return items;
+}
+/* Project only nearby VA segments. Distances are tested in the full 3D plane basis. */
+function sliceVessels(frame){
+  const list=[];
+  for(const sd of [-1,1]){
+    const pts=VAPTS[sd].map(p=>mapOnSlice(frame,p)),rr=VARAD[sd];
+    for(let i=0;i<pts.length-1;i++){
+      const [x,y,z]=pts[i], [x1,y1,z1]=pts[i+1], r=Math.max(rr[i],rr[i+1])+.45;
+      if(Math.min(z,z1)>r||Math.max(z,z1)<-r) continue;
+      const dx=x1-x,dy=y1-y,dz=z1-z;
+      list.push({x,y,z,dx,dy,dz,r:rr[i],dr:rr[i+1]-rr[i],inv:1/Math.max(1e-8,dx*dx+dy*dy+dz*dz),left:Math.min(x,x1)-r,right:Math.max(x,x1)+r,top:Math.min(y,y1)-r,bottom:Math.max(y,y1)+r});
+    }
+  }
+  return list;
+}
+/* Intersect each original triangle with the selected plane. Alternate the sorted crossings
+   along each raster row. The original SDF grids end before some peripheral processes,
+   so the mesh defines the silhouette, while the fields shade the interior. */
+function contourMask(mesh,frame,nx,ny){
+  const pos=mesh.geometry.attributes.position.array, idx=mesh.geometry.index.array;
+  const scale=nx/frame.width, {o,u,v,n}=frame;
+  const coord=new Float64Array(pos.length);
+  for(let i=0;i<pos.length;i+=3){
+    const x=pos[i]-o.x,y=pos[i+1]-o.y,z=pos[i+2]-o.z;
+    coord[i]=(x*u.x+y*u.y+z*u.z)*scale+nx*.5;
+    coord[i+1]=(x*v.x+y*v.y+z*v.z)*scale+ny*.5;
+    coord[i+2]=x*n.x+y*n.y+z*n.z;
+  }
+  const lines=Array.from({length:ny},()=>[]);
+  for(let i=0;i<idx.length;i+=3){
+    let x1=0,y1=0,x2=0,y2=0,count=0;
+    for(let k=0;k<3;k++){
+      const a=idx[i+k]*3,b=idx[i+(k+1)%3]*3,da=coord[a+2],db=coord[b+2];
+      if((da<0)===(db<0))continue;
+      const t=da/(da-db);
+      const x=lerp(coord[a],coord[b],t),y=lerp(coord[a+1],coord[b+1],t);
+      if(!count){x1=x;y1=y;}else{x2=x;y2=y;}
+      count++;
+    }
+    if(count!==2||y1===y2)continue;
+    const min=Math.max(0,Math.ceil(Math.min(y1,y2)-.5)),max=Math.min(ny,Math.ceil(Math.max(y1,y2)-.5));
+    for(let j=min;j<max;j++)lines[j].push(lerp(x1,x2,(j+.5-y1)/(y2-y1)));
+  }
+  const mask=new Uint8Array(nx*ny);
+  for(let j=0;j<ny;j++){
+    const hits=lines[j].sort((a,b)=>a-b);
+    if(hits.length%2){mask.fill(2,j*nx,(j+1)*nx);continue;}
+    for(let m=0;m<hits.length;m+=2){
+      const x0=clamp(Math.ceil(hits[m]-.5),0,nx), x1=clamp(Math.ceil(hits[m+1]-.5),0,nx);
+      mask.fill(1,j*nx+x0,j*nx+x1);
+    }
+  }
+  return mask;
+}
+function paintSection(){
+  const s=section, frame=s.basis=sliceFrame(s), {o,u,v,n,width}=frame, paths=tracksForSlice(), vessels=sliceVessels(frame);
+  const large=document.body.classList.contains('wideSection'), nx=large?1000:460,ny=Math.round(nx*.6522);
+  if (scan.width!==nx || planeCanvas.width!==nx) {scan.width=planeCanvas.width=nx;scan.height=planeCanvas.height=ny;}
+  const dx=width/nx, size=1/dx, ctx=scanCTX, image=ctx.createImageData(nx,ny), data=image.data, p=V();
+  const hide1=LAB.study&&LAB.preset==='C2',hide2=LAB.study&&LAB.preset==='C1';
+  
+  const m1=hide1?null:contourMask(A.C1,frame,nx,ny), m2=hide2?null:contourMask(A.C2,frame,nx,ny);
+  const smooth=(x)=>x*x*(3-2*x);
+  function shell(mask,key,i){
+    if(!mask||mask[i]===0)return -8;
+    const dist=sdfAt(key,p);
+    if(mask[i]===2)return dist;
+    return dist<=-7.99?.56:Math.max(.05,dist);
+  }
+  for (let j=0;j<ny;j++){
+    const fy=(j+.5-ny/2)*dx, nearby=vessels.filter(seg=>fy>=seg.top&&fy<=seg.bottom);
+    const origin=o.clone().addScaledVector(v,fy);
+    for(let i=0;i<nx;i++){
+      const fx=(i+.5-nx/2)*dx; p.copy(origin).addScaledVector(u,fx);
+      const ix=(j*nx+i)*4;
+      const d1=shell(m1,'C1',ix/4), d2=shell(m2,'C2',ix/4), dist=Math.max(d1,d2);
+      let r=0,g=0,b=0,alpha=0;
+      if(dist> -dx*.7){
+        let hash=(Math.imul(i,374761393)+Math.imul(j,668265263))|0;
+        hash=Math.imul(hash^(hash>>>13),1274126177);
+        const seed=((hash^(hash>>>16))>>>0)/4294967296;
+        const cortex=1-sstep(.28,1.52,dist), core=Math.min(1,Math.max(0,dist*.19));
+        const texture=(seed-.5)*36 + Math.sin(p.x*3.1+p.y*1.6+p.z*1.2)*6 +Math.sin(p.z*3.2+p.y*.6-p.x*2.7)*6;
+        const porous=(1-cortex)*texture;
+        r=184-33*core+69*cortex+porous; g=162-38*core+79*cortex+porous; b=126-26*core+85*cortex+porous;
+        if(d2>d1){r-=10;g-=3;b+=7;}
+        if(dist<.24){r=255;g=252;b=238;}
+        alpha=255*smooth(clamp(dist/dx+.7,0,1));
+      }else if(Math.abs(p.x)<12.7 && p.y>=-50 && p.y<=40){
+        const cz=canalZ(p.y);
+        const ratio=Math.hypot(p.x/KF(DAX,p.y),(p.z-cz)/KF(DAZ,p.y));
+        if(ratio<1.035){
+          r=46+16*ratio;g=86+26*ratio;b=116+19*ratio;alpha=224;
+          if(ratio>.97){r=148;g=206;b=242;alpha=255;}
+          const xx=p.x/KF(CAX,p.y),zz=(p.z-cz+.9)/KF(CAZ,p.y);
+          const cord=Math.hypot(xx,zz)/cordR(Math.atan2(zz,xx));
+          if(cord<=1){
+            r=237-38*cord;g=183-54*cord;b=147-35*cord;alpha=255;
+            if(cord>.92){r=255;g=220;b=188;}
+          }
+        }
+      }
+      let vd=100;
+      for(let l=0;l<nearby.length;l++){
+        const c=nearby[l];if(fx<c.left||fx>c.right)continue;
+        const xx=fx-c.x, yy=fy-c.y, t=clamp((c.dx*xx+c.dy*yy-c.dz*c.z)*c.inv,0,1);
+        vd=Math.min(vd,Math.sqrt((xx-t*c.dx)**2+(yy-t*c.dy)**2+(c.z+t*c.dz)**2)-c.r-c.dr*t);
+      }
+      if(vd<.08){
+        const wall=1-sstep(.08,.38,-vd);r=198+57*wall;g=41+121*wall;b=51+93*wall;alpha=255;
+      }
+      for(const path of paths){
+        const x=p.x-path.e.x, y=p.y-path.e.y, z=p.z-path.e.z, t=x*path.d.x+y*path.d.y+z*path.d.z;
+        if(t < -1e-6||t>path.L+1e-6) continue;
+        const gap=x*x+y*y+z*z-t*t;
+        if(gap>path.r**2) continue;
+        const edge=gap>(path.r-.26)**2;
+        r=edge?156:18;g=edge?255:171;b=edge?250:189;alpha=255;
+      }
+      data[ix]=r;data[ix+1]=g;data[ix+2]=b;data[ix+3]=alpha;
+    }
+  }
+  planeCanvas.getContext('2d').putImageData(image,0,0);
+  ctx.putImageData(image,0,0);
+  ctx.save();ctx.scale(nx/460,nx/460);
+  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='500 16px "IBM Plex Mono",monospace';
+  ctx.fillStyle='#d3e6ee';ctx.shadowColor='#122e44';ctx.shadowBlur=4;
+  const tags=s.kind==='axial'?['R','L','A','P']:s.kind==='sagittal'?['A','P','S','I']:['R','L','S','I'];
+  [[22,150],[438,150],[230,13],[230,286]].forEach(([x,y],i)=>{ctx.fillText(tags[i],x,y);});
+  const scale=s.kind==='bore'?5:10, sw=scale*460/width;
+  ctx.strokeStyle='#c1dbe8';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(22,270);ctx.lineTo(22,277);ctx.lineTo(22+sw,277);ctx.lineTo(22+sw,270);ctx.stroke();ctx.font='500 13px "IBM Plex Mono",monospace';ctx.fillText(scale+' mm',22+sw/2,258);
+  if(s.kind==='bore' && s.axis) {
+    ctx.strokeStyle='#a5ffff';ctx.lineWidth=1.7;
+    for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(230,150-25);ctx.lineTo(230,150-37);ctx.stroke();ctx.translate(230,150);ctx.rotate(Math.PI/2);ctx.translate(-230,-150);}
+  }
+  ctx.restore();
+  sheet.position.copy(o); sheet.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(u,v.clone().negate(),n.clone().negate()));
+  sheet.scale.set(width,ny*dx,1); sliceTexture.needsUpdate=true;
+  markPlane(s.linked);
+}
+function enlargeSection(on){
+  document.body.classList.toggle('wideSection',on); $('#sEnlarge').innerHTML=icon(on?'close':'full');$('#sEnlarge').setAttribute('aria-label',on?'Close enlarged section':'Enlarge section');
+  syncSection(true);
+}
+document.querySelectorAll('[data-plane]').forEach(b=>b.onclick=()=>choosePlane(b.dataset.plane));
+$('#slMin').onclick=()=>{section.pinned=!section.pinned;syncSection();};
+depthSlider.oninput=()=>{section.pinned=false;section.level=Number(depthSlider.value);syncSection();};
+$('#slLink').onclick=()=>markPlane(!section.linked);
+scan.onclick=$('#sEnlarge').onclick=()=>enlargeSection(!document.body.classList.contains('wideSection'));
+document.addEventListener('pointerdown',e=>{if(document.body.classList.contains('wideSection') && !$('#slice').contains(e.target)){e.stopPropagation();e.preventDefault();enlargeSection(false);}},true);
diff --git a/S12_c1c2/src/js/studio.js b/S12_c1c2/src/js/studio.js
new file mode 100644
index 0000000..4da922d
--- /dev/null
+++ b/S12_c1c2/src/js/studio.js
@@ -0,0 +1,411 @@
+/* [Didactic assumption] All presentation dimensions and material settings are display choices.
+   Model thresholds, geometry and reference trajectories are inherited from S12. */
+/* Presentation controls sit outside the scored workflow. No extra WebGL context. */
+const LAB={study:false, preset:'all', isolated:true, pathKey:'C2L', axis:null, memorized:null, currentPlane:'', lastLabels:'', lastRaycast:-1e8};
+const drawings={
+  cube:'M12 2 3 7v10l9 5 9-5V7z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5',
+  steps:'M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1',
+  list:'M8 4H5v18h14V4h-3 M9 2h6v4H9z M8 11h8 M8 15h8',
+  info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6M12 7v.5',
+  xray:'M17 5a8.6 8.6 0 1 0 0 14M16 3h5v5h-5z M16 16h5v5h-5z M7 21h6',
+  plus:'M5 12h14M12 5v14',minus:'M5 12h14',frame:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',
+  full:'M14 4h6v6M4 14v6h6M20 4l-7 7M4 20l7-7',close:'M5 5l14 14M19 5 5 19',
+  crop:'M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5M7 9l5-3 5 3v6l-5 3-5-3z',
+  situs:'M2 5c6 4 14 4 20 0M2 10c6 4 14 4 20 0M2 15c6 4 14 4 20 0',
+  ghost:'M2 12Q12 -3 22 12Q12 27 2 12M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
+  tag:'M3 3h9l9 9-9 9-9-9zM8 8h.1M7 8a1 1 0 1 1 2 0 1 1 0 1 1-2 0',
+  pen:'M4 6h13v13H4zM9 3h12v12',reset:'M4 4v6h6 M4 10a8.4 8.4 0 1 1 1 7',
+  rotate:'M7 7C-3 10 2 17 12 17s15-7 5-10M9 14l3 3-3 3M12 3v7',
+  plane:'M2 9l10-6 10 6-10 6zM2 14l10 6 10-6',play:'M7 4v16l13-8z'
+};
+function icon(k){return '<svg viewBox="0 0 24 24" fill="'+(k==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+drawings[k]+'"/></svg>';}
+function pane(id){
+  document.body.dataset.pane=id;
+  document.querySelectorAll('button[data-pane]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.pane===id));
+}
+function isSolo(){return !fluoro&&!softOn&&(LAB.study || (LAB.isolated && !(S.step===1 && S.act===0)));}
+const cutTop = new T.Plane(V(0,-1,0),21), cutBottom=new T.Plane(V(0,1,0),23);
+function applyContext(){
+  const solo=isSolo(), ax=curView==='axial', ctx=!solo&&!softOn;
+  document.body.classList.toggle('isolated',solo);
+  gCtx.visible=!solo;
+  neuroCaps.visible=solo;vascularCaps.visible=solo && !(LAB.study && LAB.preset==='veins');
+  for(const sd of [-1,1]) A.gon[sd].layers.set(solo?2:0);
+  gSkull.visible=!!fluoro || (ctx || softOn) && !ax;
+  gMand.visible=!!fluoro || ctx&&!ax&&!['surgeon','c1','c2','c1R','c2R','joint'].includes(curView);
+  skullParts.forEach(m=>m.visible=!!fluoro||ctx&&['lateral','overview','incision'].includes(curView));
+  const signature=solo?'C12':ax?'top':'full';
+  if(LAB.currentPlane!==signature) {
+    LAB.currentPlane=signature;
+    const clips=solo?[cutTop,cutBottom]:ax?[axialClip]:[];
+    for(const m of [M.dura,M.cord,M.rootlet,M.pialA,M.pialV,M.dent,M.nerveT,M.va,M.vaHl,M.vein,M.veinC,M.root,M.rootHl,M.drg,M.membrane]){m.clipShadows=true;m.clippingPlanes=clips;m.needsUpdate=true;}
+    for(const sd of [-1,1]) {
+      const o=A.VA[sd].userData.ol; o.material.clippingPlanes=clips; o.material.needsUpdate=true;
+    }
+  }
+  markPlane(section.linked);
+}
+function viewPreset(name){
+  if(softOn) {
+    if(!skinCut.on) return VIEWS.incision;
+    return VIEWS_S[name]||VIEWS_S.wound;
+  }
+  if(!isSolo()) return VIEWS[name];
+  const p=LAB.study?LAB.preset:'', one=p==='C1'||p==='C2';
+  const implant=p==='construct'||(!LAB.study && S.step>=7), target=V(0,p==='C1'?9:p==='C2'?-6:-1,implant?5:1);
+  const dist=p==='C2'?110:p==='C1'?129:implant?142:132;
+  const along=(x,y,z,scale=1,t=target)=>({t,p:t.clone().addScaledVector(V(x,y,z).normalize(),dist*scale)});
+  if(name==='overview') return along(-.55,.47,1,1.01,V(-3,0,implant?5:1));
+  if(name==='posterior') return along(0,.01,1,1.04);
+  if(name==='lateral') return along(-1,0,0,.91);
+  if(name==='axial') return along(0,1,.003,1.05);
+  if(name==='surgeon') return along(-.25,-.29,1,.95);
+  if(name==='c1'||name==='c2'||name==='c1R'||name==='c2R'){
+    const side=name.endsWith('R')?1:-1, c1=name.startsWith('c1');
+    return along(side*(c1?.58:.62),c1?-.3:-.23,1,.82,V(side*10,c1?3:-4,4));
+  }
+  if(name==='jointP')return along(-.52,-.62,1,.86,V(-12,1,3));
+  if(name==='joint')return along(-.9,-.21,1,.85,V(-10,1,1));
+  if(name==='arch')return along(-.16,.62,1,1.1,V(0,4,5));
+  return VIEWS[name];
+}
+function setInk(on){
+  ink=!!on;
+  world.traverse(o=>{if(o.userData.ink)o.visible=ink&&!(ghost&&[M.bone,M.boneCtx,M.skull].includes(o.parent.material));});
+  syncToolbar();req();
+}
+function lightStudio(dim){
+  document.body.classList.toggle('dim',dim);
+  $('#light span').textContent=dim?'Theatre':'Studio';
+  $('#light').setAttribute('aria-pressed',dim);
+  hemi.intensity=dim?.26:.4; key.intensity=dim?1.13:1.32; fill.intensity=dim?.32:.37;
+  rim.intensity=dim?1.55:.84; head.intensity=dim?.17:.24;
+  renderer.toneMappingExposure=dim?.85:.97;
+  req();
+}
+function zoomPage(factor){
+  camTok++;
+  const delta=camera.position.clone().sub(controls.target);
+  const d=clamp(delta.length()*factor,controls.minDistance,controls.maxDistance);
+  camera.position.copy(controls.target).addScaledVector(delta.normalize(),d);controls.update();req();
+}
+function drawCompass(){
+  const c=$('#compass'),ctx=c.getContext('2d');ctx.clearRect(0,0,172,172);
+  if(fluoro) return;
+  const q=camera.quaternion.clone().invert();
+  const axes=[['R','L',V(1,0,0),'#be5c4d'],['S','I',V(0,1,0),'#118477'],['P','A',V(0,0,1),'#286da3']];
+  const ends=[];
+  for(const [a,b,d,col] of axes){
+    d.applyQuaternion(q);
+    if(Math.hypot(d.x,d.y)<.31)continue;
+    ends.push({name:d.z>=-.05?a:b,sgn:d.z>=-.05?1:-1,d,col});
+  }
+  ctx.save();ctx.translate(86,86);ctx.font='600 25px "IBM Plex Sans", sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
+  for(const e of ends){
+    const x=e.sgn*e.d.x*62,y=-e.sgn*e.d.y*62;ctx.lineWidth=4;ctx.strokeStyle=e.col;ctx.beginPath();ctx.moveTo(-x*.43,-y*.43);ctx.lineTo(x,y);ctx.stroke();
+    ctx.fillStyle=e.col;ctx.beginPath();ctx.arc(x,y,18,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.fillText(e.name,x,y+.8);
+  }
+  ctx.beginPath();ctx.arc(0,0,6,0,2*Math.PI);ctx.fillStyle='#fff';ctx.fill();ctx.restore();
+}
+const reference={group:new T.Group(),screws:{},rods:[]};
+world.add(reference.group);reference.group.visible=false;
+function referenceAxis(k,edit={}){
+  const lv=k.slice(0,2),sd=k.endsWith('L')?-1:1, id=IDEAL[k], e=VA_(id.e);
+  const a=edit.a??id.a,b=edit.b??id.b,L=edit.L??idealDepth(lv,e,id.a,id.b,sd);
+  const res=evalTraj(lv,sd,e,a,b,L);
+  return {e,d:res.d,k,a,b,L,res};
+}
+function buildReference(){
+  if(reference.rods.length)return;
+  /* Independent view of the trainer's default choices. No writes to S, RES or choices. */
+  for(const lv of ['C1','C2']){
+    const axes=['L','R'].map(side=>referenceAxis(lv+side)), is1=lv==='C1';
+    const target=(axes[0].L+axes[1].L)/2+(is1?C1_SHANK-1:0);
+    const length=LEN[lv].reduce((a,b)=>Math.abs(a-target)<Math.abs(b-target)?a:b);
+    for(const path of axes){
+      const sc=makeScrew(length,is1?C1_SHANK:0,is1?M.tiC1:M.tiC2);
+      const head=path.e.clone().addScaledVector(path.d,is1?1.5-C1_SHANK:-2),out=path.d.clone().negate();
+      placeAlong(sc,head,out);sc.rotateY(-14);
+      Object.assign(sc.userData,{key:path.k,head,out});reference.group.add(sc);reference.screws[path.k]=sc;
+    }
+  }
+  const span=saddle(reference.screws.C1L).distanceTo(saddle(reference.screws.C2L));
+  const length=ROD.find(l=>l>=span+5&&l<=span+15)||30;
+  for(const side of ['L','R']){
+    const a=reference.screws['C1'+side],b=reference.screws['C2'+side];
+    const dir=a.userData.head.clone().sub(b.userData.head).normalize();
+    for(const sc of [a,b]){alignTulip(sc,dir);sc.userData.set.visible=true;}
+    const lo=saddle(b).addScaledVector(dir,-3);
+    const rod=new T.Mesh(new T.CylinderGeometry(1.75,1.75,1,28),M.rod);
+    rod.castShadow=rod.receiveShadow=true;reference.group.add(rod);
+    stretch(rod,lo,lo.clone().addScaledVector(dir,length));reference.rods.push(rod);
+  }
+}
+const MODELS={
+  all:['C1 + C2','#e1d1b3','Overview','Atlas and axis','Follow the red vertebral arteries around the atlas. The yellow C2 roots run through the blue venous plexus.'],
+  C1:['Atlas','#dcc396','C1','C1 · Atlas','Rotate superiorly to inspect the anterior and posterior arches, both lateral masses and the arterial grooves. The sides of this model are asymmetric.'],
+  C2:['Axis','#c4af91','C2','C2 · Axis','Inspect the dens, superior facets and the two isthmi. Compare the left and right pedicle corridors in the trajectory view.'],
+  VA:['Vertebral arteries','#c93e39','VA','Arterial course','The arterial paths follow the model foramina and C1 grooves. The surrounding bone is transparent. Switch Ghost off to see the surfaces.'],
+  nerves:['Cord and C2 roots','#ecbb4e','Neural','Neural structures','The cord, dural sac, nerve roots and ganglia are schematic. Rotate to see how the roots pass between C1 and C2.'],
+  veins:['Venous plexus','#4268a2','Vessels','C2 venous plexus','Inspect the blue plexus around the C2 ganglion. The detailed small vessels are schematic.'],
+  path:['Screw corridors','#31b6b7','4 axes','Explore a trajectory','Adjust the angles and drill stop in the guide. Cross cuts perpendicular to the axis. Min tracks the smallest sampled bone margin. No changes are transferred to the procedure.'],
+  construct:['Screws and rods','#7a9cbb','Fixation','Reference construct','The four screws follow the default model trajectories. The rods run through the two saddles on each side. Toggle Ghost to reveal the threaded portions.']
+};
+const pathGroup=new T.Group();world.add(pathGroup);pathGroup.visible=false;
+const pathBody=unitCyl(SCREW_R,new T.MeshPhysicalMaterial({color:0x1599ae,metalness:.25,roughness:.36,transparent:true,opacity:.48,depthWrite:false,envMap}));
+const pathAxis=unitCyl(.38,new T.MeshBasicMaterial({color:0x127584,toneMapped:false}));
+const pathTip=marker(new T.MeshBasicMaterial({color:0x19405d,toneMapped:false}),.72);
+pathGroup.add(pathBody,pathAxis,pathTip);
+const pathRings=[];
+for(let i=0;i<8;i++){
+  const ring=new T.Mesh(new T.TorusGeometry(SCREW_R,.095,6,32),new T.MeshBasicMaterial({color:0xffffff,toneMapped:false}));pathGroup.add(ring);pathRings.push(ring);
+}
+function refreshPath(){
+  const path=activePath();
+  pathGroup.visible=!!path;
+  if(!path)return;
+  const {e,d,L,res}=path, tip=e.clone().addScaledVector(d,L);
+  const c=res.status==='ok'?0x0b9580:res.status==='contact'?0xe39c17:0xd43a3a;
+  pathAxis.material.color.setHex(c);pathBody.material.color.setHex(c);
+  stretch(pathBody,e,tip);stretch(pathAxis,e,tip);pathTip.position.copy(tip);
+  pathRings.forEach((m,i)=>{
+    const t=i===7?L:i*5;m.visible=i===7||t<L-.1;
+    m.position.copy(e).addScaledVector(d,t);m.quaternion.setFromUnitVectors(V(0,0,1),d);
+    m.material.color.setHex(i===0?0x124b60:i===7?c:0xe5ffff);
+  });req();
+}
+function updateAxis(edit={}){
+  LAB.axis=referenceAxis(LAB.pathKey,edit);
+  const {res:r}=LAB.axis;
+  const status=['ok','contact'].includes(r.status)?(r.status==='ok'?'ok':'warn'):'bad';
+  const state={ok:r.minC<0?'Grid tolerance':'Contained',contact:'Contact',breach:'Breach',va:'VA overlap'}[r.status];
+  $('#modelMeasures').innerHTML='<span>Model corridor</span><b class="'+status+'">'+state+'</b><span>Bone margin</span><b>'+fmtSigned(r.minC)+' mm</b><span>VA gap</span><b class="'+(r.va<0?'bad':'ok')+'">'+fmtSigned(r.va)+' mm</b>';
+  for (const k of ['a','b','L']) {$('#value_'+k).textContent=LAB.axis[k]+(k==='L'?' mm':'°');}
+  syncSection();refreshPath();
+}
+function studyGuide(){
+  const box=$('#studyPanel'),k=LAB.pathKey, t=referenceAxis(k),is1=k.startsWith('C1');
+  box.scrollTop=0;
+  if(LAB.preset!=='path'){
+    box.innerHTML='<div class="eyebrow">Section guide</div><h2 style="margin:7px 0">Read the model</h2><p>Slide through the anatomy, or tap the section to enlarge it. The plane icon places this slice in the 3D view.</p><p>Axial sections display the patient’s right on the left. Anterior is on the left in sagittal sections.</p><p class="note">The contours follow the C1 and C2 meshes. Vascular and neural profiles are schematic. The overlay shows the reference anatomy for orientation, even when layers are hidden in 3D.</p><button class="chip" id="toPath">'+icon('plane')+' Inspect screw corridors</button>';
+    $('#toPath').onclick=()=>studyPreset('path');return;
+  }
+  const range=(key,title,lo,hi,step=1)=>'<label class="sl"><span>'+title+'</span><input id="path_'+key+'" type="range" min="'+lo+'" max="'+hi+'" step="'+step+'" value="'+t[key]+'"><output id="value_'+key+'"></output></label>';
+  box.innerHTML='<div class="paths">'+['C1L','C1R','C2L','C2R'].map(s=>'<button class="chip" aria-pressed="'+(s===k)+'" data-k="'+s+'">'+s.slice(0,2)+' · '+(s.endsWith('L')?'Left':'Right')+'</button>').join('')+'</div><p></p>'+
+    range('a','Medial',is1?-5:0,is1?35:50)+range('b','Cranial',is1?-15:0,is1?35:50)+range('L','Drill stop',is1?12:16,is1?34:32,2)+
+    '<div id="modelMeasures" class="measure"></div><p class="note">Signed margins around the 3.5 mm screw envelope. A negative value denotes model overlap. Grid spacing is 1 mm. Min tracks the smallest sampled bone margin along the shaft.</p><button class="chip" id="axisReset">'+icon('reset')+' Reset angles and depth</button>';
+  box.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{LAB.pathKey=b.dataset.k;studyGuide();});
+  $('#axisReset').onclick=studyGuide;
+  box.querySelectorAll('input').forEach(el=>el.oninput=()=>updateAxis({a:+$('#path_a').value,b:+$('#path_b').value,L:+$('#path_L').value}));
+  updateAxis();
+}
+function studyPreset(name){
+  if(!LAB.study || !MODELS[name])return;
+  LAB.preset=name;LAB.axis=null;
+  const [title,c,short,head,body]=MODELS[name];
+  document.querySelectorAll('[data-structure]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.structure===name));
+  $('#modelNotes').innerHTML='<b>'+head+'</b>'+body;
+  A.C1.visible=name!=='C2';A.C2.visible=name!=='C1';
+  gNeural.visible=['all','nerves','veins','path','construct'].includes(name);
+  gVasc.visible=!['C1','C2','nerves'].includes(name);
+  for(const sd of [-1,1]){
+    A.plexus[sd].visible=['all','veins'].includes(name);
+    A.VA[sd].visible=name!=='veins';
+    for(const k of ['root','drg','vr'])A[k][sd].visible=name!=='construct';
+    A.gon[sd].visible=false;
+  }
+  A.membrane.visible=name==='all';
+  reference.group.visible=name==='construct';
+  if(reference.group.visible)buildReference();
+  setGhost(['VA','nerves','veins','path'].includes(name));
+  studyGuide();
+  if(name==='path') {choosePlane('bore');if(matchMedia('(max-width:960px), (max-width:1140px) and (orientation:portrait)').matches)pane('guide');}
+  else {if(section.kind==='bore')section.kind='axial';syncSection(true);}
+  refreshPath();setView(name==='C1'||name==='C2'?'axial':'overview',360);syncToolbar();
+}
+function switchStudy(yes){
+  if(yes===LAB.study || busy || autoRun)return;
+  hideXR();toastEl.classList.remove('show');camTok++;
+  if(yes){
+    if(fluoro)setFluoro(null);
+    const saved=LAB.memorized={curView,softOn,softAuto,ghost,ink,showAnat,p:camera.position.clone(),t:controls.target.clone(),pos:document.body.classList.contains('posmode'),pane:document.body.dataset.pane,
+      kind:section.kind,level:section.level,linked:section.linked,pinned:section.pinned,props:[],holes:HOLE_U.nHoles.value};
+    function remember(o){saved.props.push({o,visible:o.visible,position:o.position.clone(),scale:o.scale.clone(),material:o.material});}
+    if(saved.pos)showPos(false);
+    for(const o of [A.C1,A.C2,gInst,gImpl,gNeural,gVasc,graftMesh,A.membrane,...Object.values(fx).filter(Boolean),...COMPFX.map(x=>x.obj||x.o||x).filter(o=>o.isObject3D),...HOLES.map(h=>h.liner).filter(Boolean)])remember(o);
+    for(const o of [gInst,gImpl,graftMesh,...Object.values(fx).filter(Boolean),...COMPFX.map(x=>x.obj||x.o||x).filter(o=>o.isObject3D),...HOLES.map(h=>h.liner).filter(Boolean)])o.visible=false;
+    for(const sd of [-1,1]){
+      for(const k of ['VA','root','drg','gon','vr','plexus'])remember(A[k][sd]);
+      for(const k of ['root','gon','vr'])A[k][sd].position.set(0,0,0);
+      A.VA[sd].material=M.va;
+      A.drg[sd].position.copy(VA_(LM.drg[String(sd)]));
+      A.plexus[sd].children.forEach(m=>{remember(m);m.material=M.vein;m.scale.setScalar(1);});
+    }
+    LAB.study=true;softOn=false;HOLE_U.nHoles.value=0;
+    section.kind='axial';section.key='';section.pinned=false;markPlane(false);LAB.pathKey='C2L';
+    document.body.classList.add('studying');pane('task');showAnat=true;
+    studyPreset('all');$('#explore').scrollTop=0;
+  }else{
+    const mem=LAB.memorized;
+    LAB.study=false;LAB.axis=null;reference.group.visible=false;
+    for(const {o,visible,position,scale,material} of mem.props){
+      o.visible=visible;o.position.copy(position);o.scale.copy(scale);if(material)o.material=material;
+    }
+    HOLE_U.nHoles.value=mem.holes;curView=mem.curView;softOn=mem.softOn;softAuto=mem.softAuto;showAnat=mem.showAnat;
+    document.body.classList.remove('studying');pane(mem.pane);if(mem.pos)showPos(true);
+    setGhost(mem.ghost);setInk(mem.ink);applySoft();
+    camera.position.copy(mem.p);controls.target.copy(mem.t);controls.update();
+    section.kind=mem.kind;section.pinned=mem.pinned;section.axis=activePath();section.key='';syncSection(true);section.level=mem.level;markPlane(mem.linked);syncSection(true);refreshPath();
+    LAB.memorized=null;
+  }
+  $('#study').setAttribute('aria-pressed',yes);$('#practice').setAttribute('aria-pressed',!yes);
+  $('button[data-pane=task]').textContent=yes?'Anatomy':'Task';$('button[data-pane=guide]').textContent=yes?'Inspect':'Guide';
+  syncToolbar();resize();req();
+}
+/* Cast from the camera to a short list of actual mesh vertices, then attach the label
+   to the first visible surface. Do not draw a leader through an opaque neighbour. */
+const labelCaster=new T.Raycaster(), xyV=new T.Vector2();
+function anatEdge(txt,obj,hit,c,w,h){
+  if(!['C1 (atlas)','C2 (axis)','Vertebral artery','C2 root and ganglion'].includes(txt))return true;
+  if(hit.face && hit.face.normal.clone().transformDirection(obj.matrixWorld).dot(labelCaster.ray.direction)>-.22)return false;
+  return true;
+}
+function anchorFor(L,obstacles,w,h){
+  const txt=L.key || L.el.textContent, inst=!L.el.classList.contains('anat'), choices=[];
+  let obj=L.obj;
+  const right=curView.endsWith('R') || camera.position.x>14;
+  if(txt==='Vertebral artery')obj=A.VA[right?1:-1];
+  if(txt==='C2 root and ganglion')obj=A.drg[right?1:-1];
+  if(txt==='Venous plexus')obj=A.plexus[right?1:-1];
+  if(!visibleDeep(obj)) return null;
+  const fixed=inst||['C1/2 joint','Posterior tubercle C1','Anterior tubercle','Dens','Spinous process'].includes(txt);
+  const worldPt=obj.localToWorld(L.local.clone());
+  const points=[worldPt];
+  if(!fixed){
+    const preferred=txt==='C1 (atlas)'?V(-18,10,14):txt==='C2 (axis)'?V(6,-13,17):txt==='Vertebral artery'?V(right?18:-18,14,9):null;
+    if(preferred) points.unshift(preferred);
+    if(obj.isMesh && obj.geometry.attributes.position) {
+      const arr=obj.geometry.attributes.position;
+      for(let i=0;i<arr.count;i+=Math.max(1,Math.floor(arr.count/115))){
+        const q=V().fromBufferAttribute(arr,i).applyMatrix4(obj.matrixWorld);points.push(q);
+      }
+    } else if(obj.isGroup){
+      for(const m of obj.children) if(m.isMesh && m.visible){const arr=m.geometry.attributes.position;points.push(V().fromBufferAttribute(arr,Math.floor(arr.count/2)).applyMatrix4(m.matrixWorld));}
+    }
+  }
+  const preferLeft=txt==='Vertebral artery'||txt==='C2 root and ganglion'||txt==='Venous plexus'||txt==='Occiput';
+  const left=preferLeft?!right:right, ty=txt==='Occiput'?.23:txt==='Vertebral artery'?.25:txt==='C1 (atlas)'?.32:txt==='C2 (axis)'?.69:.52;
+  for(const p of points){
+    if(isSolo()&&(p.y>21||p.y< -23)&&!inst)continue;
+    const q=p.clone().project(camera),x=(q.x+1)*w/2,y=(1-q.y)*h/2;
+    if(q.z>=1||q.z< -1||x<6||y<7||x>w-6||y>h-8)continue;
+    const border= Math.min(x,w-x,y,h-y);
+    const priority=txt==='C1 (atlas)'?Math.max(0,11-p.z)*.042+Math.abs(p.y-7)*.011:txt==='C2 root and ganglion'?p.distanceTo(obj.position)*.16:0;
+    const cost=Math.abs(x/w-(txt==='Occiput'?.44:left?.21:.75))*.64+Math.abs(y/h-ty)+priority+Math.max(0,.1-border/h)+((txt==='Vertebral artery'&&p.y< -2)?.22:0);
+    choices.push({p,q,x,y,cost});
+  }
+  choices.sort((a,b)=>a.cost-b.cost);
+  if(inst)return choices[0];
+  for(let i=0;i<Math.min(choices.length,12);i++){
+    const c=choices[i];labelCaster.setFromCamera(xyV.set(c.q.x,c.q.y),camera);
+    const hits=labelCaster.intersectObject(obj,!!obj.isGroup);
+    const first=hits.find(x=>!isSolo()||x.point.y>=-23&&x.point.y<=21);
+    if(!first || (fixed && first.point.distanceTo(c.p)>2.8))continue;
+    if(txt==='Occiput' && first.point.y<26)continue;
+    if(txt==='Vertebral artery' && duraGap(first.point)<0 && !ghost && gNeural.visible)continue;
+    labelCaster.far=first.distance+.08;
+    let blocked=false;
+    for(const o of obstacles){
+      if(o===obj||o.parent===obj||!o.visible)continue;
+      if(labelCaster.intersectObject(o,false).some(x=>!isSolo()||x.point.y>=-23&&x.point.y<=21)){blocked=true;break;}
+    }
+    labelCaster.far=Infinity;
+    if (!blocked && anatEdge(txt,obj,first,c,w,h)) return c;
+  }
+}
+function updateLabels(){
+  const w=host.clientWidth,h=host.clientHeight;
+  const list=LAB.study?({
+    C1:['C1 (atlas)','Posterior tubercle C1','Anterior tubercle'],C2:['C2 (axis)','Dens','Spinous process'], VA:['Vertebral artery','C1 (atlas)','C2 (axis)'],
+    nerves:['C2 root and ganglion','Dura'],veins:['Venous plexus','C2 root and ganglion'],path:['Vertebral artery','C1 (atlas)','C2 (axis)'],
+    construct:['C1 (atlas)','C2 (axis)','Vertebral artery'],all:STEP_LABELS[0]
+  }[LAB.preset]):STEP_LABELS[S.step]||[];
+  const state=[showAnat,S.step,S.act,LAB.study,LAB.preset,...camera.position.toArray(),...camera.quaternion.toArray(),camera.aspect,camera.zoom,camera.fov,w,h,softOn,ghost,fluoro,labels.length,A.plexus[-1].visible,A.drg[-1].position.y,LAB.isolated,document.body.classList.contains('dim')].join('|');
+  if(LAB.lastLabels===state&&!S.insts.length)return;
+  LAB.lastLabels=state;
+  const cols={'C1 (atlas)':'#286e96','C2 (axis)':'#36607b','Vertebral artery':'#c14238','Venous plexus':'#3461a4','C2 root and ganglion':'#b2791c','Dura':'#457591'};
+  const obstacles=[];
+  for(const o of [A.C1,A.C2,A.OCC,A.C3,A.C4,A.MAND,A.VA[-1],A.VA[1],A.drg[-1],A.drg[1],A.cord,A.skinP[-1],A.skinP[1]]){
+    if(visibleDeep(o)&&(!ghost||o.material!==M.bone&&o.material!==M.boneCtx&&o.material!==M.skull))obstacles.push(o);
+  }
+  for(const g of [gWound,reference.group,gImpl,gInst])if(g.visible)g.traverseVisible(o=>{if(o.isMesh&&!o.userData.outline&&!o.userData.twin&&!o.isInstancedMesh&&o.material&&!o.material.transparent)obstacles.push(o);});
+  const placed=[];
+  for(const L of labels) {
+    L.key=L.key||L.el.textContent;
+    const key=L.key, anat=L.el.classList.contains('anat');
+    const hide=()=>{L.el.style.display=L.ln.style.display=L.dot.style.display='none';};
+    if(!showAnat||fluoro||(anat&&!list.includes(key))||(!anat&&LAB.study)||placed.length>=4 || (softOn&&!skinCut.on)) {hide();continue;}
+    const pt=anchorFor(L,obstacles,w,h);if(!pt){hide();continue;}
+    const mini=w<440;
+    let name={'C1 (atlas)':'C1 · Atlas','C2 (axis)':'C2 · Axis','C2 root and ganglion':'C2 ganglion','Vertebral artery':mini?'VA':'Vertebral artery'}[key]||key;
+    if(!anat && (key.length>38 || mini && key.length>19)) name=key.split(/[,(:]/)[0].slice(0,mini?17:33);
+    if(key==='Venous plexus')L.el.classList.add('veins');
+    if(L.el.textContent!==name)L.el.textContent=name;
+    L.el.style.display=L.ln.style.display=L.dot.style.display='';
+    const bw=L.el.offsetWidth,bh=L.el.offsetHeight,left=pt.x<w*.51;
+    const top=pt.y<h*.42,prefer=key==='Occiput'?1:top?-1:1, gap=mini?7:16;
+    const x=left?gap:w-gap-bw;
+    let best=null, merit=Infinity;
+    for(const shift of [1,-1,2,-2,3,-3,4,-4]){
+      const y=clamp(pt.y+prefer*shift*(mini?23:36)-bh/2,8,h-bh-8);
+      if(!left && y+bh>h-(mini?130:158) || left && y+bh>h-(mini?57:84))continue;
+      if(placed.some(p=>x<p.x+p.w+6&&p.x<x+bw+6&&y<p.y+p.h+5&&p.y<y+bh+5))continue;
+      const ex=clamp(pt.x,x+5,x+bw-5),ey=clamp(pt.y,y+3,y+bh-3);
+      if(Math.hypot(ex-pt.x,ey-pt.y)<12)continue;
+      const cost=Math.abs(shift)+(shift<0?.35:0);
+      if(cost<merit){best={x,y,ex,ey};merit=cost;}
+    }
+    if(!best){hide();continue;}
+    placed.push({x,y:best.y,w:bw,h:bh});
+    L.el.style.transform='translate('+x+'px,'+best.y+'px)';
+    L.ln.setAttribute('x1',pt.x);L.ln.setAttribute('y1',pt.y);L.ln.setAttribute('x2',best.ex);L.ln.setAttribute('y2',best.ey);
+    L.dot.setAttribute('cx',pt.x);L.dot.setAttribute('cy',pt.y);L.dot.setAttribute('r',mini?'3.2':'4');
+    const color=cols[key]||'#395a73';
+    L.ln.style.stroke=document.body.classList.contains('dim')?'#e4f3fc':color;L.dot.style.fill=color;
+  }
+}
+function expandLab(on){
+  document.body.classList.toggle('expanded',on);$('#expand').setAttribute('aria-pressed',on);$('#expand').innerHTML=icon(on?'close':'full');resize();
+}
+function startLab(){
+  closeProfiles();shadeContacts();finishMaterials();
+  document.querySelectorAll('[data-i]').forEach(x=>x.insertAdjacentHTML('afterbegin',icon(x.dataset.i)));
+  $('#bXrayLast').disabled=true;$('#practice').onclick=()=>switchStudy(false);$('#study').onclick=()=>switchStudy(true);
+  $('#restore').onclick=()=>{setInk(false);showAnat=true;LAB.pathKey='C2L';markPlane(false);section.kind='axial';studyPreset('all');pane('task');};
+  $('#structures').innerHTML=Object.entries(MODELS).map(([id,[title,c,short]])=>'<button data-structure="'+id+'"><i style="background:'+c+'"></i>'+title+'<small>'+short+'</small></button>').join('');
+  document.querySelectorAll('[data-structure]').forEach(b=>b.onclick=()=>studyPreset(b.dataset.structure));
+  document.querySelectorAll('button[data-pane]').forEach(b=>b.onclick=()=>pane(b.dataset.pane));
+  $('#outline').onclick=()=>setInk(!ink);$('#light').onclick=()=>lightStudio(!document.body.classList.contains('dim'));
+  $('#isolate').onclick=()=>{if(LAB.study)return;LAB.isolated=!isSolo();if(LAB.isolated&&softOn)setSoft(false,true);setView(curView,350);};
+  $('#zoomIn').onclick=()=>zoomPage(.84);$('#zoomOut').onclick=()=>zoomPage(1/.84);
+  $('#fit').onclick=()=>setView(curView,330);$('#expand').onclick=()=>expandLab(!document.body.classList.contains('expanded'));
+  $('#toast').onclick=()=>toastEl.classList.remove('show');
+  document.addEventListener('keydown',e=>{
+    if(e.key==='Escape'){
+      if($('#mobileTools').classList.contains('open'))$('#toolClose').click();
+      else if(document.body.classList.contains('wideSection'))enlargeSection(false);
+      else if($('#about').classList.contains('open'))$('#aboutClose').click();
+      else if($('#log').classList.contains('open'))$('#logClose').click();
+      else if($('#xr').classList.contains('show'))hideXR();
+      else if(document.body.classList.contains('expanded'))expandLab(false);
+      else if(fluoro)setFluoro(null);
+    }
+  });
+  for (const id of ['about','log','mobileTools']) $('#'+id).addEventListener('click',e=>{if(e.target.id===id)$('#'+(id==='mobileTools'?'tool':id)+'Close').click();});
+  controls.addEventListener('start',()=>{camTok++;});
+  controls.addEventListener('end',()=>{LAB.lastLabels='';req();});
+  $('#toolsMobile').onclick=()=>$('#mobileTools').classList.add('open');
+  $('#toolClose').onclick=()=>$('#mobileTools').classList.remove('open');
+  document.querySelectorAll('[data-proxy]').forEach(x=>x.onclick=()=>{$('#toolClose').click();$('#'+x.dataset.proxy).click();});
+  pane('task');setInk(false);lightStudio(false);
+}
diff --git a/S12_c1c2/src/lab.css b/S12_c1c2/src/lab.css
new file mode 100644
index 0000000..24b2bc7
--- /dev/null
+++ b/S12_c1c2/src/lab.css
@@ -0,0 +1,298 @@
+/* Clinical teaching workspace. Keep the viewport, task and section in separate regions. */
+:root{--bg:#edf2f5;--bg-2:#f2f6f9;--ink:#172e42;--ink-2:#314d61;--muted:#546e7f;--ao-navy:#133853;--ao-blue:#196fae;--ao-sky:#e4f1fd;--ao-sky-d:#c2ddef;--line:#d8e2e8;--pearl:#11755c;--pearl-bg:#e2f5ee;--pit:#aa383c;--pit-bg:#fff0ee;--warn:#946010;--space:clamp(10px,1vw,20px);--shadow:rgba(22,56,83,.045);--cr:14px}
+[hidden]{display:none!important}
+body{font-size:15px;line-height:1.45;overflow:hidden}
+body,button,input{font-family:var(--sans)}
+button{cursor:pointer;background:transparent;border:0;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:7px;line-height:1.32;font-size:14px;font-weight:600;transition:background .15s,box-shadow .15s,color .15s}
+button:disabled{cursor:default}
+button:focus-visible,input:focus-visible{outline:2px solid #33a4d8;outline-offset:-2px}
+button svg,.gesture svg{width:18px;height:18px;flex:none}
+button:not(:disabled):hover{background-color:#eaf3fa;color:#10598b}
+button.primary:not(:disabled):hover,#bXray:hover{background:#125d94;color:#fff}
+.top{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;padding:0 max(20px,env(safe-area-inset-left));height:68px;flex:none;background:white}
+.brand{gap:9px;margin:0}
+.brand svg{height:42px;width:36px}
+.brand h1{font-size:22px;letter-spacing:-.03em}
+.brand h1 span{color:var(--ao-blue)}
+.brand p{font-size:13px;margin:2px 0 0}.brand p span{margin:0 3px}.brand b{font:11.5px var(--mono)}
+.switch,.headtools,.beam,.viewoptions,.sheader,.sheader>div,.slider,.under,.gesture,.bar,.zoom,.tabs{display:flex;align-items:center}
+.switch,.beam{background:#eff4f7;border:1px solid #e0e9ef;border-radius:11px;padding:3px;gap:2px}
+.switch button{color:var(--muted);height:34px;padding:0 18px;border-radius:8px;font-size:14.5px}
+.switch [aria-pressed=true]{background:white;color:var(--ao-blue);box-shadow:0 1px 5px #1c3c5420,0 0 0 1px #dae4eb}
+.headtools{gap:7px;justify-content:flex-end}
+.headtools button,#light,#restore{border-radius:9px;height:38px;min-width:38px;border:1px solid var(--line);color:var(--ink-2);background:white}
+.headtools button svg{height:19px;width:19px}
+#bXray{background:var(--ao-blue);color:white;padding:0 14px;border:0;border-radius:9px 0 0 9px}
+#bXrayLast{color:#20557b;background:#eef6fc;gap:5px;padding:0 12px;font-weight:500;border-color:#cfe3f2;border-radius:0 9px 9px 0;margin-left:-7px}
+#bXrayLast b{font:13px var(--mono)}
+#bXrayLast:disabled{color:#557183}
+.rail{display:flex;flex:none;gap:4px;padding:6px var(--space);overflow-x:auto;overflow-y:hidden;white-space:nowrap;align-items:center;background:#fff;border:0;border-bottom:1px solid var(--line);scrollbar-width:none;scroll-snap-type:x proximity}
+.rail::-webkit-scrollbar,.viewoptions::-webkit-scrollbar,.viewfoot::-webkit-scrollbar{display:none}
+.rs,.rs.deb{flex:1 0 auto;min-height:36px;width:auto;gap:6px;scroll-snap-align:center;padding:4px 7px;font-size:13.5px;font-weight:500;border:0;border-radius:8px;margin:0;color:#435f73}
+.rs .n{width:22px;height:22px;background:#f4f7f9;border:1px solid #e3eaef;color:#536d80;font:11.5px var(--mono)}
+.rs .t{font-size:inherit}
+.rs.cur{color:#10659f;background:#e6f3ff}
+.rs.cur .n{color:white;background:var(--ao-blue);border:0;box-shadow:none}
+.rs.done:not(.cur) .n{background:#d8f3eb;border:0;color:var(--pearl)}
+.app{display:grid;grid-template-columns:clamp(282px,23.3vw,405px) minmax(0,1fr) clamp(284px,22.9vw,396px);grid-template-rows:minmax(0,1fr);gap:var(--space);padding:var(--space) var(--space) 7px;flex:1;min-height:0}
+#left,.right,.stagewrap,.panel,#slice{min-height:0}
+#left,.stagewrap,.panel,#slice{border:1px solid var(--line);border-radius:var(--cr);background:white;box-shadow:0 3px 11px var(--shadow)}
+#left,.stagewrap{position:relative;overflow:hidden}
+.stagewrap{display:flex;flex-direction:column}
+.bar{flex:none;padding:6px 12px;gap:4px;justify-content:space-between}
+.viewoptions,.viewfoot{overflow-x:auto;scrollbar-width:none;white-space:nowrap;gap:3px}
+.bar button,.beam button{padding:0 11px;border-radius:8px;color:#496475;min-height:34px;flex:none;font-weight:500}
+.bar [aria-pressed=true],.beam [aria-pressed=true],.tabs [aria-pressed=true]{background:var(--ao-sky);color:#1066a3;font-weight:600}
+#light{height:32px;min-height:32px;gap:6px;min-width:32px;font-size:13px;font-weight:600}
+#light i{width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 23% 22%,#fff 0%,#8ab2c9 46%,#193c53 86%);box-shadow:0 0 0 1px #dce5eb}
+body.dim #light i{background:radial-gradient(circle at 72% 69%,#acdeed,#18476d 52%,#102839)}
+.stage{position:relative;display:block;flex:1;min-height:0;isolation:isolate;border-top:1px solid #dde7ea;border-bottom:1px solid #dfe9eb;background:radial-gradient(ellipse at 42% 38%,#fffdf7 1%,#eef2f1 42%,#c9d8df 100%)}
+body.dim:not(.fluoro) .stage{background:radial-gradient(ellipse at 49% 44%,#385870,#20394b 56%,#102332)}
+.stage:before{content:"";position:absolute;left:15%;bottom:2.5%;width:70%;height:7%;background:radial-gradient(ellipse,#344c5c38,transparent 70%);opacity:0}
+body.isolated:not(.fluoro) .stage:before{opacity:1}
+body.dim .stage:before{background:radial-gradient(ellipse,#0006,transparent 70%)}
+.viewfoot{justify-content:center}
+.viewfoot #isolate[aria-pressed=true]{color:#0a7469;background:#dbf2ed}
+.under{justify-content:space-between;gap:8px;flex:none;padding:6px 13px;background:#f8fafc;border-top:1px solid #e5ecf0;font-size:12.5px;color:var(--muted)}
+.gesture{gap:6px}
+.beam{gap:0;padding:0;background:#fff;border:1px solid var(--line);border-radius:7px}
+.beam span{padding:0 8px;font-size:12.5px;font-weight:500}
+.beam button{border-left:1px solid var(--line);border-radius:0;min-height:27px;font-size:12px;padding:0 9px}
+.stepcap{display:none}
+.zoom{position:absolute;right:13px;bottom:13px;flex-direction:column;border:1px solid #ccdbe4;border-radius:10px;overflow:hidden;background:rgba(255,255,255,.94);box-shadow:0 2px 7px #3151680c}
+.zoom button{height:34px;width:35px;color:#29516d}
+.zoom button+button{border-top:1px solid #e0e8ed}
+#compass{position:absolute;bottom:7px;left:8px;width:74px;height:74px;pointer-events:none}
+#readout{position:absolute;top:11px;left:11px;display:none;padding:5px 9px;font:12px var(--mono);background:#ffffffef;border-radius:6px;color:#21516e;border:1px solid #ccdce5;pointer-events:none}
+body.fluoro #readout{display:block}
+body.fluoro #compass,.clean #compass,.clean .zoom,.posmode .zoom,.posmode #compass{display:none}
+.lbl{margin:0;padding:6px 9px;border-radius:7px;line-height:1.2;font-size:13px;box-shadow:0 1px 6px #243a4714;letter-spacing:.002em}
+.lbl.anat{color:#214862;background:#fffffff5;border:1px solid #dae6ec}
+.lbl.neural{color:#855513}.lbl.vessel{color:#ad3026}.lbl.veins{color:#385993}
+#leaders line{stroke-width:1.25;opacity:.85}
+#leaders circle{opacity:1;stroke:#fff;stroke-width:1.6}
+.toast{width:max-content;top:12px;max-width:84%;font-size:14px;background:white;padding:9px 13px;line-height:1.4;z-index:3;box-shadow:0 3px 12px #21334519}
+.toast.show{pointer-events:auto;cursor:pointer}
+.dock,#explore{position:relative;left:auto;bottom:auto;width:100%;height:100%;max-height:none;overflow:auto;box-shadow:none;border:0;border-radius:0;padding:18px;display:flex;flex-direction:column;isolation:auto;contain:none;scrollbar-width:thin}
+.dock>*,#explore>*{flex:none}
+.dock .stephead{margin:0 0 12px;font:600 13px var(--sans);align-items:center}
+.stephead .sn,.eyebrow,.panel h3,.minor{font:600 12px/1.4 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:#446579}
+.stephead .sn,.eyebrow{color:var(--ao-blue)}
+.stephead .dots{margin-left:auto}
+.dots i{width:11px;height:4px}
+.dots i.c{box-shadow:none;background:#3584ba}
+.dots .cnt{font:12px var(--mono)}
+.dock h3,#explore h2{color:var(--ao-navy);font:700 clamp(19px,1.56vw,25px)/1.2 var(--disp);letter-spacing:-.025em;margin:4px 0 10px}
+.dock .hint,.intro{font-size:15px;line-height:1.48;color:#476275;margin:0 0 15px}
+.chip,.tool,.ghost,.qa{border:1px solid var(--line);border-radius:9px;background:#f7fafc;white-space:normal;min-height:38px;padding:7px 10px;font-size:14px;line-height:1.36;justify-content:flex-start;text-align:left;font-weight:500}
+.chip.wide,.qa{padding:12px 12px;gap:10px;align-items:flex-start;background:#fff}
+[data-ch]::before,.qa::before{content:"";display:inline-block;width:13px;height:13px;border:1.5px solid #b5c9d7;border-radius:50%;margin-top:2px;flex:none}
+[data-ch][aria-pressed=true]:before{background:var(--ao-blue);border-color:var(--ao-blue);box-shadow:0 0 0 3px white inset}
+.chip[aria-pressed=true]{background:#e8f4fd}
+.col{gap:9px;margin:0 0 6px}
+.dock .row{gap:7px;margin:5px 0 12px}
+.dock .row.main,.dock .row.end{display:flex;flex-direction:column;align-items:stretch;margin:auto 0 0;gap:7px;padding-top:14px}
+.primary{min-height:43px;line-height:1.35;white-space:normal}
+.ghost{justify-content:center;color:#305c7a;background:#f4f8fa}
+.dock .fb{padding:10px 12px;border-radius:8px;line-height:1.45}
+.dock .sl{margin:4px 0;grid-template-columns:1fr auto;gap:1px;font-weight:600}
+.dock .sl span{grid-row:1;grid-column:1}
+.dock .sl output{grid-row:1;grid-column:2;font-weight:500;color:var(--ao-blue)}
+.dock .sl input{grid-column:1/3;height:24px;margin:0}
+.dock .vals{display:grid;grid-template-columns:1fr 1fr;gap:8px 10px;background:#f3f8fb;padding:11px;border-radius:9px;font-size:12.5px;margin:0 0 9px}
+.vals .m{display:flex;flex-direction:column;line-height:1.35}
+.vals .m b{margin:2px 0 0}
+#dock .sublist{border-top:1px solid var(--line);padding-top:13px;margin:15px 0 6px}
+.sublist div{display:flex;align-items:center;gap:9px;font-size:13px;line-height:1.3;margin:10px 0;color:var(--muted)}
+.sublist span{border-radius:50%;width:20px;height:20px;background:#f1f5f7;flex:none;display:grid;place-items:center;font-size:12px}
+.sublist div.now{color:var(--ao-blue);font-weight:600}.sublist .now span{background:#daecfb}.sublist .passed span{background:#dcf4ea;color:var(--pearl)}
+.right{display:flex;flex-direction:column;gap:var(--space)}
+.panel{flex:1;scrollbar-width:thin;overflow:auto;padding:17px 17px 26px;color:var(--ink-2);font-size:14px;line-height:1.48}
+.panel h2{font-size:18px;font-weight:600;letter-spacing:-.015em;line-height:1.25}
+.panel .ph{align-items:flex-start;gap:9px}.pnum{height:25px;width:25px;font-size:13px;flex:none}
+.panel h3{margin:18px 0 8px}
+.panel .goal{margin:9px 0 0;font-size:14px;color:#476275}
+.panel .inst-list{padding-left:17px}
+.panel li{margin:5px 0}
+.panel .pearls li,.panel .pits li{line-height:1.42}
+.panel .acts{margin:0;padding-left:17px}
+.panel details{padding:10px 0 3px;border-top:1px solid #e4ecf1;margin-top:13px}
+.panel summary{font-weight:600;color:#264760;cursor:pointer;min-height:25px}
+.panel details[open] summary{margin-bottom:6px}
+.panel .qa{width:100%;line-height:1.35}
+.panel .qa.right,.panel .qa.wrong{border-color:currentColor}
+#credit{flex:none;text-align:center;line-height:1.35;font-size:11px;padding:0 8px 6px;color:#546a79}
+#credit span{margin:0 10px}
+#credit b{font:10.5px var(--mono)}
+#slice{color:#eef8ff;background:radial-gradient(ellipse at 15% 30%,#204c66,#112c41 83%);border-color:#16354b;flex:0 0 auto;overflow:hidden}
+.sheader,.slider{justify-content:space-between;gap:6px;padding:10px 13px 0}
+.sheader strong{font:600 14px/1.2 var(--disp);white-space:nowrap}
+.sheader button,.slider button,#sEnlarge{border-radius:6px;min-height:28px;font-size:12.5px;padding:0 8px;color:#c5dbe8;line-height:1.2}
+#slice button:hover,#slice [aria-pressed=true]{color:white;background:#ffffff25}
+.sbody{position:relative}
+#scan{width:100%;height:clamp(142px,22.7vh,265px);object-fit:contain;display:block;cursor:zoom-in}
+#sEnlarge{position:absolute;bottom:4px;right:8px}
+.slider{padding:4px 10px 6px;gap:9px;font:12px var(--mono);color:#d7e8f3}
+.slider input{width:0;flex:1;accent-color:#7ed7f2;height:24px;margin:0}
+.slider button{padding:0 6px}
+#sLegend{border-top:1px solid #ffffff20;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:7px 13px;padding:9px 6px;font-size:12px;color:#d9e8ef}
+#sLegend span{display:inline-flex;gap:5px;align-items:center}
+#sLegend i,.studygrid i{width:9px;height:9px;border-radius:50%;flex:none}
+#sLegend b{font-weight:500}
+body.wideSection #slice{position:fixed;left:50%;top:50%;width:min(94vw,850px);transform:translate(-50%,-50%);z-index:22;box-shadow:0 0 0 120vmax rgba(8,28,44,.68)}
+.wideSection #scan{height:min(65vh,56vw);cursor:zoom-out}
+.wideSection .sheader,.wideSection .slider{padding:12px 20px}
+.wideSection .sheader button,.wideSection #sLegend,.wideSection .slider{font-size:15px}
+#explore,#studyPanel,.tabs,.studying #panel,.studying #dock,.studying .rail,.studying .beam,.studying #bSoft,.studying #bXray,.studying #bXrayLast,.studying #bLog,.studying #isolate,.studying .toast,.studying #readout{display:none!important}
+.studying #explore{display:flex!important}.studying #studyPanel{display:block!important}
+.studying .under{justify-content:center;min-height:40px}
+.studygrid{display:grid;grid-template-columns:1fr;gap:6px}
+.studygrid button,#restore{min-height:41px;border-radius:9px;padding:7px 12px;justify-content:flex-start;border:1px solid var(--line);text-align:left;color:#314f65;gap:10px}
+.studygrid button[aria-pressed=true]{background:#e7f4ff;color:var(--ao-blue);border-color:#70aeda}
+.studygrid i{width:14px;height:14px;border:1px solid #153f5d1f;box-shadow:0 1px 2px #20426510}
+.studygrid small{margin-left:auto;font:11px var(--mono);color:var(--muted)}
+.modelNotes{color:#456175;line-height:1.5;font-size:14px;margin:16px 0}
+.modelNotes b{font:600 16px var(--disp);display:block;margin-bottom:6px;color:var(--ao-navy)}
+#restore{justify-content:center;background:#f3f8fb;margin-top:auto}
+#studyPanel p{margin:9px 0}.paths{display:grid;grid-template-columns:1fr 1fr;gap:6px}.paths button{justify-content:center}
+#studyPanel .sl{margin:0;gap:0 8px}#studyPanel .sl input{height:25px}#studyPanel .sl span{font-weight:500}
+#studyPanel .measure{display:grid;grid-template-columns:1fr auto;gap:5px;font-size:13px;align-items:center}
+.measure b{font:13px var(--mono)}
+.measure .ok{color:var(--pearl)}.measure .bad{color:var(--pit)}
+.measure .warn{color:var(--warn)}
+.posfig-wrap{height:100%;padding:12px;overflow:auto}
+.posmode .dock{max-height:100%!important}
+.xr,.xrbg{position:fixed}
+.xr{max-height:92vh;overflow:auto;z-index:32;border:1px solid #536a7c;background:#102739;padding:10px 12px 12px}.xrh button{height:34px;width:34px;flex-shrink:0;background:#27455b}.xrh span{white-space:nowrap} .xrn{line-height:1.55}.xrv figcaption{white-space:nowrap}
+.xrbg{background:#071d2aa8;z-index:31}
+#xrClose{min-width:32px}
+#xrState{font-size:12px}
+.xrv figure,.posfig{min-width:0}
+.xrv canvas{width:100%;object-fit:contain;max-height:66vh}
+body.finished:not(.studying) .app{grid-template-columns:1fr minmax(357px,33vw)}
+body.finished:not(.studying) #left{display:none}
+.finished:not(.studying) #slice{display:none}
+body.expanded .app{display:block;padding:0}
+body.expanded .stagewrap{height:100%;border-radius:0}
+body.expanded .top,body.expanded .rail,body.expanded #left,body.expanded .right,body.expanded #credit,body.expanded .tabs{display:none!important}
+body.expanded.wideSection .right{display:block!important}
+@media(min-width:1620px){.top{height:78px}.rail{padding:8px 20px}.rs{min-height:43px;font-size:15px}.rs .n{width:26px;height:26px;font-size:13px}.panel,.panel .goal,.chip,.dock .hint,.intro,.bar button{font-size:16px}.dock,#explore,.panel{padding:22px}.panel h2{font-size:21px}.bar{padding:9px 18px}.sheader{padding:14px 15px 0}.sheader strong{font-size:16px}.sheader button,.slider,#sLegend{font-size:14px}.lbl{font-size:14px}.headtools button{height:42px}.sheader button{min-height:33px}.under{min-height:49px}.sublist div{font-size:15px}}
+@media(max-width:1240px){.bar button{padding:0 8px;font-size:13px;gap:5px}.bar{padding:5px 8px}.dock,#explore,.panel{padding:14px}.rs,.rs.deb{font-size:12.5px;padding:3px 5px;gap:5px}.rail{gap:1px}.sheader{padding:9px 9px 0}.sheader button{padding:0 6px}.stephead .dots i{display:none}.gesture{font-size:12px}.app{grid-template-columns:clamp(261px,24.5vw,301px) minmax(0,1fr) clamp(255px,23vw,279px)}.sheader strong{font-size:13px}.lbl{font-size:12px}.dock .hint,.chip{font-size:14px}}
+@media(max-width:1110px){#light span,.viewfoot svg,.gesture svg{display:none}.viewoptions{gap:1px}.bar button{padding:0 7px}.gesture{font-size:0}.gesture:after{font-size:12px;content:"Drag to rotate"}.sheader button{font-size:12px}.sheader strong{font-size:12.5px}.sheader{gap:1px}#sLegend{gap:6px;font-size:11.5px}.rail .rs .t{display:none}.rail .cur .t,.rail .deb .t{display:inline}.rs,.rs.deb{font-size:13px}.rail .rs .n{width:25px;height:25px}.sheader button{padding:0 5px}.lbl{font-size:11px;padding:5px 6px}.zoom{right:7px;bottom:7px}.dock .long .chip{font-size:13px}}
+@media(max-height:755px) and (min-width:961px){.top{height:56px}.rail{padding:3px 10px}.app{padding-top:8px}.bar{padding-top:3px;padding-bottom:3px}.under{padding:4px 10px}.dock,#explore,.panel{padding:13px}.dock .hint,.chip,.panel,.panel .goal{font-size:14px}#credit{display:none}.sublist{display:none}.dock h3{font-size:18px}.chip.wide{padding:9px 11px}.right{gap:8px}.right #scan{height:clamp(110px,21vh,180px)}.right{overflow:auto}#panel,#studyPanel{min-height:160px}.wideSection .right #scan{height:60vh}}
+@media(max-width:960px),(max-width:1140px) and (orientation:portrait){
+  .top{height:56px;padding:0 12px}.brand h1{font-size:19px}.brand svg{width:30px;height:36px}.brand p{font-size:11px}.headtools{gap:4px}.headtools button,#bXrayLast{min-width:34px;height:35px}.headtools #bXrayLast{margin-left:-4px;padding:0 8px}#bXrayLast span{display:none}.switch button{padding:0 12px;font-size:13px;height:30px}
+  .rail{padding:3px 6px}.rs,.rs.deb{min-height:34px;font-size:13px;padding:3px 4px;gap:4px}.rail .rs .n{height:23px;width:23px}
+  .app,body.finished:not(.studying) .app{display:grid;grid-template-columns:1fr minmax(262px,33vw);grid-template-rows:38px minmax(0,1fr);grid-template-areas:"model tabs" "model aux";gap:7px;padding:7px}
+  .stagewrap{grid-area:model}#left,.right{grid-area:aux;min-height:0}
+  .right,#left,body .right .panel,#slice{display:none}
+  .tabs{display:flex!important;grid-area:tabs;gap:2px;background:#fff;border:1px solid var(--line);border-radius:10px;padding:3px}
+  .tabs button{flex:1;align-self:stretch;border-radius:7px;color:var(--muted);font-size:13px}
+  body[data-pane=task] #left,body[data-pane=section] .right,body[data-pane=guide] .right,.finished:not(.studying) .right{display:block}
+  body[data-pane=section] #slice,body[data-pane=guide] #panel,.finished:not(.studying) #panel,body.wideSection #slice{display:block;height:100%}
+  body.studying[data-pane=guide] #panel,body.studying:not([data-pane=guide]) #studyPanel{display:none!important}
+  #studyPanel{height:100%}
+  #slice{max-height:440px}
+  .wideSection #slice{height:auto;max-height:none}.wideSection #scan{height:min(68vh,60vw)}
+  .finished:not(.studying) .tabs{display:none!important}.finished:not(.studying) .right{grid-row:1/3}
+  .sublist,#credit{display:none}.panel{padding:14px}.stagewrap{min-height:0}.gesture:after{content:"Drag to rotate · Pinch to zoom"}
+  .sheader{padding:10px 12px 0}.sheader strong{font-size:14px}.sheader button{font-size:13px;padding:0 6px}
+}
+@media(max-width:740px) and (orientation:portrait),(max-width:640px){
+  body{--cr:11px}.top{height:51px;gap:4px;grid-template-columns:1fr auto auto;padding:0 7px}.brand{gap:5px}.brand svg{width:24px;height:30px}.brand h1{font-size:16px;white-space:nowrap;letter-spacing:-.04em}.brand p,.switch svg,.headtools #bXray span,.headtools #bLog{display:none}.switch{padding:2px;border-radius:9px;gap:0}.switch button{padding:0 8px;font-size:12px;gap:0;height:29px}.headtools button,#bXrayLast,.headtools #bXray{width:30px;height:32px;min-width:0;padding:0}.headtools #bXrayLast{width:23px;padding:0}.headtools button svg{height:17px;width:17px}
+  .rail{padding:2px 6px;gap:1px}.rail .rs .n{width:21px;height:21px}.rs,.rs.deb{padding:3px;min-height:32px;font-size:12px}.rail .deb .t{display:none}
+  .app,body.finished:not(.studying) .app{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,52%) 36px minmax(0,1fr);grid-template-areas:"model" "tabs" "aux";gap:5px;padding:6px 6px max(5px,env(safe-area-inset-bottom))}
+  body.finished:not(.studying) .right{grid-row:2/4}
+  .viewbar,.viewfoot{padding:3px 6px}.viewfoot{justify-content:space-around;gap:0}.viewoptions{flex:1;justify-content:space-between}.bar button{font-size:12px;min-height:31px;padding:0 6px;gap:4px}.viewfoot button{font-size:12.5px}.viewfoot svg{display:inline;width:15px;height:15px}
+  #light{height:27px;min-height:27px;min-width:27px;padding:0}
+  .under{display:none}.studying .under{display:none}.zoom{bottom:6px;right:6px}.zoom button{width:29px;height:30px}.zoom button svg{height:16px;width:16px}#compass{width:53px;height:53px;left:2px;bottom:2px}
+  .lbl{font-size:10.5px;padding:4px 5px}
+  .dock,#explore,.panel{padding:12px 14px}.dock .stephead{margin-bottom:5px}.dock h3,#explore h2{font-size:18px;margin:2px 0 7px}.dock .hint,.intro,.chip,.fb{font-size:14px;line-height:1.38}.dock .hint{margin-bottom:10px}
+  .dock .row.main,.dock .row.end{flex-direction:row;align-items:stretch;padding:9px 0 0}.dock .row.main button,.dock .row.end button{font-size:13px;min-height:40px;padding:7px 10px}.dock .row.main .primary,.dock .row.end .primary{flex:1}
+  .dock .chip.wide{min-height:43px;padding:9px 10px}.dock .vals{grid-template-columns:repeat(3,1fr)}
+  .toast{font-size:12px;top:7px;padding:6px 9px}
+  .studygrid{grid-template-columns:1fr 1fr}.studygrid button{font-size:13px;padding:6px 8px;gap:6px}.studygrid small{display:none}.panel h2{font-size:17px}
+  .right{overflow:auto}#slice{min-height:238px}
+  .sheader{gap:6px}.sheader button,.wideSection .sheader button{font-size:13px}
+  #sLegend,.wideSection #sLegend{font-size:12px}
+  .wideSection #slice{min-height:0}.wideSection .sheader,.wideSection .slider{padding:9px 12px}
+  .xr{width:96%;padding:6px}.xrn{font-size:13px}.xrh #xrState{font-size:10px}.about .card{padding:16px}
+}
+@media(max-width:375px){.brand svg,.viewfoot svg{display:none}.switch button{padding:0 6px}.bar button{padding:0 4px;font-size:11.5px}.brand h1{font-size:14px}.headtools{gap:2px}.viewoptions{justify-content:flex-start}.headtools #bXrayLast{margin-left:-2px}.dock .vals{grid-template-columns:1fr 1fr}}
+@media(max-height:540px) and (orientation:landscape) and (min-width:641px){
+  .top{height:41px;padding:0 7px}.brand p,.brand svg,.under{display:none}.brand h1{font-size:17px}.rail{padding:2px 8px}.rail .rs{min-height:29px}.viewbar,.viewfoot{padding:2px 6px}.bar button{min-height:28px;font-size:12px}.app{padding:4px;gap:4px}.zoom button{height:28px;width:28px}.dock h3{font-size:17px}.headtools #bXrayLast{padding:0 7px}.switch button{padding:0 8px}.lbl{font-size:10px}.right{overflow:auto}#slice{min-height:221px}.top .headtools button{height:30px}#compass{height:52px;width:52px}
+}
+@media(prefers-reduced-motion:reduce){*{transition:none!important}}
+.scenario{font-size:13px;border-left:3px solid #6ea3c4;padding:8px 10px;background:#eef6fa;color:#446273;margin-top:8px;border-radius:0 6px 6px 0}
+#dAuto svg{width:15px;height:15px}
+@media(min-width:961px) and (max-height:850px){.sublist{display:none}}
+.rail{order:0;min-height:0}
+@media(max-width:600px){.top{overflow-x:visible}.switch{gap:0}.brand h1{font-size:15px}.switch button{padding:0 6px}.brand{gap:3px}.brand svg{width:20px}}
+.dock .row.main,.dock .row.end{position:sticky;bottom:-1px;z-index:2;background:#fff;box-shadow:0 10px 0 7px white,0 -6px 6px #ffffffed}
+.dock{scroll-padding-bottom:114px}
+.dock .row.main button,.dock .row.end button{flex-shrink:0}
+.dock .row.main .ghost,.dock .row.end .ghost{min-height:36px}
+@media(min-width:961px) and (max-height:900px){.dock .row.main,.dock .row.end{padding-top:6px;gap:6px}.dock .row.main .ghost,.dock .row.end .ghost{min-height:34px}}
+@media(max-width:740px){.dock{scroll-padding-bottom:62px}.dock .row.main,.dock .row.end{padding-top:6px}.dock .row.main .ghost,.dock .row.end .ghost{padding:7px}.dock .row.main button,.dock .row.end button{flex-shrink:1}.dock .row.main .primary{flex:1}.dock .row.main .ghost{flex:0 0 auto}}
+#toolsMobile{display:none}
+@media(min-width:961px){
+  .dock[data-ui=traj],.dock[data-ui=traj1]{padding:14px}
+  .dock[data-ui=traj] .hint,.dock[data-ui=traj1] .hint{font-size:14px;margin-bottom:9px}
+  .dock[data-ui=traj] .row,.dock[data-ui=traj1] .row{margin-bottom:5px}
+  .dock[data-ui=traj] .chip,.dock[data-ui=traj1] .chip{min-height:32px;font-size:13px;padding:5px 8px}
+  .dock[data-ui=traj] .sl,.dock[data-ui=traj1] .sl{margin:2px 0}
+  .dock .vals{line-height:1.26;padding:9px}
+}
+@media(max-width:740px) and (orientation:portrait),(max-width:640px){
+  #toolsMobile{display:flex;flex:0 0 34px;border-left:1px solid #ddd;border-radius:0}
+  body.studying #toolsMobile{display:none}
+  .dock .row.main,.dock .row.end{bottom:-7px}
+}
+@media(max-width:960px),(max-width:1140px) and (orientation:portrait){.bar button:disabled{opacity:.55}}
+@media(max-width:365px){.rail .cur .t{display:none}}
+
+#slTune{display:none}
+@media(max-width:960px),(max-width:1140px) and (orientation:portrait){
+  #slTune:not([hidden]){display:flex;gap:8px;align-items:center;padding:5px 12px;border-top:1px solid #ffffff20}
+  #quickEdit{height:29px;accent-color:#58ded1;width:0;flex:1;min-width:50px;margin:0}
+  #quickKind{font:500 13px var(--sans);color:white;border-radius:6px;border:1px solid #46748e;background:#284e67;height:30px;padding:0 6px}
+  #quickOut{font:13px var(--mono);color:#abf0ee;min-width:43px;text-align:right}
+  body:not(.wideSection) #slice.hasTune{min-height:290px}
+  body[data-pane=section]:not(.wideSection) #slice{display:flex;flex-direction:column}
+  body:not(.wideSection) #slice .sbody{flex:1;min-height:0}
+  body:not(.wideSection) #slice #scan{position:absolute;height:100%;top:0;left:0}
+  body.wideSection #slice{height:auto;max-height:96vh;overflow-y:auto}
+  body.wideSection #slice #scan{height:min(calc(93vh - 180px),60vw);min-height:102px}
+  .sheader,.slider,#sLegend,#slTune{flex-shrink:0}
+  .right{overflow:auto}
+}
+
+@media(min-width:741px) and (max-width:1140px) and (orientation:portrait){
+  .app,body.finished:not(.studying) .app{grid-template-columns:1fr;grid-template-rows:minmax(0,55%) 42px minmax(0,1fr);grid-template-areas:"model" "tabs" "aux";gap:8px;padding:10px}
+  body.finished:not(.studying) .right{grid-row:2/4}
+  .tabs button,.viewbar button,.viewfoot button{font-size:15px}
+  .viewbar,.viewfoot{padding:7px 12px}.bar button{padding:0 12px}
+  .studygrid{grid-template-columns:1fr 1fr}.studygrid button{min-height:39px}
+  #explore,.panel,.dock{padding:18px 22px}.modelNotes{margin:8px 0}
+  .dock .row.main,.dock .row.end{flex-direction:row}.dock .row>.primary{flex:1}
+  #slice{max-height:none}.sheader{padding:10px 20px 0}
+  .slider,#slTune:not([hidden]){padding-left:22px;padding-right:22px}
+  #studyPanel .paths{grid-template-columns:repeat(4,1fr)}
+  .sheader button,.slider button,#sLegend{font-size:14px}
+  #light span{display:inline}
+}
+@media(min-width:641px) and (max-width:960px) and (max-height:530px){
+  body:not(.wideSection) #slice.hasTune{min-height:250px}
+  #slice .sheader,#slice .slider{padding:3px 6px}
+  #slTune:not([hidden]){padding:3px 9px}
+  #sLegend{padding:5px 3px}
+}
+
+@media (max-width:530px) and (orientation:portrait){
+  #xr .xrv{flex-direction:column;align-items:center}
+  #xr figure{flex:0 0 auto;width:min(34vh,86vw)}
+  #xr .xrh{gap:7px}#xr .xrn{padding:1px 5px}
+}
+@media (orientation:landscape) and (max-height:520px){
+  #xr .xrv{justify-content:center}#xr figure{flex:0 0 auto;width:min(42vw,60vh)}
+}
diff --git a/build.py b/build.py
index f7fa47f..6e58efe 100644
--- a/build.py
+++ b/build.py
@@ -1,8 +1,8 @@
 #!/usr/bin/env python3
-"""Build the spine simulators from the readable sources in this package.
+"""Build the S12 C1/2 simulator from the readable sources in this package.
 
-  python build.py                 all simulators, offline single files -> dist/
-  python build.py S3              one simulator (S1, S3, S12, S13, S15)
+  python build.py                 standalone offline file -> dist/
+  python build.py S12             build the included S12 module
   python build.py --web           hosted variant (three.js and fonts from CDN) -> dist_web/
   python build.py --check         rebuild the hosted variant of every simulator and compare its
                                   SHA-256 with manifest.json (proves the sources are complete)
@@ -11,7 +11,7 @@ Templates (src/index.template.html) contain markers @@INCLUDE(path)@@; path is r
 package root. The build replaces each marker with the file content, byte for byte. No other magic.
 
 Offline variant: three.js r147 (+ OrbitControls) and the IBM Plex / Archivo fonts are inlined, so the
-file runs by double-click without internet. S1 is offline in both variants (three.js r149 inline).
+file runs by double-click without internet.
 """
 import hashlib, json, os, re, sys
 
@@ -58,20 +58,7 @@ def make_offline(html):
     return html
 
 
-def build_s15(web):
-    d = 'S15_pelvic/src/'
-    if web:
-        return {fn: read(d + fn) for fn in ['index.html', 'style.css', 'data.js', 'mech.js', 'app.js']}
-    html = read(d + 'index.html')
-    html = html.replace('<link rel="stylesheet" href="style.css">', '<style>' + read(d + 'style.css') + '</style>')
-    for fn in ['data.js', 'mech.js', 'app.js']:
-        html = html.replace('<script src="%s"></script>' % fn, inline_script(read(d + fn), fn))
-    return {'index.html': make_offline(html)}
-
-
 def build(key, sim, web):
-    if key == 'S15':
-        return build_s15(web)
     html = expand(read(sim['dir'] + '/src/index.template.html'))
     return {'index.html': html if web else make_offline(html)}
 
@@ -86,7 +73,7 @@ def main(argv):
         files = build(key, sim, web)
         outdir = os.path.join(ROOT, 'dist_web' if web else 'dist', sim['dir'])
         for fn, text in files.items():
-            name = fn if (web and key == 'S15') else sim['file'] + ('_web.html' if web else '_offline.html')
+            name = sim['file'] + ('_web.html' if web else '_offline.html')
             write(os.path.join(outdir, name), text)
             ext = re.findall(r"<script[^>]+src=\"https?://|<link[^>]+href=\"https?://", text)
             line = '%-4s %-40s %9d bytes  sha256 %s' % (key, name, len(text.encode('utf-8')), sha(text)[:16])
diff --git a/manifest.json b/manifest.json
index 1ed5771..6948344 100644
--- a/manifest.json
+++ b/manifest.json
@@ -1,17 +1,19 @@
 {
-  "package": "Original S12 source subset for independent builds",
-  "created": "2026-12-12",
+  "package": "C1/2 Fusion Lab",
+  "created": "2026-12-13",
   "owner": "Prof. Dr. Siegmund Lang (code and IP); all rights reserved",
   "simulators": {
     "S12": {
       "dir": "S12_c1c2",
-      "file": "S12_C1C2_Harms_Goel_10_Steps_v0.4_no_clinical_images",
-      "title": "10 Steps to C1/2 Fusion (Harms/Goel)",
-      "version": "0.4",
+      "file": "C1C2_Fusion_Lab_v1.0.0",
+      "title": "C1/2 Fusion Lab · Harms / Goel",
+      "version": "1.0.0",
       "three": "r147 CDN (web) / inline (offline)",
+      "note": "Single file with inline dependencies. No clinical images.",
       "web_sha256": {
-        "index.html": "2757499ba655bfd51a01dc5bab3c30ae68bc4576a14c2a44a54118239efd40e0"
-      }
+        "index.html": "d25d5b10cb92bd0277c4b8ab350a5b6ac715fb62c72546161a48e7e6b5cf04b4"
+      },
+      "offline_sha256": "d74c2fbc19a965ee4fd6c3924137928dcb9ad841047d4668f763748a2fd6de2b"
     }
   }
 }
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
index b9e2ce0..59f023e 100644
--- a/NOTICE.md
+++ b/NOTICE.md
@@ -1,9 +1,14 @@
 # Rights and licences
 
-Simulator code, teaching content and concept: © Prof. Dr. Siegmund Lang. All rights reserved. Not licensed for publication or redistribution. Educational concept demonstrators, not for clinical decision-making. Not an AO product.
+Simulator code, teaching content and concept © Prof. Dr. Siegmund Lang. All rights reserved. The simulator is provided for internal teaching and development. No permission for publication or redistribution is granted for the proprietary parts.
 
-Third-party components:
-- three.js r147 / r149 (vendor/three.r147.min.js, vendor/OrbitControls.r147.js, vendor/three.r149.min.js): MIT licence, see vendor/three.LICENSE.txt.
-- IBM Plex Sans, IBM Plex Mono (© IBM Corp.) and Archivo (© The Archivo Project Authors) in vendor/fonts_embedded.css: SIL Open Font License 1.1.
-- Anatomy surfaces adapted from BodyParts3D, © The Database Center for Life Science, licensed under CC Attribution 4.0 International (decimated, subdivided, smoothed, cut, posed and baked by the simulator build tools).
-- S15: implant and instrument data (dimensions, colour code, codes, sequence) from public ulrich medical documents (uBase surgical technique WS 7101). uBase and uCentum are trademarks of ulrich GmbH & Co. KG; own simplified models, not endorsed by the manufacturer.
+Educational concept demonstrator, not for clinical decision-making. Not an AO product.
+
+## Third-party components
+
+- three.js r147 and OrbitControls, © three.js authors, MIT. See [licence](vendor/three.LICENSE.txt).
+- IBM Plex Sans and IBM Plex Mono, © IBM Corp. Archivo, © The Archivo Project Authors. See [SIL Open Font License 1.1](vendor/fonts.OFL.txt).
+- BodyParts3D, © The Database Center for Life Science licensed under [CC Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). The original S12 model uses decimated, subdivided, smoothed, cut and posed surfaces. Version 1.0.0 retains the source positions and adds display normals, shading and sectional illustrations at runtime.
+- The model includes no clinical photographs. Instruments are generic, simplified teaching models. No commercial CAD geometry or official AO illustrations have been added.
+
+The licences of these third-party components remain in effect.
diff --git a/README.md b/README.md
new file mode 100644
index 0000000..ceb8b9b
--- /dev/null
+++ b/README.md
@@ -0,0 +1,27 @@
+# C1/2 Fusion Lab · Harms / Goel
+
+**S12 · Version 1.0.0 · 13. Dezember 2026**
+
+## Start
+
+Die Datei `dist/S12_c1c2/C1C2_Fusion_Lab_v1.0.0_offline.html` in einem WebGL-fähigen Browser öffnen. Die HTML-Datei enthält das vollständige Programm, das Anatomiemodell, die Schriften und die 3D-Bibliothek. Sie kann einzeln kopiert werden. Eine Dateivorschau ohne JavaScript zeigt die Simulation nicht an.
+
+## Kurze Demonstration
+
+1. **Anatomy → Atlas** isoliert C1 in Aufsicht. Das Modell lässt sich drehen und mit zwei Fingern oder dem Mausrad vergrößern. **Axis** zeigt die Morphologie von C2.
+2. **Vertebral arteries → Ghost** wechselt zwischen opakem und transparentem Knochen. **Cord and C2 roots** und **Venous plexus** zeigen die räumliche Beziehung der schematischen Weichteile.
+3. **Screw corridors** öffnet die linke C2-Bahn. Unter **Cross** folgt **Min** dem kleinsten berechneten **Knochenrandabstand** des bewerteten Schafts. Das Ebenensymbol legt den Schnitt über das Modell. Die Tiefenleiste löst die Kopplung an das Minimum. **VA gap** gibt ein separates Minimum entlang der Bahn an, das auf einer anderen Höhe liegen kann.
+4. **Screws and rods → Ghost** zeigt die vier Schäfte im Knochen. Die Taste **Studio** schaltet auf den dunklen Hintergrund **Theatre**. Mit den diagonalen Pfeilen lässt sich die 3D-Ansicht vergrößern und wieder verlassen.
+5. **Procedure** kehrt zum Übungsstand zurück. Die Vorbereitung und die zehn OP-Schritte sind einzeln anwählbar. **Play step** demonstriert den aktuellen Schritt. **X-ray** nimmt beide Projektionen auf. Der Bildzähler öffnet die letzten Aufnahmen. **Debrief** zeigt die Einzelergebnisse.
+
+Auf kleinen Bildschirmen wechseln die Reiter zwischen Aufgabe, Schnitt und Erläuterungen. Unter **Anatomy → Screw corridors → Section** kann direkt unter dem Schnitt ein Parameter gewählt und verstellt werden. Die seitenspezifischen Ausgangswerte lassen sich unter **Inspect** wiederherstellen.
+
+## Geltungsbereich
+
+Ein didaktisches Modell mit englischer Oberfläche. Die Planungsvignette zur hochreitenden A. vertebralis und die statische Referenzanatomie sind getrennt. Es werden keine Patientenbilder geladen. Die Schnitte sind berechnete Illustrationen. Für die OP-Planung oder klinische Entscheidungsfindung ist das Modell nicht validiert.
+
+- [Technik und Funktionsumfang](S12_c1c2/README.md)
+- [Änderungen](S12_c1c2/CHANGELOG.md)
+- [Modellannahmen und offene fachliche Entscheidungen](docs/MODELLWERTE.md)
+- [Testbericht](docs/QA.md)
+- [Rechte und Lizenzen](NOTICE.md)
diff --git a/S12_c1c2/CHANGELOG.md b/S12_c1c2/CHANGELOG.md
new file mode 100644
index 0000000..0cf3678
--- /dev/null
+++ b/S12_c1c2/CHANGELOG.md
@@ -0,0 +1,21 @@
+# 1.0.0 · 13. Dezember 2026
+
+Ausgangspunkt ist S12 v0.4 aus dem Simulationspaket vom 12. Dezember 2026.
+
+| Bereich | Ergebnis | Geänderte Dateien in src |
+|---|---|---|
+| Bedienung | Die Aufgabenkarte steht neben dem OP-Feld. Für schmale Geräte sind Aufgabe, Schnitt und Anleitung einzeln abrufbar. Auf dem Tablet im Hochformat nutzt die 3D-Ansicht die Bildschirmbreite. | index.template.html, lab.css, js/app.js, js/studio.js |
+| Knochen | Feinstruktur, geglättete Beleuchtungsnormalen und lokale Schatten machen Relief und Kontaktzonen deutlicher. Die Geometrie bleibt erhalten. | js/app.js, js/finish.js |
+| Situs | Gewebe- und Gefäßoberflächen, Muskel- und Fettstruktur, Liquorkontrast, gerundetes Abdeckfenster und Wundtiefe wurden überarbeitet. | js/app.js, js/finish.js |
+| Orientierung | Fünf Kameraperspektiven, Ausrichtungskompass, zwei Lichtstimmungen, transparente Knochen und optionale Kanten. Hinweislinien werden für die aktuelle Kamera an möglichst sichtbaren Flächen verankert. | js/studio.js, js/app.js |
+| Anatomie | Acht frei anwählbare Ansichten mit isolierbarem Atlas und Axis, Gefäßen, neuralen Strukturen, vier einstellbaren Bahnen und dem separaten Referenzkonstrukt. | js/studio.js |
+| Schnitt | Axial, sagittal und senkrecht zur Achse. Die Kontur folgt den Dreiecksnetzen. Bohrbahn und Schaft werden nur bei tatsächlichem Schnitt mit ihrer Hülle dargestellt. Die Tiefenverfolgung Min nutzt das vorhandene Bewertungsraster. | js/section.js, js/app.js |
+| Messwerte | Die Gefäßanzeige bezieht sich auf den Abstand zwischen Schraubenhülle und Modellgefäß. Die frühere Anzeige addierte den Schraubenradius. Die zugrunde liegende Bewertung bleibt identisch. Kleine negative Knochenrandwerte innerhalb der Rastertoleranz sind entsprechend beschriftet. | js/app.js, js/studio.js |
+| Implantate | Nach der Animation übernehmen die Schäfte die exakten Modellkoordinaten. Tulpen, Stabsitze und Kappen sind im selben lokalen Koordinatensystem ausgerichtet. | js/app.js, js/studio.js |
+| Prüfprotokoll | Bestehende Testzugriffe bleiben erhalten. Hinzu kommen die Schnitt- und Anatomiefunktionen sowie automatisierte Prüfungen der sichtbaren Stabsitze. | js/boot.js, zusätzlich qa im Paket |
+
+## Paket
+
+Der Build ist auf S12 beschränkt. Die Offline-Datei wächst von 2.492.318 auf 2.557.000 Byte, also um 64.682 Byte bzw. rund 2,6 %. Der Zuwachs entfällt auf Schnittberechnung, Anatomieansichten, Bedienung und Materialdarstellung. Es wurden weder neue Anatomiedaten noch externe Bibliotheken ergänzt. Im Schriftpaket verbleiben nur die benötigten Schriftdefinitionen.
+
+Die Originaldateien für Anatomie, klinischen Bildspeicher, Lehrtexte, three.js und OrbitControls sind unverändert. Die numerischen Modellannahmen und offenen Fragen sind im Ordner docs dokumentiert.
diff --git a/S12_c1c2/README.md b/S12_c1c2/README.md
new file mode 100644
index 0000000..121c1c9
--- /dev/null
+++ b/S12_c1c2/README.md
@@ -0,0 +1,60 @@
+# S12 · C1/2 Fusion Lab 1.0.0
+
+## Aufbau
+
+Die Ausgangsversion war das Modul „10 Steps to C1/2 Fusion (Harms/Goel)“ v0.4 ohne klinische Bilder. Die Vorbereitung umfasst die Planung und Lagerung. Der zehnteilige Ablauf führt von Zugang und Exposition über die C2- und C1-Bohrungen, den venösen Plexus und die Bildkontrolle bis zur Instrumentierung, Gelenkpräparation und abschließenden Fixation. Die Einstiegswahl, Bohrstopps, Fehlversuche, Komplikationen, Punkte und die Auswertung stammen aus S12.
+
+In **Anatomy** existieren ein eigener Satz Regler und ein getrenntes Referenzkonstrukt. Beim Wechsel werden der Kameraausschnitt, die Sichtbarkeit der Strukturen, die Bohrlöcher und die Schnittansicht gesichert. Eine in Anatomy ausprobierte Einstellung wird verworfen, sobald die entsprechende Ansicht neu gewählt wird. Die Operation verwendet die in Procedure getroffenen Entscheidungen. Beim Wechsel endet die Live-Durchleuchtung. Der Beleuchtungsmodus bleibt gemeinsam. Nach Neuladen beginnt ein neuer Durchlauf.
+
+Die Weltkoordinaten sind in Millimetern definiert. Positives X weist nach Patientenrechts, Y nach kranial, Z nach dorsal. Im Axialschnitt liegt die rechte Patientenseite links im Bild, im Sagittalschnitt liegt ventral links. Cross steht senkrecht zur gewählten Bahn. Die Richtungszeichen sind die Projektionen der Modellachsen. Das Ebenensymbol dient der räumlichen Orientierung und blendet den Schnitt auch durch verdeckende Strukturen ein.
+
+## Dateien
+
+| Datei in src | Funktion |
+|---|---|
+| index.template.html | Oberfläche, About, Lizenzhinweise und Einbindereihenfolge |
+| style.css und lab.css | Basisstil, drei Arbeitsbereiche, kompakte Geräte und Präsentationsansicht |
+| data/anatomy.js | Unveränderte Originalnetze, Landmarken und C1/C2-Distanzfelder |
+| data/clinical_images.js | Unveränderter leerer Bildspeicher |
+| js/content.js | Unveränderte Lehrtexte und Quizfragen |
+| js/app.js | Szene, Instrumente, Handlungsablauf, Berechnung, Durchleuchtung, Bewertung |
+| js/finish.js | Oberflächen, lokale Verschattung, Darstellung der gekappten Weichteile |
+| js/section.js | Netzkonturen, Schnittberechnung, Schnittlage und Anzeige im Modell |
+| js/studio.js | Anatomieansichten, Referenzimplantate, Kamera, Licht, Ebenen und Beschriftung |
+| js/boot.js | Initialisierung und Schnittstelle für Tests |
+
+## Bauen und prüfen
+
+Im entpackten Hauptordner mit Python 3 ausführen. Für die Offline-Datei genügt die Standardbibliothek.
+
+```sh
+python build.py S12
+python build.py --check
+```
+
+Der zweite Aufruf vergleicht die aufgelöste Webvorlage mit dem gespeicherten SHA-256-Wert. Er veröffentlicht nichts. Der Hash der Offline-Datei steht separat in `manifest.json`. Nur die optionale Webvariante nutzt externe Abhängigkeiten. Der Offline-Build bindet three.js r147, OrbitControls und die Schriftarten aus `vendor` ein.
+
+Die beiden Programme im Ordner `qa` setzen Python Playwright mit Chromium voraus. Über die Umgebungsvariable `CHROME` kann ein lokales Chromium-Binary gewählt werden.
+
+```sh
+python qa/browser.py
+python qa/timing.py
+```
+
+Eine v0.4-HTML-Datei kann für den Zeitvergleich als Argument an `timing.py` übergeben werden. `browser.py` erzeugt lokale Kontrollaufnahmen im Verzeichnis `qa/screens`. Der optionale erste Parameter ersetzt diesen Pfad.
+
+## Testzugriff
+
+Die vorhandenen Funktionen unter `window.APP.test` bleiben erreichbar, unter anderem `gotoStep`, `autoplay`, `cam`, `setView`, `xrayShot`, `traj`, `evalTraj`, `c1DepthEval`, `c2DepthEval`, `idealDepth`, `sdfAt`, `vaDist`, `canal`, `duraGap`, `shaft`, `bleedAt`, `bldStep`, `RES`, `S` und `score`. Das Ergebnis von `evalTraj` enthält zusätzlich `narrowAt`, die erste untersuchte Tiefe mit dem kleinsten Schaftrandabstand. Bei fehlenden Stichproben liefert diese Angabe null.
+
+```js
+const t = APP.test;
+t.lab.study(true);
+t.lab.preset('path');
+t.lab.plane('bore');
+t.lab.showPlane(true);
+console.log(t.lab.axis(), t.lab.section());
+t.lab.study(false);
+```
+
+Die Schnittlage im Raum steht nach dem nächsten Renderzyklus zur Verfügung. Zulässige Anatomieansichten sind `all`, `C1`, `C2`, `VA`, `nerves`, `veins`, `path` und `construct`. Die Schnittarten heißen `axial`, `sagittal` und bei aktiver Achse `bore`.
diff --git a/docs/MODELLWERTE.md b/docs/MODELLWERTE.md
new file mode 100644
index 0000000..b445f42
--- /dev/null
+++ b/docs/MODELLWERTE.md
@@ -0,0 +1,48 @@
+# Modellwerte und Grenzen · S12 1.0.0
+
+## Was die Anzeigen bedeuten
+
+Alle Distanzen beziehen sich auf das mitgelieferte Lehrmodell. Das Programm verwendet die vorhandenen Distanzfelder und Landmarken aus v0.4. Neue klinische Schwellen, Scoregewichte oder Literaturwerte wurden nicht eingeführt. Die technischen Darstellungsparameter sind von der geometrischen Bewertung getrennt. Der Abschnitt „Numbers in this trainer“ im Infodialog dokumentiert die Modellannahmen.
+
+**Bone margin** ist das Minimum der vorzeichenbehafteten Distanz zur Knochenoberfläche abzüglich des Schraubenradius auf dem bewerteten Schaftabschnitt. **Min** springt zur ersten zugehörigen Stichprobe und hält diese Kopplung beim Verstellen der Bahn. Der Wert beschreibt den Modellabstand in drei Dimensionen. Die engste Oberfläche kann außerhalb der angezeigten Ebene liegen.
+
+**VA gap** ist das Minimum der Entfernung zur ipsilateralen modellierten Gefäßwand abzüglich des Schraubenradius. Die frühere Anzeige zeigte den Abstand der Schraubenachse zur Wand. Das Gefäßminimum kann sich an einer anderen Stelle befinden als das Minimum des Knochenrandabstands.
+
+Ein negatives Vorzeichen bedeutet geometrische Überlappung im Rechenmodell. In der Nähe von null können Schattierung, netzbasierte Schnittkontur und interpoliertes Raster voneinander abweichen. Die Ausgabe in Zehntelmillimetern ist eine Formatierung und belegt keine entsprechende Messgenauigkeit. Die Tiefenbeurteilung der Spitze ist eine eigene Funktion im OP-Ablauf.
+
+## Modellbezogene und neu sichtbare Zahlen
+
+| Bereich | Einstellung | Einordnung |
+|---|---|---|
+| SDF und Schaft | Rasterweite 1 mm, Distanzquantisierung 0,25 mm, Schraubenhülle Ø 3,5 mm, Bohrpfad Ø 2 mm | [Didactic assumption] Bestehende Modellgeometrie und Rasterung |
+| Stichproben | Beginn bei 6 mm, Schrittweite 0,5 mm. Beim Knochenrand bleiben die letzten 5 mm an C1 bzw. 2 mm an C2 ausgespart. Die Gefäßprüfung reicht bis zum gewählten Ende. | [Didactic assumption] Unveränderte Auswertung, erstmals mit Min verknüpft |
+| Anzeige von Überlappung | Bisherige Rastertoleranz bis −0,3 mm, Kontakt bis −1,0 mm. Gefäßüberlappung bei negativem Abstand, gelber Hinweis im OP-Modus unter 1,5 mm. | [Didactic assumption] Bestehende Kategorien. Die Rastertoleranz wird ausdrücklich benannt. |
+| C1-Regler | Medial −5 bis 35°, kranial −15 bis 35°, Tiefe 12 bis 34 mm | [Didactic assumption] Bereich der bestehenden OP-Regler, jetzt auch im Anatomiemodus |
+| C2-Regler | Medial und kranial 0 bis 50°, Tiefe 16 bis 32 mm | [Didactic assumption] Bereich der bestehenden OP-Regler |
+| Auflösung der Regler | Winkel 1°, Bohrstopp 2 mm, Schnittlage 0,5 mm | [Didactic assumption] Bedienung und Darstellung |
+| Vier voreingestellte Achsen | C1 links und rechts 10° medial und 14° kranial. C2 links 23° und 34°, rechts 19° und 25° | [Didactic assumption] Ausschließlich Modellvorgaben aus den mitgelieferten Landmarken. Die Tiefe wird aus der Modellgeometrie berechnet. |
+| Referenzkonstrukt | Schraubenauswahl je Etage aus dem bisherigen Längensatz. C1 mit 10 mm glattem Schaft. Der Sitz liegt an C1 8,5 mm und an C2 2 mm hinter dem modellierten Eintritt. | [Didactic assumption] Übernahme der vorhandenen Geometrie für eine unabhängige Vorschau |
+| Tulpe und Kappe | Gemeinsamer Versatz der Stabmitte 4,8 mm entlang der lokalen Tulpenachse. Bodenhöhe 2,4 mm und Stabradius 1,75 mm. Daraus ergeben sich 0,65 mm Versatz der Tulpe und 5,9 mm für die Kappenunterseite im Tulpenkoordinatensystem. | [Didactic assumption] Überarbeitete schematische Darstellung, keine Herstellermaße |
+| Stab | Vorhandene Auswahl 10, 20, 35 mm. Der bisherige Sollbereich beruht auf dem linken Kopfabstand zuzüglich 5 bis 15 mm. Kaudaler Überstand im Bild 3 mm. | [Didactic assumption] Unveränderte Lehrregel. Bei atypischen Bahnen wird die Gegenseite durch diese Auswahlregel nicht separat abgesichert. |
+| Freistellung | Weichteilschnitt bei Y = −23 und +21 mm, Verschluss der sichtbaren Schnittenden | [Didactic assumption] Nur zur Freistellung der Ansichten |
+| Schnittfelder | Axial 96 mm breit bei Y = −24 bis +21 mm. Sagittal 85 mm breit bei X = −37 bis +37 mm. Quer zur Bahn 41 mm breit vom Eintritt bis zum gewählten Ende. | [Didactic assumption] Abbildungsausschnitte |
+| Startposition im Schnitt | Im Querbild 10 mm oder halbe Bahnlänge, falls kürzer. Axiale Voreinstellungen bei +8 bzw. −6 mm, für C2 isoliert −10 mm und für das Referenzkonstrukt +4 mm. Sagittal mittig oder an der Bahnmitte. | [Didactic assumption] Kameravorgaben |
+| Maßstab und Markierungen | Balken 10 mm in axialen und sagittalen Schnitten, 5 mm im Querschnitt. Orientierungsringe in 5-mm-Abständen mit Abschlussring am Endpunkt. | [Didactic assumption] Modellkoordinaten |
+| Bildberechnung | Schnittbreite 460 bzw. 1.000 Pixel. Maximal zweifache Pixeldichte für die 3D-Ansicht. Deckkraft transparenter Knochen 22,5 %, Schnittüberlagerung 83 %. | [Didactic assumption] Rein visuelle Parameter |
+| Darstellung des OP-Feldes | Abdeckfenster 92 × 154 mm mit 11 mm Eckradius, ca. 3 mm breiter Rand. | [Didactic assumption] Oberflächeneffekt ohne Einfluss auf Zugang oder Kollisionsprüfung |
+
+Die Farb-, Licht- und Materialkonstanten, Texturfrequenzen, Kamerapositionen, Labelabstände, CSS-Maße und Animationszeiten betreffen nur die Wiedergabe. Die konkreten Werte sind in den Stil- und Quelldateien einsehbar. Die Gefäßdarstellung im Schnitt zeigt das statische Gefäßprofil. Der visuelle Puls in 3D ist nicht Bestandteil der Abstandsberechnung.
+
+## Grenzen und offene fachliche Entscheidungen
+
+Das Modell enthält einen asymmetrischen Atlas und ein enges rechtes Foramen transversarium C3 im Kontextmodell. Die Weichteile, Nerven, Plexus und Gefäßverläufe sind schematisch. Der Querschnitt zeigt die idealisierte Schafthülle. Einzelne Gewindegänge, Setzschrauben, Stäbe und die Form des Zugangs werden dort nicht rekonstruiert. Die Instrumentenprüfung umfasst weiterhin Stichproben am Schaft. Eine vollständige Kollisionsprüfung der Instrumentenspitze gegenüber neuralen und vaskulären Strukturen steht aus.
+
+Die folgenden fachlichen Entscheidungen sind in dieser Fassung offen geblieben.
+
+- Soll die Lehrvignette mit hochreitender A. vertebralis eine separat geprüfte 3D-Variante mit Pars- oder Laminaschraube erhalten?
+- Welche Regel soll künftig für kortikalen Kontakt, den C1-Bohrstopp und die Risikozonen des hinteren Atlasbogens gelten?
+- Soll sich die Stablänge künftig an der anspruchsvolleren Seite orientieren, und welche Überstände sollen erlaubt sein?
+- Welche reale Tulpengeometrie und Polyaxialitätsgrenze sollen ein späteres Implantatmodell bestimmen?
+- Welche Messdaten sollen eine mögliche Reposition C1 gegen C2 und deren Kraftantwort begründen?
+
+Das zugrunde liegende Modell ist eine Lehrsimulation. Die Tests prüfen die interne Konsistenz und ersetzen keine anatomische, biomechanische oder klinische Validierung.
diff --git a/docs/QA.md b/docs/QA.md
new file mode 100644
index 0000000..22d3808
--- /dev/null
+++ b/docs/QA.md
@@ -0,0 +1,51 @@
+# Technische Prüfung · S12 1.0.0
+
+**13. Dezember 2026** · Linux · Headless Chromium 138.0.7204.0 mit SwiftShader · Aufruf der eigenständigen Datei über das lokale Dateisystem. Die Tests prüfen, ob sich das Lehrmodell gemäß seinen Regeln verhält.
+
+## Prüfungen
+
+| Prüfung | Beobachtung |
+|---|---|
+| Syntax | Node-Syntaxprüfung aller JavaScript-Dateien in src und vendor erfolgreich |
+| Reproduzierbarkeit | Originalpaket vor Bearbeitung und neue Webvorlage nach dem Umbau mit dem jeweils zugehörigen Manifest verglichen. Das Quellpaket erzeugt denselben Offline-Build. |
+| Offline-Betrieb | Keine externen HTTP(S)-Anfragen im Test. Keine Anwendungsfehler in der Konsole oder im Fehlerbalken. |
+| Datenvergleich | Gleiche Bytes wie in v0.4 bei Anatomie, klinischem Bildspeicher, Lehrtexten, three.js und OrbitControls |
+| Idealverlauf | Vorbereitung und alle zehn Schritte im Autoplay mit gespeicherten Entscheidungen. Ergebnis 100/100, keine Warnung und fünf gezählte Aufnahmen. |
+| Numerik | 2.088 Kombinationen aus sechs vorgegebenen Eintrittspunkten, Winkeln und Tiefen. Keine nicht endlichen Ergebnisse der geprüften Größen. Richtung normiert, Tiefenkategorie vorhanden, Minimum im zulässigen Abtastbereich. |
+| Schnitt | Bei vier Referenzachsen stimmt das Schnittzentrum mit der ausgewählten Bahntiefe überein. Die Normale ist parallel zur Achse. Bei Min entspricht der aus dem Distanzfeld nachgerechnete Abstand dem ausgewiesenen Minimum. Der Tiefenregler hebt die Kopplung auf. |
+| Moduswechsel | Rückkehr aus dem Anatomiemodus bei Lagerung, während der Einstellung der C2-Bahn und bei fertigem Konstrukt geprüft. Aktiver Schritt, Punktestand und gespeicherte Einstellungen blieben erhalten. |
+| Schrauben und Stäbe | Vier gesetzte Schrauben und zwei Stäbe. Maximale Schraubendrift **0 mm**, Längenfehler **0 mm** bei einer Stablänge von 20 mm. Maximaler Abstand Stabachse zu transformiertem Sitz und Restspalt zur Kappe jeweils unter 0,000001 mm. Prüfkriterium für den Sitz unter 0,01 mm. |
+| Durchleuchtung | Live-Ansichten AP und lateral, Rückkehr zur Arbeitsansicht sowie Doppelfenster auf Desktop und Mobilbildschirm geprüft. Die vier inneren Ecken des Fensters sind anklickbar. |
+| Mobilansichten | Drei mobile Parameterwähler gegen die Hauptregler geprüft. Die Schnitte und Regler bleiben bei 390 × 844, 844 × 390, 820 × 1180 und 1024 × 1366 in ihren Bereichen. |
+
+Der numerische Test umfasst C1-Massa-lateralis-, C1-Pedikel- und C2-Pedikelbahnen beidseits. Er variiert beide Winkel in 10°-Schritten und die Bohrstopps in 2-mm-Schritten über die jeweiligen Reglerbereiche. Das Raster erzeugt bewusst auch Fehlbahnen. Die Anwendung ordnete 380 Ergebnisse als innerhalb der Modelltoleranz, 225 als Kontakt, 1.384 als Durchtritt und 99 als Gefäßüberlappung ein. Diese Zählung beschreibt den Testdatensatz und erlaubt keine klinische Häufigkeitsschätzung.
+
+Bei der Sitzprüfung werden die lokalen Koordinaten der Tulpen und der Kappen in Weltkoordinaten transformiert. Der Abstand zur endlichen Stabachse wird unabhängig von der Platzierungsfunktion gemessen. Die Werte beschreiben die rechnerische Deckung der Modellteile. Tatsächliche Gewinde- oder Kraftkontakte werden nicht simuliert.
+
+## Sichtprüfung
+
+Vorher und nachher wurden Schritt 4 aus derselben Kamerapose bei 1366 × 820 und 390 × 844 Pixeln verglichen. Kameraposition (−103, −10, 77), Ziel (−8, −4, 4), Modellkoordinaten in Millimetern. Das neue Layout nutzt einen anderen Ausschnitt und blendet den anatomischen Kontext auf Wunsch aus. Die Aufgabenkarte liegt außerhalb des OP-Feldes. Zusätzlich wurden Startbild, Anatomie, Schnittvergrößerung, 3D-Ebene, Situs, Implantate, Röntgenansicht und Auswertung geprüft.
+
+Die automatisierte Prüfung verkürzt die Kamera- und Instrumentenanimationen. Ein zusätzlicher Durchlauf ohne Zeitbeschleunigung umfasste Planung, Lagerungsansicht, C2-Eintritt über den Modell-Testzugriff, Winkelwahl, Min, Ebenenanzeige, Wechsel zum Referenzkonstrukt und zurück sowie den Aufruf beider Röntgenbilder. Ein Liquoreffekt wurde separat über den Testzugriff ausgelöst.
+
+## Zeit pro 3D-Bild
+
+Messung in Schritt 4 mit identischer Kamera und 640 × 500 Pixeln im Zeichenpuffer bei einfacher Pixeldichte. Median aus zehn Renderdurchläufen nach vier Aufwärmbildern. Ein Pixel wird zum Abschluss jedes Bildes synchron ausgelesen. In Ruhe wird der Schattenpuffer wiederverwendet. Bei Kamerabewegung wird er erneuert. Die Zahlen enthalten die 3D-Zeichnung und das Auslesen, aber keine Schnittberechnung oder HTML-Beschriftung.
+
+| Messung | v0.4 | v1.0.0 |
+|---|---:|---:|
+| Unbewegtes Modell, erneute Zeichnung | 239,2 ms | 178,8 ms |
+| Kamera bewegt, Schatten erneuert | 270,7 ms | 177,7 ms |
+| Gezeichnete Dreiecke | 154.898 | 100.206 |
+
+Die neue Standardansicht konzentriert sich auf C1 und C2 und zeichnet weniger Umgebung. Diese Messung vergleicht den üblichen jeweiligen Bildinhalt, sie isoliert die Kosten des Materialeffekts nicht. Bei vollständig ruhender Szene kann die Anwendung das erneute Zeichnen aussetzen.
+
+## Grenzen
+
+**Ungetestet** sind Safari, iPadOS, echte Mobilgeräte, reale Grafikprozessoren und lange Sitzungen. Die Bildschirmgrößen wurden emuliert. Der Test deckt weder alle stufenlosen Eintrittspunkte und Kameraposen noch jede Komplikationsfolge ab. Die Prüfung umfasst keine externe medizinische Validierung. Die Software ist ein Lehrmodell.
+
+SHA-256 der Offline-Datei
+
+```
+d74c2fbc19a965ee4fd6c3924137928dcb9ad841047d4668f763748a2fd6de2b
+```
diff --git a/qa/browser.py b/qa/browser.py
new file mode 100644
index 0000000..78aa447
--- /dev/null
+++ b/qa/browser.py
@@ -0,0 +1,182 @@
+"""Offline regression and visual checks. Use CHROME to select a Chromium binary."""
+import os, sys
+from pathlib import Path
+from playwright.sync_api import sync_playwright
+
+root = Path(__file__).resolve().parents[1]
+html = next((root / 'dist/S12_c1c2').glob('*_offline.html'))
+args = ['--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle',
+        '--use-angle=swiftshader','--disable-background-networking']
+# Compress tween playback in the test only. The original task handlers, geometry,
+# scoring and timing of setTimeout callbacks still run.
+clock = """const raf=window.requestAnimationFrame.bind(window);
+window.requestAnimationFrame=f=>raf(t=>f(t+30000));"""
+wait_frames = """()=>new Promise(r=>requestAnimationFrame(
+    ()=>requestAnimationFrame(()=>requestAnimationFrame(r))))"""
+sweep = """()=>{
+ let count=0,statuses={};
+ for (const [k,id] of Object.entries(t.IDEAL)){
+   const lv=k.slice(0,2),sd=k.endsWith('L')?-1:1,first=lv==='C1',e=id.e;
+   for(let a=first?-5:0;a<=(first?35:50);a+=10)
+   for(let b=first?-15:0;b<=(first?35:50);b+=10)
+   for(let L=first?12:16;L<=(first?34:32);L+=2){
+     const x=t.evalTraj(lv,sd,e,a,b,L);
+     const type=(first?t.c1DepthEval:t.c2DepthEval)(e,a,b,L,sd);
+     const values=[x.minC,x.va,x.d.length(),x.narrowAt,t.idealDepth(lv,e,a,b,sd),t.canal(lv,sd,e,a,b,L)];
+     if(!type || !values.every(Number.isFinite)||Math.abs(x.d.length()-1)>1e-6 ||
+        x.narrowAt<6 || x.narrowAt>L-(first?5:2)) throw Error('trajectory '+[k,a,b,L,values]);
+     const m=x.d.clone().multiplyScalar(x.narrowAt).add(new THREE.Vector3(...e));
+     if(Math.abs(t.sdfAt(lv,...m.toArray())-1.75-x.minC)>1e-6)throw Error('margin');
+     count++;statuses[x.status]=(statuses[x.status]||0)+1;
+   }
+ }
+ return {count,statuses};
+}"""
+seating = """()=>{
+ let drift=0,gap=0,lengthError=0,capGap=0,axisError=0;
+ const hands=Object.values(t.S.screws),snapshot=hands.map(s=>s.position.clone());
+ const state=()=>JSON.stringify([t.S.step,t.S.act,t.score(),t.RES.shots,t.choices()]);
+ const before=state(),beforeRods=t.S.rods.map(r=>r.mesh.scale.y);
+ t.lab.study(true);t.lab.preset('construct');t.lab.study(false);
+ if(before!==state()||hands.length!==4||t.S.rods.length!==2)throw Error('procedure state');
+ hands.forEach((s,i)=>drift=Math.max(drift,s.position.distanceTo(s.userData.head),
+     s.position.distanceTo(snapshot[i])));
+ t.S.rods.forEach(({mesh,sd},i)=>{
+   const end=y=>mesh.localToWorld(new THREE.Vector3(0,y,0));
+   const a=end(-.5),b=end(.5),line=new THREE.Line3(a,b);
+   lengthError=Math.max(lengthError,Math.abs(a.distanceTo(b)-t.S.rodLen),Math.abs(mesh.scale.y-beforeRods[i]));
+   for(const lv of ['C1','C2']){
+     const sc=t.S.screws[lv+(sd<0?'L':'R')],title=sc.userData;
+     // Measure the cup and cap in their own transformed geometry, independent of saddle().
+     const p=title.tulip.localToWorld(new THREE.Vector3(0,2.4+1.75,0));
+     const cap=title.set.localToWorld(new THREE.Vector3(0,0,0));
+     const dir=title.tulip.localToWorld(new THREE.Vector3(1,2.4+1.75,0)).sub(p).normalize();
+     axisError=Math.max(axisError,1-Math.abs(dir.dot(b.clone().sub(a).normalize())));
+     capGap=Math.max(capGap,Math.abs(line.closestPointToPoint(cap,true,new THREE.Vector3()).distanceTo(cap)-1.75));
+     gap=Math.max(gap,t.saddle(sc).distanceTo(p));
+     gap=Math.max(gap,line.closestPointToPoint(p,true,new THREE.Vector3()).distanceTo(p));
+   }
+ });
+ return {drift,gap,lengthError,capGap,axisError,rod:t.S.rodLen};
+}"""
+def main(target):
+    target.mkdir(exist_ok=True,parents=True)
+    with sync_playwright() as pw:
+        browser = pw.chromium.launch(executable_path=os.getenv('CHROME') or None,headless=True,args=args)
+        print('Chromium', browser.version, html.name)
+        p = browser.new_page(viewport={'width':1366,'height':820},device_scale_factor=1,offline=True,reduced_motion="reduce")
+        errors=[]
+        def err(msg):
+            errors.append(str(msg))
+            print('ERROR', str(msg)[:500])
+        p.on('pageerror',err)
+        p.on('request',lambda r:err(r.url[:120]) if r.url.startswith(('http:', 'https:')) else None)
+        p.on('console',lambda m:err(m.text) if m.type in ('error','warning') and 'ReadPixels' not in m.text and 'software WebGL' not in m.text else None)
+        p.set_default_timeout(120000)
+        p.add_init_script(clock)
+        p.goto(html.as_uri())
+        p.wait_for_selector('body.ready')
+        p.evaluate('window.t=APP.test;t.pulse(false)')
+        p.evaluate('document.fonts.ready')
+        def screen(name):
+            p.evaluate(wait_frames)
+            assert p.evaluate("!document.querySelector('#errbar.show') && !window.__diag.errors.length")
+            assert p.evaluate('document.body.scrollWidth <= innerWidth+1')
+            p.screenshot(path=str(target/(name+'.png')))
+        screen('start')
+        result=p.evaluate(sweep)
+        print('Sweep',result)
+        assert result['count']==2088
+        p.click('#study')
+        p.click('[data-structure="path"]')
+        p.click('#slMin')
+        p.click('#slLink')
+        for side in ['C1L','C1R','C2R','C2L']:
+            p.click('[data-k="'+side+'"]')
+            p.evaluate(wait_frames)
+            assert p.evaluate("""()=>{const s=t.lab.section(),a=t.lab.axis();
+              return s.pinned && s.linked && s.level===a.res.narrowAt &&
+                Math.abs(a.d.dot(new THREE.Vector3(...s.normal)))>.99999 &&
+                a.e.clone().addScaledVector(a.d,s.level).distanceTo(new THREE.Vector3(...s.center))<.001;}""")
+        screen('minimum')
+        p.locator('#path_a').press('Home')
+        p.evaluate(wait_frames)
+        assert p.evaluate('t.lab.axis().a===0 && t.lab.section().level===t.lab.axis().res.narrowAt')
+        p.locator('#slDepth').press('Home')
+        assert p.evaluate('!t.lab.section().pinned && t.lab.section().level===0')
+        p.click('#slLink')
+        p.click('[data-plane="sagittal"]')
+        p.click('#sEnlarge')
+        screen('sagittal')
+        p.keyboard.press('Escape')
+        p.click('[data-structure="construct"]')
+        p.click('#bGhost')
+        p.click('#light')
+        screen('construct')
+        p.click('#light')
+        p.click('#practice')
+        assert p.evaluate("t.S.step===0 && t.S.act===0 && !t.lab.state().study && t.RES.shots===0")
+        for view in ('ap','lat',None):
+            p.evaluate('v=>t.setFluoro(v)',view)
+            p.evaluate(wait_frames)
+            assert p.evaluate("t.camInfo().fl")==view
+        for i in range(11):
+            p.evaluate('i=>t.gotoStep(i)',i)
+            if i==4:
+                p.evaluate("t.cam(-103,-10,77,-8,-4,4)")
+                screen('matched')
+                p.set_viewport_size({'width':390,'height':844})
+                screen('matched390')
+                p.set_viewport_size({'width':1366,'height':820})
+            p.evaluate('t.autoplay()')
+            score=p.evaluate('({step:t.S.step,act:t.S.act, score:t.score().total,max:t.score().max,errors:t.RES.warnings,finished:t.S.finished,shots:t.RES.shots})')
+            print(score)
+            assert score['step']==i and score['max']==100 and not score['errors']
+            if i in (1,4,8,10): screen('step'+str(i))
+        assert score['score']==100 and score['finished']
+        fit=p.evaluate(seating)
+        print('Geometry',fit)
+        assert fit['drift']==0 and fit['gap']<.01 and fit['lengthError']<1e-8
+        assert fit['capGap']<.01 and fit['axisError']<1e-8
+        p.evaluate('t.showDebrief()')
+        screen('score')
+        p.set_viewport_size({'width':390,'height':844})
+        p.evaluate('t.gotoStep(0)')
+        screen('mobile')
+        p.click('#study')
+        p.click('[data-structure="path"]')
+        screen('mobile-axis')
+        p.click('button[data-pane="section"]')
+        p.click('#slMin')
+        screen('mobile-section')
+        for key in ('a','b','L'):
+            p.select_option('#quickKind',key)
+            p.locator('#quickEdit').press('Home')
+            p.evaluate(wait_frames)
+            assert p.evaluate('k=> t.lab.axis()[k]===Number(document.querySelector("#quickEdit").min) && t.lab.section().level===t.lab.axis().res.narrowAt',key)
+        for w,h in [(844,390),(820,1180),(1024,1366),(390,844)]:
+            p.set_viewport_size({'width':w,'height':h})
+            p.evaluate(wait_frames)
+            assert p.evaluate('''() => {
+                const b=s=>document.querySelector(s).getBoundingClientRect();
+                return b('#quickEdit').width>25 && b('#quickEdit').bottom<=b('#slice').bottom+1
+                    && b('#scan').height>75 && b('#slMin').height>=25;
+            }'''),(w,h)
+        p.click('#practice')
+        assert p.evaluate('!t.lab.state().study && t.S.act===0 && t.S.step===0')
+        p.click('#bXray')
+        p.wait_for_selector('#xr.show')
+        for w,h in [(390,844),(1366,820)]:
+            p.set_viewport_size({'width':w,'height':h})
+            screen('xr'+str(w))
+            assert p.evaluate('''() => {
+                const b=document.querySelector('#xr').getBoundingClientRect();
+                return [[b.left+12,b.top+14],[b.right-12,b.top+14],[b.left+12,b.bottom-14],
+                  [b.right-12,b.bottom-14]].every(([x,y])=>!!document.elementFromPoint(x,y).closest('#xr'));
+            }''')
+        p.click('#xrClose')
+        assert not errors,errors[:1]
+        browser.close()
+        print('PASS. No page errors, application console errors or external HTTP(S) requests.')
+if __name__=='__main__':
+    main(Path(sys.argv[1]) if len(sys.argv)>1 else root/'qa/screens')
diff --git a/qa/timing.py b/qa/timing.py
new file mode 100644
index 0000000..bad1545
--- /dev/null
+++ b/qa/timing.py
@@ -0,0 +1,46 @@
+"""Measure only WebGL rendering, with the same drawing buffer and pose.
+Pass the original offline v0.4 file as first argument for a comparison.
+Temporary instrumentation is never written to either build.
+"""
+import sys, os, tempfile, statistics
+from pathlib import Path
+from playwright.sync_api import sync_playwright
+from browser import html, args, wait_frames, clock
+marker = "const host = $('#view');"
+bench = """
+window.testFrames = (moving)=>{
+  renderer.setSize(640,500,false);
+  camera.clearViewOffset();camera.zoom=1;camera.aspect=640/500;camera.updateProjectionMatrix();
+  const gl=renderer.getContext(), px=new Uint8Array(4), times=[];
+  renderer.shadowMap.autoUpdate=moving;
+  renderer.shadowMap.needsUpdate=true;
+  for(let i=0;i<14;i++){
+    camera.position.set(-103+(moving?Math.sin(i):0),-10,77);camera.lookAt(-8,-4,4);
+    const before=performance.now();
+    renderer.render(scene,camera);
+    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);
+    if(i>=4)times.push(performance.now()-before);
+  }
+  return {ms:times,triangles:renderer.info.render.triangles};
+};
+"""
+with sync_playwright() as pw, tempfile.TemporaryDirectory() as work:
+    b=pw.chromium.launch(executable_path=os.getenv('CHROME') or None,headless=True,args=args)
+    print('Chromium',b.version)
+    for f in [*(Path(x) for x in sys.argv[1:]),html]:
+        src=f.read_text(encoding="utf-8")
+        assert src.count(marker)==1
+        tmp=Path(work)/'bench.html'
+        tmp.write_text(src.replace(marker,marker+bench),encoding="utf-8")
+        p=b.new_page(viewport={'width':1366,'height':820},device_scale_factor=1,offline=True)
+        p.add_init_script(clock)
+        p.goto(tmp.as_uri())
+        p.wait_for_selector('body.ready',timeout=30000)
+        p.evaluate("async()=>{const t=APP.test;t.pulse(false);await t.gotoStep(4);t.cam(-103,-10,77,-8,-4,4)}")
+        p.evaluate(wait_frames)
+        for moving in (False,True):
+            res=p.evaluate('moving=>window.testFrames(moving)',moving)
+            print(f.name,'moving' if moving else 'static',round(statistics.median(res['ms']),1),'ms',
+                  res['triangles'],'triangles', [round(v,1) for v in res['ms']],flush=True)
+        p.close()
+    b.close()
````
