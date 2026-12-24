# Hangar Carousel Classic – Installation Guide

This guide covers **Hangar Carousel Classic (HCC) 1.0.33** for WoT 2.4.2.2. If unsure, use the Full Package.

### Requirements

- A World of Tanks client matching the package. **Releases 1.0.32 and 1.0.33 target WoT 2.4.2.2; release 1.0.31 targets 2.4.2.1.** Packages built for another client version are not automatically compatible.
- **OpenWG GameFace** is required for the HCC interface. For the standalone mod installation, download [Gameface](https://gitlab.com/openwg/wot.gameface/-/releases) from OpenWG and install it separately.
- Aslain's Mod Menu and ModsSettingsBridge are **optional**. They are only needed for the additional settings dialog, not for HCC filters in the native carousel filter panel.

Download the files from the [latest release](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/latest). Browse all versions on [GitHub Releases](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases).

### Quick installation Guide

1. Download `hangar_carousel_classic_1.0.33_full.zip` from the [release](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/tag/v1.0.33).
2. Exit World of Tanks and extract the ZIP contents into the WoT installation folder that contains `WorldOfTanks.exe`.
3. Start the game and open the native vehicle carousel filter panel in the hangar.

The Full Package of HCC also includes the required OpenWG GameFace module.

For detailed step by step guide, standalone installation, troubleshooting, and update or uninstall instructions, see the sections below.

## Full detailed installation Guide

- ### Option A: Full Package (recommended)

The Full Package is a ZIP archive. It already contains HCC and OpenWG GameFace in the directory structure expected by the game.

1. Exit World of Tanks completely.
2. Download `hangar_carousel_classic_1.0.33_full.zip` from the [release](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/tag/v1.0.33).
3. Open the WoT client installation directory. This is the folder containing files such as `WorldOfTanks.exe` and `version.xml`.
4. Extract the **contents** of the ZIP directly into this WoT root folder. Allow Windows to merge folders if prompted.
5. Check that the files are under `mods\<client-version>\`. The structure should look like this:

   ```text
   World_of_Tanks_EU\
   └─ mods\
      └─ 2.4.2.2\
         ├─ mod_hangar_carousel_classic_1.0.33.wotmod
         └─ net.openwg\
            └─ net.openwg.gameface_1.2.2.wotmod
   ```

   Release v1.0.33 matches WoT 2.4.2.2. Do not install v1.0.31 into this client; it targets 2.4.2.1.
6. Launch the game and open the native vehicle carousel filter panel in the hangar. The HCC filters and carousel controls should appear there.

**Important:** Do not extract the ZIP into an extra folder inside `mods`, and do not copy the ZIP archive itself into that folder. The archive's `mods\...` paths must be extracted into the WoT root directory.

- Aslain's Mod Menu and ModsSettingsBridge are optional and are not included in the full package. If you want to use the in-game settings menu, install them separately via [Aslain's WoT ModPack](https://aslain.com/index.php?/topic/13-download-%E2%98%85-world-of-tanks-%E2%98%85-modpack/).

NOTE: You can also install the Hangar Carousel Classic (including Gameface) by selecting the mod in Aslain´s ModPack Installer, so you are always informed and using the latest version!

- ### Option B: HCC WOTMOD only

Use this option if a compatible version of OpenWG GameFace is already installed.

1. Exit World of Tanks completely.
2. Download `mod_hangar_carousel_classic_1.0.33.wotmod` from the [release](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/tag/v1.0.33).
3. Open the `mods\<client-version>\` folder for your client inside the WoT installation directory.
4. Copy the HCC `.wotmod` file into that folder.
5. Make sure `net.openwg.gameface_*.wotmod` file is also installed there. Download latest [GameFace](https://gitlab.com/openwg/wot.gameface/-/releases) from OpenWG releases and also place it in the `mods\2.4.2.2\` folder.
6. Launch the game and check the native carousel filter panel.

Example:

```text
World_of_Tanks_EU\mods\2.4.2.2\
├─ mod_hangar_carousel_classic_1.0.33.wotmod
└─ net.openwg\
   └─ net.openwg.gameface_1.2.2.wotmod
```
or
```text
World_of_Tanks_EU\mods\2.4.2.2\
├─ mod_hangar_carousel_classic_1.0.33.wotmod
└─ net.openwg.gameface_1.2.2.wotmod
```

Do not keep an older HCC version alongside the new one. Before updating, remove old `mod_hangar_carousel_classic*.wotmod` files from the version folder to prevent multiple versions from loading at the same time.

- ### Optional: Install with the PowerShell script

The project includes an installer for the **HCC WOTMOD file**. It reads the client version from `version.xml`, creates the matching `mods\<client-version>` folder, backs up existing versioned HCC packages, and installs the specified file. By default, it keeps an existing configuration. The script does **not** install OpenWG GameFace; install that dependency separately first, or use the Full Package.

Open PowerShell in the project directory and run, for example:

```powershell
.\tools\install.ps1 `
  -GameRoot "C:\Path\To\World_of_Tanks_EU" `
  -PackagePath ".\dist\mod_hangar_carousel_classic_1.0.33.wotmod"
```

Adjust `-GameRoot` and `-PackagePath` to your actual paths. The script requires a valid `version.xml` in `GameRoot` and warns if it cannot find GameFace in the client mods folder. With `-ForceConfig`, it creates a fresh configuration and backs up an existing one.

- ### Mod Menu and settings dialog (optional)

HCC works without Aslain's Mod Menu and ModsSettingsBridge. The native carousel filter panel provides individual HCC filters, sorting controls, and carousel row selection. The separate settings dialog offers additional controls not available in that panel:

- Enable or disable HCC, filtering, sorting, and card statistics individually.
- Select statistic fields and the minimum battle count.
- Set custom nation and vehicle-type priorities and enter sorting criteria with individual directions.
- Hide the buy-vehicle, buy-slot, and restore-vehicle cards.

These settings can also be edited in HCC's configuration while the game is closed. Text/icon statistic labels and the selected-card border color are selectable in both the panel and the separate settings dialog.

Mod Menu and ModsSettingsBridge are not included in the HCC Full Package.

- ### After installation

- Restart the client if it was open during installation.
- Open the hangar, then open the native filter panel on the vehicle carousel.
- Toggle HCC filters individually in that panel. Multiple active HCC filters are applied together.
- If the HCC settings dialog is missing but the native HCC filters are visible, HCC is installed and usable. The extra dialog is optional.

## Troubleshooting

- ### No HCC controls appear

1. Check that both the HCC WOTMOD and `net.openwg.gameface_*.wotmod` are in the mods folder for the same client version.
2. Check that the HCC package matches your WoT client version. Releases 1.0.32 and 1.0.33 target 2.4.2.2; release 1.0.31 targets 2.4.2.1.
3. Remove duplicate or older HCC WOTMOD files.
4. Fully restart the game after changing files in the mods folder.
5. If the problem persists, search the WoT client logs for `mod_hangar_carousel_classic` or `net.openwg.gameface`.

- ### HCC filters are visible, but the settings dialog is missing

This is expected if Mod Menu and ModsSettingsBridge are not installed. The filters in the native carousel filter panel do not require that dialog. Install or update the add-ons only if you want to use the separate settings dialog.

- ### Configuration or filter selection is not being retained

On Windows, HCC stores its settings by default under:

```text
%APPDATA%\Wargaming.net\WorldOfTanks\mods\mod_hangar_carousel_classic\
```

`config.json` contains the mod configuration; `runtime.json` stores items such as active filters and the carousel row selection. Do not delete these files as a first troubleshooting step. Back them up before editing or resetting them manually.

## Updating or uninstalling

- ### Update

1. Exit the game.
2. Remove old HCC `.wotmod` files from `mods\<client-version>\`.
3. Install the new release that matches your client version.
4. Keep the HCC configuration in the preferences folder if you want to retain your settings.
5. Restart the game.

With a Full Package installation, update HCC and GameFace together. With a standalone installation, check separately that the installed GameFace version still meets the new HCC release's requirements.

- ### Uninstall

1. Exit the game.
2. Delete `mod_hangar_carousel_classic*.wotmod` from the `mods\<client-version>\` folder used by the client.
3. Delete `net.openwg.gameface_*.wotmod` only if no other installed mod depends on it.
4. To remove all HCC settings as well, back up or delete the HCC configuration folder in the preferences directory.

## Useful links

- [Release 1.0.33 and downloads](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/tag/v1.0.33)
- [Release notes: v1.0.33](./RELEASE_NOTES_1.0.33.md)
- [Published release 1.0.31 for WoT 2.4.2.1](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/tag/v1.0.31)
- [All HCC releases](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases)
- [HCC technical details](./TECHNICAL_DETAILS.md)
