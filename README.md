# Hangar Carousel Classic (World of Tanks Mod)

Classic-style hangar carousel for World of Tanks 2.x with native Gameface integration, advanced sorting, and card stats overlays.

## Quick Facts

- Latest release: [v1.0.34](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/tag/v1.0.34) (WoT 2.4.2.2)
- Changes: [v1.0.34 update notes](docs/RELEASE_NOTES_1.0.34.md)
- Full release notes: [GitHub Releases](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases)
- Mod ID: hangar.carousel.classic
- Build target: WoT 2.4.2.2
- OpenWG GameFace 1.2.2 is included in the fullpack and required when installing the standalone WOTMOD.

## Key Features

- Carousel rows: manual 1-4 and auto mode.
- Frontline (Epic Battles) hangar support through the shared native carousel components, including HCC filtering/sorting on Frontline's vehicle list and its separate three- and four-row layout patch.
- Vehicle card stats: battles, win rate, average damage, alpha damage, mastery, marks on gun.
- Since version 1.0.33, vehicle card statistic labels can be switched between text and icons in the optional Modsettings dialog.
- Version 1.0.34 adds the text/icon switch to the native carousel filter panel and lets you customize the selected-card border color in either interface.
- Vanilla filters include bonus, favorite, elite, premium, and rented/temporary vehicles. HCC provides more-credits, incomplete-field-modifications, non-elite, not-ready, marks-incomplete, and crew-not-fully-trained filters. Active filters are combined with AND logic and immediately applied to the carousel.
- Filtering, sorting, and card statistics can be enabled independently. The HCC panel and ModsSettingsAPI share the sorting hierarchy; the first activated or listed criterion has highest priority.
- Advanced hierarchical sorting with optional reverse per criterion.
- Nation/type priority layers for deterministic grouping. With no custom order, HCC uses the default WoT order; custom entries come first and unlisted entries follow the default.

## How to Install (using .wotmod only)

- See the complete [installation guide](docs/INSTALLATION.md).
- Download [v1.0.33](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/tag/v1.0.33) for WoT 2.4.2.2. Remove older HCC WOTMOD files before installing.
- Copy the `.wotmod` file into your World of Tanks client's mods directory. 
For instance, you might place it in a path like `G:/Games/World_of_Tanks_EU/mods/2.4.2.2/`.
- The standalone WOTMOD requires `net.openwg.gameface_1.2.2.wotmod` or newer in the same client mods folder. The full package already includes GameFace 1.2.2.
- Launch the game. Use the native carousel filter popover to toggle vehicle filters.
- OpenWG GameFace is required for the carousel interface. Aslain's Mod Menu is optional and provides a separate HCC settings dialog with additional controls not found in the native carousel filter panel:
  - Enable or disable HCC, HCC filtering, sorting, and card statistics individually.
  - Choose the displayed statistics and their minimum battle count.
  - Set custom nation and vehicle-type order, and enter sorting criteria with individual ascending or descending directions.
  - Hide the buy-vehicle, buy-slot, and restore-vehicle cards.

  Without the dialog, these options can also be changed manually in the HCC configuration file while the game is closed. The native panel still provides individual filters, sorting controls, and carousel row selection. See the [installation guide](docs/INSTALLATION.md#mod-menu-and-settings-dialog-optional) for details.

- Aslain's Mod Menu and ModsSettingsBridge are optional and are not included in the full package. If you want to use the in-game settings menu, install them separately via [Aslain's WoT ModPack](https://aslain.com/index.php?/topic/13-download-%E2%98%85-world-of-tanks-%E2%98%85-modpack/).

## Full Package Installation

- The [v1.0.33 full package](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/download/v1.0.33/hangar_carousel_classic_1.0.33_full.zip) includes the carousel mod and GameFace 1.2.2 inside `mods/2.4.2.2/`. Extract it into the World of Tanks installation directory.
- Aslain's Mod Menu and ModsSettingsBridge are intentionally omitted; get or update them separately via [Aslain's WoT ModPack](https://aslain.com/index.php?/topic/13-download-%E2%98%85-world-of-tanks-%E2%98%85-modpack/).

## Build Locally

```powershell
./tools/build.ps1
./tools/validate.ps1 -PackagePath ./dist/mod_hangar_carousel_classic_1.0.34.wotmod
./tools/install.ps1 -GameRoot C:/Path/To/World_of_Tanks_EU -PackagePath ./dist/mod_hangar_carousel_classic_1.0.34.wotmod
```

## Documentation

- Detailed feature/config/build docs: [docs/TECHNICAL_DETAILS.md](docs/TECHNICAL_DETAILS.md)
- Release details: [docs/RELEASE_NOTES_1.0.34.md](docs/RELEASE_NOTES_1.0.34.md)
- Security summary: [EXECUTIVE_SUMMARY.md](EXECUTIVE_SUMMARY.md)
- Security audit: [SECURITY_AUDIT_REPORT.md](SECURITY_AUDIT_REPORT.md)

## Quick Links

- Releases overview: [GitHub Releases](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases)
- Standalone package: [mod_hangar_carousel_classic_1.0.33.wotmod](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/download/v1.0.33/mod_hangar_carousel_classic_1.0.33.wotmod)
- Full package: [hangar_carousel_classic_1.0.33_full.zip](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/download/v1.0.33/hangar_carousel_classic_1.0.33_full.zip)
- Full technical docs: [docs/TECHNICAL_DETAILS.md](docs/TECHNICAL_DETAILS.md)
- Main mod source: [res/scripts/client/gui/mods/mod_hangar_carousel_classic.py](res/scripts/client/gui/mods/mod_hangar_carousel_classic.py)
- Frontend assets: [res/gui/gameface/mods/hcc/hangar_carousel_classic](res/gui/gameface/mods/hcc/hangar_carousel_classic)
- Build script: [tools/build.ps1](tools/build.ps1)
- Validate script: [tools/validate.ps1](tools/validate.ps1)
- Install script: [tools/install.ps1](tools/install.ps1)
- Default config: [config/default.json](config/default.json)
- Package metadata: [meta.xml](meta.xml)

## Changelog Policy

- Full per-release details are published on [GitHub Releases](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases).

## Credits

- Original concept: [RCooLeR / WoT-Hangar-carousel-plus](https://github.com/RCooLeR/WoT-Hangar-carousel-plus)

## Disclaimer

This is a third-party mod for World of Tanks. Use at your own responsibility and keep backups of your config and installed mods.
