# Hangar Carousel Classic – Technical Details

This document describes the architecture, features, configuration, and packaging of **Hangar Carousel Classic (HCC) 1.0.34**, targeting WoT 2.4.2.2. It complements the [installation guide](./INSTALLATION.md).

## Overview

HCC provides an enhanced classic-style experience for the native WoT vehicle carousel. It is not a separate hangar interface: Python mod code, GameFace JavaScript/CSS, and targeted changes to native GameFace resources work together while the client continues to provide the carousel and vehicle data.

HCC uses `hangar.carousel.classic` as its metadata mod ID. The Python mod and its settings integration also use the internal identifiers `mod_hangar_carousel_classic` and `mod_hangar.carousel.classic`.

## Components and runtime

- **Python mod:** `res/scripts/client/gui/mods/mod_hangar_carousel_classic.py` is compiled to Python 2.7 bytecode (`.pyc`) for the WoT client and included in the WOTMOD package. It manages configuration, runtime state, vehicle filters, sorting data, statistics, and client integrations.
- **GameFace interface:** `res/gui/gameface/mods/hcc/hangar_carousel_classic/` contains the JavaScript and CSS for filter, sorting, and row controls, as well as vehicle card and tooltip displays.
- **Native carousel and tooltip patches:** The build process makes targeted changes to the appropriate native GameFace bundles and styles. This integrates HCC data and controls into the existing client flow; HCC does not create a separate carousel beside the native one.
- **OpenWG GameFace:** This external runtime dependency is required to inject or load the GameFace interface. It is included in the Full Package but not in the standalone HCC WOTMOD file.

Among other checks, the package validator verifies required package files, the Python 2.7 bytecode magic, native carousel bundles, tooltip resources, and selected GameFace compatibility requirements.

## Features

### Filters

HCC filters appear in the native carousel filter panel. HCC-specific filters include:

| Filter | Description |
| --- | --- |
| More credits | Premium vehicles that earn more credits and are not special or Epic Battles-only vehicles |
| Field modifications incomplete | Tier VI and higher vehicles whose field modifications are not complete |
| Non-elite tanks | Vehicles that do not have elite status |
| Broken / crew incomplete | Vehicles that are broken, have an incomplete crew, or do not have a full ammunition load |
| Marks incomplete | Tier V and higher vehicles with fewer than three Marks of Excellence |
| Crew not fully trained | Vehicles whose currently assigned crew is not fully trained for the vehicle according to the client state |

Standard WoT filters such as premium, elite, rented/temporary, daily bonus, and Battle Pass points remain client features; HCC does not replace them. Multiple active HCC filters are combined using **AND** logic: a vehicle must match every active HCC filter. “All vehicles” clears the active HCC filter selection; normal client filters are unaffected.

Filter state and selection are saved in runtime state. Filter changes immediately refresh the vehicle list and are synchronized with the optional ModsSettingsAPI integration when it is available.

### Sorting

HCC supports hierarchical sorting: the first criterion is the primary key, and subsequent criteria break ties. Prefix a criterion with `-` to reverse its sort order, for example `-averageDamage`.

The shipped default configuration offers criteria including:

- nation, vehicle type, and tier
- maximum battle tier and premium status
- battles, win rate, Mastery Badge, and average damage
- Marks of Excellence and Battle Pass points

The Python code also supports alpha damage and “last played.” The criteria available in the interface are determined by `sorting.available_criteria` in the configuration.

Custom priority orders can be specified for nations and vehicle types. Listed entries are sorted first in the specified order; unlisted entries follow the corresponding WoT default order. If no custom order is set, HCC uses the client's default order.

The sorting buttons in the HCC panel build a hierarchy in activation order, with the first criterion taking priority. The optional settings dialog displays and edits the same hierarchy.

### Carousel rows

You can select one to four rows manually. In automatic mode, the row count is based on the number of vehicles remaining after filtering:

| Vehicles shown | Rows |
| ---: | ---: |
| Up to 8 | 1 |
| 9 to 16 | 2 |
| 17 to 24 | 3 |
| More than 24 | 4 |

Automatic mode uses the final vehicle list after filtering. The selected mode or manual row count is synchronized between the panel and the optional settings dialog; automatic adjustments do not change the selected mode. No client restart is required.

The release package includes changes for the standard hangar carousel, Comp 7, Frontline, and the vehicle tooltip. The project description explicitly states that HCC filtering and sorting are supported for the Frontline vehicle list; the Comp 7 changes extend carousel row support. Support for individual game modes may change with the client. Use a release that matches your client.

### Vehicle cards and tooltips

Vehicle cards can display these statistics:

- battles
- win rate
- average damage
- alpha damage
- Mastery Badge
- Marks of Excellence

Statistics can be enabled or disabled globally. A minimum battle count controls which vehicles receive a statistics overlay, and the displayed fields can be selected. The tooltip extension is integrated into the native vehicle tooltip.

The native carousel filter panel and the optional ModsSettingsAPI dialog can show statistic labels as text or icons. Battles, win rate, average damage, and Marks of Excellence use the shipped PNG icons; alpha damage and mastery use inline SVG icons.

The native panel offers presets, RGB sliders and hexadecimal entry for a custom selected-card border color; changes apply immediately. Default restores the native border. The option is disabled by default. In Aslain's Mod Menu 2.1.06 or newer, Default resets the picker and disables the custom border; apply the settings to restore the native client border.

### Action cards

HCC can optionally hide the native action cards at the end of the carousel for buying a vehicle, buying a garage slot, and restoring a vehicle. These options only affect the visibility of those cells.

## Settings and saved data

### Optional settings dialog

When a supported ModsSettingsAPI integration is available, HCC registers an additional settings section. It can configure options including mod activation, filters, sorting, priority orders, card statistics, action cards, and carousel rows. HCC looks for the API through modules provided by the mod ecosystem and retries registration after a delay if the API is not yet available.

Without this API, the native HCC filter panel remains usable, but it does not expose every dialog option. The dialog additionally controls overall HCC, filtering, sorting and statistics activation; individual statistics and their minimum battle count; custom nation and vehicle-type priorities; and action-card visibility. It also permits per-criterion sorting directions. These settings can alternatively be edited in the configuration while the game is closed.

### Configuration files

On Windows, files are stored by default under:

```text
%APPDATA%\Wargaming.net\WorldOfTanks\mods\mod_hangar_carousel_classic\
```

- `config.json`: persistent mod settings, including activation, filter options, card statistics, sorting hierarchy, and action cards.
- `runtime.json`: runtime state, including active filters, row mode/count, and “last played” data.

If needed, the mod reads older configuration files from `mods\configs\hangar_carousel_classic\` and writes future changes to the current preferences path. Configurations are merged with the available defaults, and older sorting formats are migrated.

`config/default.json` in the source project is the template for a new installation; it is not where a running installation stores its settings. Make manual changes to the runtime configuration only while the game is closed, and back up the files first.

## Package format and installation options

- **Standalone WOTMOD:** contains HCC and its mod resources, but not OpenWG GameFace. Install GameFace separately and use a version compatible with the WoT client.
- **Full Package ZIP:** contains the HCC WOTMOD and OpenWG GameFace in an extractable `mods\<client-version>\` structure. It does not include Aslain's Mod Menu or ModsSettingsBridge.

The `tools/install.ps1` installer reads the client version from `version.xml`, installs the specified WOTMOD in the matching mods folder, and handles an existing HCC configuration conservatively. It does not install GameFace. The Full Package build places GameFace in the `net.openwg` subfolder inside the client mods folder.

## Local build and validation

Run the build with `tools/build.ps1`. It requires a suitable WoT client with the native resource packages used as the basis for patching, as well as Python 2.7 for compiling and packaging the mod. The build:

1. reads the release version from `meta.xml`,
2. locates the target client's native carousel, game-mode, and tooltip bundles,
3. compiles the Python mod with Python 2.7,
4. creates versioned and unversioned WOTMOD packages,
5. validates package contents with `tools/validate.ps1`,
6. creates the Full Package if a compatible GameFace dependency is available.

Example local build, validation, and explicit installation of the generated WOTMOD package:

```powershell
.\tools\build.ps1
.\tools\validate.ps1 -PackagePath .\dist\mod_hangar_carousel_classic_1.0.34.wotmod
.\tools\install.ps1 `
  -GameRoot "C:\Path\To\World_of_Tanks_EU" `
  -PackagePath ".\dist\mod_hangar_carousel_classic_1.0.34.wotmod"
```
Note: You need to change the GameRoot to the path used on your machine, like `C:\World_of_Tanks_EU` or wherever your game is installed.

Alternatively, pass `-Install` to install directly after a successful build. The build patchers modify client resources in the generated package; they are not general-purpose tools for arbitrary WoT client versions. Use a release that targets your client version.

## Diagnostics and limitations

- HCC logs under the logger name `HangarCarouselClassic`; messages are also prefixed with `[mod_hangar_carousel_classic]`. When troubleshooting, search the client logs for these identifiers and `net.openwg.gameface`.
- If GameFace is unavailable, the Python mod cannot inject the interface. Check the dependency installation and version first.
- Native GameFace bundles change with WoT updates. A package for one client version is not automatically compatible with later releases. Use a matching HCC release rather than copying package files from an older release into a newer client.
- This document describes the behavior of the source currently in the repository; it does not replace testing in a running client. Visibility and operation in the hangar also depend on the client version, game mode, and installed dependencies.

## Relevant project files

- Python mod: [`res/scripts/client/gui/mods/mod_hangar_carousel_classic.py`](../res/scripts/client/gui/mods/mod_hangar_carousel_classic.py)
- GameFace interface: [`res/gui/gameface/mods/hcc/hangar_carousel_classic/`](../res/gui/gameface/mods/hcc/hangar_carousel_classic/)
- Default configuration: [`config/default.json`](../config/default.json)
- Package metadata: [`meta.xml`](../meta.xml)
- Build: [`tools/build.ps1`](../tools/build.ps1)
- Package validation: [`tools/validate.ps1`](../tools/validate.ps1)
- Installer: [`tools/install.ps1`](../tools/install.ps1)
- Current source changes: [`RELEASE_NOTES_1.0.34.md`](./RELEASE_NOTES_1.0.34.md)
- Previous published release: [`RELEASE_NOTES_1.0.33.md`](./RELEASE_NOTES_1.0.33.md)
