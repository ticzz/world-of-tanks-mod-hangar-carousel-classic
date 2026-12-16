# Hangar Carousel Classic – Technische Details

Dieses Dokument beschreibt Aufbau, Funktionen, Konfiguration und Paketierung von **Hangar Carousel Classic (HCC) 1.0.31**. Es ergänzt die [Installationsanleitung](./INSTALLATION.md) und bezieht sich auf den im Repository vorhandenen Quellcode und die Release-Metadaten. Für Release 1.0.31 ist der dokumentierte Build-Zielclient World of Tanks 2.4.2.1.

## Überblick

HCC stellt eine klassische, erweiterte Bedienung des nativen WoT-Fahrzeug-Carousels bereit. Es ist keine eigenständige Hangar-Oberfläche: Python-Modcode, GameFace-JavaScript/CSS und gezielte Anpassungen an nativen GameFace-Ressourcen arbeiten zusammen, während der Client sein Carousel und seine Fahrzeugdaten weiter bereitstellt.

HCC verwendet die Mod-ID `hangar.carousel.classic` (Metadaten-ID); der Python-Mod und seine Einstellungsintegration identifizieren sich intern zusätzlich als `mod_hangar_carousel_classic` beziehungsweise `mod_hangar.carousel.classic`.

## Komponenten und Laufzeit

- **Python-Mod:** `res/scripts/client/gui/mods/mod_hangar_carousel_classic.py` wird für den WoT-Client als Python-2.7-Bytecode (`.pyc`) in das WOTMOD-Paket aufgenommen. Die Mod verwaltet Konfiguration, Laufzeitzustand, Fahrzeugfilter, Sortierdaten, Statistiken und Client-Integrationen.
- **GameFace-Oberfläche:** `res/gui/gameface/mods/hcc/hangar_carousel_classic/` enthält JavaScript und CSS für Filter-, Sortier- und Zeilensteuerung sowie die Fahrzeugkarten-/Tooltip-Anzeige.
- **Native Carousel- und Tooltip-Patches:** Der Build-Prozess nimmt gezielte Anpassungen an den passenden nativen GameFace-Bundles und Styles vor. Dadurch werden HCC-Daten und -Steuerelemente in den bestehenden Client-Ablauf integriert; die HCC-Oberfläche wird nicht als separates Carousel neben dem nativen Carousel angelegt.
- **OpenWG GameFace:** Diese externe Laufzeitabhängigkeit ist für das Einfügen beziehungsweise Laden der GameFace-Oberfläche erforderlich. Sie ist im Full Package enthalten, aber kein Bestandteil der reinen HCC-WOTMOD-Datei.

Der Paketvalidator prüft unter anderem die erwarteten Paketdateien, die Python-2.7-Bytecode-Kennung, native Carousel-Bundles, Tooltip-Ressourcen und ausgewählte GameFace-Kompatibilitätsbedingungen.

## Funktionen

### Filter

Die HCC-Filter erscheinen im nativen Carousel-Filterfenster. Die HCC-spezifischen Filter sind:

| Filter | Bedeutung |
| --- | --- |
| More credits | Premiumfahrzeuge, die mehr Credits verdienen und keine Sonder- oder ausschließlich für Epic Battles vorgesehenen Fahrzeuge sind |
| Field modifications incomplete | Fahrzeuge ab Stufe VI, deren Feldmodifikationen noch nicht abgeschlossen sind |
| Non-elite tanks | Fahrzeuge ohne Elite-Status |
| Broken / crew incomplete | Fahrzeuge, die beschädigt sind, eine unvollständige Besatzung oder keine vollständige Munitionsladung haben |
| Marks incomplete | Fahrzeuge ab Stufe V mit weniger als drei Gun Marks |
| Crew not fully trained | Fahrzeuge, deren aktuell zugewiesene Besatzung laut Clientstatus nicht vollständig für das Fahrzeug trainiert ist |

Die üblichen WoT-Filter wie Premium, Elite, Miete/temporär, täglicher Bonus und Battle-Pass-Punkte bleiben Clientfunktionen. HCC ersetzt sie nicht. Mehrere aktive HCC-Filter werden mit **UND** verknüpft: Ein Fahrzeug muss jeden aktiven HCC-Filter erfüllen. „All vehicles“ hebt die aktive HCC-Filterauswahl auf; die normalen Clientfilter bleiben davon unabhängig.

Filterzustand und Filterauswahl werden im Laufzeitzustand gespeichert. Filteränderungen aktualisieren die Fahrzeugliste direkt und synchronisieren sich mit der optionalen ModsSettingsAPI-Integration, wenn diese verfügbar ist.

### Sortierung

HCC unterstützt eine Sortierhierarchie: Das erste Kriterium ist der Hauptschlüssel, weitere Kriterien dienen als Tie-Breaker. Ein vorangestelltes `-` kehrt die Sortierrichtung des jeweiligen Kriteriums um, zum Beispiel `-averageDamage`.

Die mitgelieferte Standardkonfiguration stellt unter anderem folgende Kriterien bereit:

- Nation, Fahrzeugtyp und Stufe
- maximale Gefechtsstufe und Premiumstatus
- Gefechte, Siegesrate, Meisterabzeichen und durchschnittlicher Schaden
- Gun Marks und Battle-Pass-Punkte

Der Python-Code enthält außerdem Unterstützung für Alpha-Schaden und „zuletzt gespielt“. Welche Kriterien in der Oberfläche angeboten werden, richtet sich nach `sorting.available_criteria` in der Konfiguration.

Für Nationen und Fahrzeugtypen kann eine eigene Prioritätenfolge angegeben werden. Die ausdrücklich gelisteten Einträge werden zuerst in dieser Reihenfolge sortiert; nicht gelistete Einträge folgen der jeweiligen WoT-Standardreihenfolge. Ohne eigene Reihenfolge verwendet HCC die Standardordnung des Clients.

Die Sortier-Schaltflächen im HCC-Panel wählen eine einzelne Regel. Mehrere Regeln als Hierarchie werden im optionalen Einstellungsdialog konfiguriert.

### Carousel-Zeilen

Manuell sind ein bis vier Zeilen auswählbar. Im Automatikmodus wird die Anzahl anhand der nach Filtern verbleibenden Fahrzeuge bestimmt:

| Angezeigte Fahrzeuge | Zeilen |
| ---: | ---: |
| bis 8 | 1 |
| 9 bis 16 | 2 |
| 17 bis 24 | 3 |
| mehr als 24 | 4 |

Die Automatik verwendet die endgültige Fahrzeugliste nach der Filterung. Der Client muss dafür nicht neu gestartet werden.

Die Release-Paketierung enthält Anpassungen für das Standard-Hangar-Carousel, Comp 7, Frontline und das Fahrzeug-Tooltip. Laut Projektbeschreibung werden HCC-Filterung und -Sortierung explizit auch für die Frontline-Fahrzeugliste unterstützt; die Comp-7-Anpassungen erweitern die Carousel-Zeilenunterstützung. Die Unterstützung einzelner Spielmodi kann sich mit dem Client ändern; maßgeblich sind die Release-Kompatibilität und die Validierung des jeweiligen Pakets.

### Fahrzeugkarten und Tooltips

Die Fahrzeugkarten können diese Statistiken anzeigen:

- Gefechte
- Siegesrate
- durchschnittlicher Schaden
- Alpha-Schaden
- Meisterabzeichen
- Gun Marks

Die Statistik-Anzeige kann global ein- und ausgeschaltet werden. Eine Mindestgefechtszahl begrenzt, für welche Fahrzeuge eine Statistik-Overlay angezeigt wird; die Felder sind auswählbar. Die Tooltip-Erweiterung wird in das native Fahrzeug-Tooltip eingebunden.

### Aktionskarten

Optional kann HCC die nativen Aktionskarten für „Fahrzeug kaufen“, „Stellplatz kaufen“ und „Fahrzeug wiederherstellen“ ausblenden. Die Optionen beeinflussen nur die Sichtbarkeit dieser Zellen.

## Einstellungen und gespeicherte Daten

### Optionaler Einstellungsdialog

Wenn eine unterstützte ModsSettingsAPI-Integration verfügbar ist, registriert HCC einen zusätzlichen Einstellungsbereich. Darüber lassen sich unter anderem Mod-Aktivierung, Filter, Sortierung, Prioritätsreihenfolgen, Kartenstatistiken, Aktionskarten und Carousel-Zeilen konfigurieren. HCC sucht die API über die vom Mod-Ökosystem bereitgestellten Module und versucht die Registrierung zeitversetzt erneut, falls sie beim ersten Aufruf noch nicht verfügbar ist.

Ohne diese API fehlt lediglich der separate Einstellungsdialog. Das native HCC-Filterpanel bleibt verwendbar, und die Grundeinstellungen liegen weiterhin in der HCC-Konfiguration.

### Konfigurationsdateien

Unter Windows werden die Dateien standardmäßig unter folgendem Pfad abgelegt:

```text
%APPDATA%\Wargaming.net\WorldOfTanks\mods\mod_hangar_carousel_classic\
```

- `config.json`: dauerhafte Mod-Einstellungen, darunter Aktivierung, Filteroptionen, Kartenstatistiken, Sortierhierarchie und Aktionskarten.
- `runtime.json`: Laufzeitzustand, unter anderem aktive Filter, Zeilenmodus/-anzahl und Daten für „zuletzt gespielt“.

Der Mod liest bei Bedarf ältere Konfigurationsdateien aus `mods\configs\hangar_carousel_classic\` ein und schreibt zukünftige Änderungen in den aktuellen Preferences-Pfad. Konfigurationen werden mit den vorhandenen Vorgabewerten zusammengeführt; ältere Sortierformate werden migriert.

`config/default.json` im Quellprojekt ist die Vorlage für eine neue Installation, nicht der Ort, an dem die laufende Installation ihre Einstellungen speichert. Manuelle Änderungen an der Laufzeitkonfiguration sollten bei beendetem Spiel erfolgen; vor Änderungen empfiehlt sich eine Sicherung.

## Paketformat und Installationsvarianten

- **Standalone WOTMOD:** enthält HCC und seine Mod-Ressourcen, aber nicht OpenWG GameFace. GameFace muss separat und passend zum WoT-Client installiert werden.
- **Full Package ZIP:** enthält HCC-WOTMOD und OpenWG GameFace in einer entpackbaren `mods\<Clientversion>\`-Struktur. Es enthält weder Aslain's Mod Menu noch ModsSettingsBridge.

Der Installer `tools/install.ps1` ermittelt die Clientversion anhand von `version.xml`, installiert die angegebene WOTMOD-Datei in den dazugehörigen Mods-Ordner und behandelt eine vorhandene HCC-Konfiguration vorsichtig. Es installiert GameFace nicht. Der Full-Package-Build kopiert GameFace in den Unterordner `net.openwg` innerhalb des Client-Modsordners.

## Lokaler Build und Validierung

Der Build wird über `tools/build.ps1` ausgeführt. Er benötigt einen passenden WoT-Client mit den nativen Ressourcenpaketen, den der Patchprozess als Grundlage verwendet, sowie Python 2.7 für die Mod-Kompilierung und Paketierung. Der Build:

1. liest die Releaseversion aus `meta.xml`,
2. ermittelt die nativen Carousel-, Modus- und Tooltip-Bundles des Zielclients,
3. kompiliert das Python-Modul mit Python 2.7,
4. erstellt versionierte und unversionierte WOTMOD-Pakete,
5. prüft die Paketinhalte mit `tools/validate.ps1`,
6. erzeugt das Full Package, sofern eine passende GameFace-Abhängigkeit vorhanden ist.

Beispiel für einen lokalen Build und die explizite Installation des erzeugten WOTMOD-Pakets:

```powershell
.\tools\build.ps1
.\tools\validate.ps1 -PackagePath .\dist\mod_hangar_carousel_classic_1.0.31.wotmod
.\tools\install.ps1 `
  -GameRoot "G:\Games\World_of_Tanks_EU" `
  -PackagePath ".\dist\mod_hangar_carousel_classic_1.0.31.wotmod"
```

Alternativ kann der Build mit `-Install` direkt nach erfolgreicher Erstellung installieren. Die Build-Patcher bearbeiten Client-Ressourcen im erzeugten Paket; sie sind nicht als allgemeines Werkzeug für beliebige WoT-Clientversionen zu verstehen. Verwende ein Release, dessen Zielversion zu deinem Client passt.

## Diagnose und Grenzen

- HCC protokolliert unter dem Logger-Namen `HangarCarouselClassic`; Meldungen sind außerdem mit `[mod_hangar_carousel_classic]` markiert. Bei Problemen zuerst nach diesen Kennungen und `net.openwg.gameface` in den Clientlogs suchen.
- Ist GameFace nicht verfügbar, kann die Python-Mod die Oberfläche nicht injizieren. Prüfe dann zuerst die Installation und Version der Abhängigkeit.
- Native GameFace-Bundles ändern sich mit WoT-Updates. Ein Paket für einen bestimmten Client ist daher nicht automatisch mit späteren Releases kompatibel. Nutze eine passende HCC-Version statt Paketdateien eines älteren Releases in einen neueren Client zu kopieren.
- Diese Dokumentation beschreibt das Verhalten des Quellstands und ersetzt keinen Test in einem laufenden Client. Sichtbarkeit und Bedienbarkeit im Hangar hängen zusätzlich von Clientversion, Spielmodus und installierten Abhängigkeiten ab.

## Relevante Projektdateien

- Python-Mod: [`res/scripts/client/gui/mods/mod_hangar_carousel_classic.py`](../res/scripts/client/gui/mods/mod_hangar_carousel_classic.py)
- GameFace-Oberfläche: [`res/gui/gameface/mods/hcc/hangar_carousel_classic/`](../res/gui/gameface/mods/hcc/hangar_carousel_classic/)
- Standardkonfiguration: [`config/default.json`](../config/default.json)
- Paketmetadaten: [`meta.xml`](../meta.xml)
- Build: [`tools/build.ps1`](../tools/build.ps1)
- Paketprüfung: [`tools/validate.ps1`](../tools/validate.ps1)
- Installer: [`tools/install.ps1`](../tools/install.ps1)
- Release-Änderungen: [`RELEASE_NOTES_1.0.31.md`](./RELEASE_NOTES_1.0.31.md)