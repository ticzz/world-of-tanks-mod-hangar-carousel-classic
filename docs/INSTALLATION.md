# Hangar Carousel Classic – Installationsanleitung

Diese Anleitung beschreibt die Installation von **Hangar Carousel Classic (HCC) 1.0.31** für World of Tanks. Wenn du nicht sicher bist, welche Variante du brauchst, nimm das **Full Package**.

## Voraussetzungen

- Eine World-of-Tanks-Clientversion, für die das heruntergeladene HCC-Paket gebaut wurde. **Release 1.0.31 ist auf WoT 2.4.2.1 ausgelegt.** Ein Mod-Paket für eine andere Clientversion ist nicht automatisch kompatibel.
- **OpenWG GameFace** ist für die HCC-Oberfläche erforderlich. Für WoT 2.4.2.1 muss die Full-Package-Variante GameFace 1.2.2 oder neuer enthalten; bei einer Einzelinstallation installierst du eine passende Version selbst.
- Aslain's Mod Menu und ModsSettingsBridge sind **optional**. Sie werden nur für den zusätzlichen Einstellungsdialog benötigt, nicht für die HCC-Filter im nativen Carousel-Filterfenster.

Lade die Dateien aus dem [HCC-Release 1.0.31](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/tag/v1.0.31). Die Release-Übersicht findest du unter [GitHub Releases](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases).

## Variante A: Full Package (empfohlen)

Das Full Package ist ein ZIP-Archiv. Es enthält HCC und OpenWG GameFace bereits in der vom Paket vorgesehenen Verzeichnisstruktur.

1. Beende World of Tanks vollständig.
2. Lade `hangar_carousel_classic_1.0.31_full.zip` aus dem [Release](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/tag/v1.0.31) herunter.
3. Öffne den Installationsordner des WoT-Clients. Das ist der Ordner, in dem sich unter anderem `WorldOfTanks.exe` und `version.xml` befinden.
4. Entpacke **den Inhalt** des ZIP-Archivs direkt in diesen WoT-Hauptordner. Bestätige, dass die Ordner zusammengeführt werden, falls Windows danach fragt.
5. Prüfe, dass die Dateien unter `mods\<Clientversion>\` liegen. Für das Ziel von Release 1.0.31 sieht die Struktur beispielsweise so aus:

   ```text
   World_of_Tanks_EU\
   └─ mods\
      └─ 2.4.2.1\
         ├─ mod_hangar_carousel_classic_1.0.31.wotmod
         └─ net.openwg\
            └─ net.openwg.gameface_1.2.2.wotmod
   ```

   Verwende den Versionsordner, der zu deinem Client und dem Release passt. Wenn dein Client eine andere Versionsnummer hat, installiere nicht einfach in `2.4.2.1`, sondern besorge ein dafür vorgesehenes HCC-Paket.
6. Starte das Spiel und öffne im Hangar das native Filterfenster des Fahrzeug-Carousels. Dort sollten die HCC-Filter und Carousel-Steuerelemente erscheinen.

**Wichtig:** Entpacke das ZIP nicht in einen zusätzlichen Ordner innerhalb von `mods` und kopiere das ZIP-Archiv nicht selbst dorthin. Entscheidend ist, dass die im Archiv enthaltenen `mods\...`-Pfade im WoT-Hauptordner landen.

Das Full Package enthält weder Aslain's Mod Menu noch ModsSettingsBridge. Diese Komponenten musst du bei Bedarf separat beziehen.

## Variante B: Nur die HCC-WOTMOD-Datei

Diese Variante ist sinnvoll, wenn OpenWG GameFace bereits passend installiert ist.

1. Beende World of Tanks vollständig.
2. Lade `mod_hangar_carousel_classic_1.0.31.wotmod` aus dem [Release 1.0.31](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/tag/v1.0.31).
3. Öffne den zum Client passenden Ordner `mods\<Clientversion>\` im WoT-Installationsordner.
4. Kopiere die HCC-`.wotmod`-Datei in diesen Ordner.
5. Stelle sicher, dass dort auch eine passende `net.openwg.gameface_*.wotmod`-Datei vorhanden ist. Bei WoT 2.4.2.1 ist GameFace 1.2.2 oder neuer erforderlich. Beziehe GameFace aus den OpenWG-Releases und prüfe, dass die Version für deinen WoT-Client geeignet ist.
6. Starte das Spiel und kontrolliere das native Carousel-Filterfenster.

Ein mögliches Ergebnis:

```text
World_of_Tanks_EU\mods\2.4.2.1\
├─ mod_hangar_carousel_classic_1.0.31.wotmod
└─ net.openwg\
   └─ net.openwg.gameface_1.2.2.wotmod
```

Lege keine zweite, ältere HCC-Version parallel zur neuen Version ab. Entferne vor dem Update alte `mod_hangar_carousel_classic*.wotmod`-Dateien aus dem Versionsordner, damit nicht mehrere Versionen gleichzeitig geladen werden.

## Optional: Installation mit dem PowerShell-Skript

Im Projekt liegt ein Installationsskript für die **HCC-WOTMOD-Datei**. Es ermittelt die Clientversion aus `version.xml`, legt den passenden `mods\<Clientversion>`-Ordner an, sichert vorhandene versionierte HCC-Pakete und installiert die angegebene Datei. Eine vorhandene Konfiguration bleibt standardmäßig erhalten. Das Skript installiert **OpenWG GameFace nicht**; die Abhängigkeit musst du vorher selbst installieren oder das Full Package verwenden.

Öffne PowerShell im Projektordner und führe zum Beispiel aus:

```powershell
.\tools\install.ps1 `
  -GameRoot "G:\Games\World_of_Tanks_EU" `
  -PackagePath ".\dist\mod_hangar_carousel_classic_1.0.31.wotmod"
```

Passe `-GameRoot` und `-PackagePath` an deine tatsächlichen Pfade an. Das Skript benötigt eine gültige `version.xml` im GameRoot und meldet eine Warnung, falls es GameFace im Client-Modsordner nicht findet. Mit `-ForceConfig` wird die Konfiguration neu angelegt; eine vorhandene Konfiguration wird dabei vom Skript gesichert.

## Mod Menu und Einstellungsdialog (optional)

HCC funktioniert auch ohne Aslain's Mod Menu und ModsSettingsBridge. Ohne diese Zusatzkomponenten kannst du die Filter direkt im nativen Carousel-Filterfenster verwenden. Mit kompatibler ModsSettingsAPI-Integration steht zusätzlich ein HCC-Einstellungsbereich zur Verfügung, unter anderem für Statistikfelder, Filter, Sortierregeln und Zeilenanzahl. Mod Menu und ModsSettingsBridge sind nicht Teil des HCC-Full-Packages.

## Nach der Installation

- Starte den Client neu, wenn er während der Installation geöffnet war.
- Öffne den Hangar und anschließend das native Filterfenster am Fahrzeug-Carousel.
- Die HCC-Filter lassen sich dort einzeln ein- und ausschalten. Mehrere aktive HCC-Filter werden gemeinsam angewendet.
- Falls kein HCC-Einstellungsdialog vorhanden ist, die nativen HCC-Filter aber sichtbar sind, ist HCC trotzdem installiert und nutzbar. Der zusätzliche Dialog ist optional.

## Fehlerbehebung

### Es erscheinen keine HCC-Steuerelemente

1. Prüfe, ob sowohl die HCC-WOTMOD als auch `net.openwg.gameface_*.wotmod` im Modsordner derselben Clientversion liegen.
2. Prüfe, ob du ein HCC-Release verwendest, das zu deiner WoT-Clientversion passt. Release 1.0.31 zielt auf 2.4.2.1.
3. Entferne doppelte oder ältere HCC-WOTMOD-Dateien.
4. Starte das Spiel nach Änderungen am Modsordner vollständig neu.
5. Wenn das Problem bleibt, prüfe die WoT-Clientlogs auf Einträge mit `mod_hangar_carousel_classic` oder `net.openwg.gameface`.

### HCC-Filter sind da, aber der Einstellungsdialog fehlt

Das ist ohne Mod Menu und ModsSettingsBridge erwartetes Verhalten. Die Filter im nativen Carousel-Filterfenster benötigen diesen Dialog nicht. Installiere oder aktualisiere die Zusatzkomponenten nur, wenn du den separaten Einstellungsdialog verwenden möchtest.

### Konfiguration oder Filterauswahl bleibt nicht erhalten

Unter Windows speichert HCC seine Einstellungen standardmäßig unter:

```text
%APPDATA%\Wargaming.net\WorldOfTanks\mods\mod_hangar_carousel_classic\
```

`config.json` enthält die Mod-Konfiguration; `runtime.json` speichert unter anderem die aktiven Filter und die Carousel-Zeilenwahl. Lösche diese Dateien nicht als ersten Fehlerbehebungsschritt. Sichere sie zuerst, wenn du sie manuell bearbeiten oder zurücksetzen möchtest.

## Update oder Deinstallation

### Update

1. Beende das Spiel.
2. Entferne alte HCC-`.wotmod`-Dateien aus `mods\<Clientversion>\`.
3. Installiere das neue, zur Clientversion passende Release.
4. Lass die HCC-Konfiguration im Preferences-Ordner bestehen, wenn du deine Einstellungen behalten möchtest.
5. Starte das Spiel neu.

Bei einer Full-Package-Installation aktualisierst du HCC und GameFace gemeinsam. Bei einer Einzelinstallation prüfst du separat, ob die installierte GameFace-Version weiterhin die Mindestanforderung des neuen HCC-Releases erfüllt.

### Deinstallation

1. Beende das Spiel.
2. Lösche die HCC-Datei `mod_hangar_carousel_classic*.wotmod` aus dem verwendeten `mods\<Clientversion>\`-Ordner.
3. Lösche `net.openwg.gameface_*.wotmod` nur dann, wenn keine andere installierte Mod davon abhängt.
4. Wenn auch alle HCC-Einstellungen entfernt werden sollen, sichere oder lösche anschließend den HCC-Konfigurationsordner im Preferences-Verzeichnis.

## Nützliche Links

- [Release 1.0.31 und Downloads](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/tag/v1.0.31)
- [Alle HCC-Releases](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases)
- [Technische Details zu HCC](./TECHNICAL_DETAILS.md)