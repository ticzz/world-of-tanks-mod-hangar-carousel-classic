# Hangar Carousel Classic – Installation Guide

This guide explains how to install **Hangar Carousel Classic (HCC) 1.0.31** for World of Tanks. If you are unsure which option to choose, use the **Full Package**.

### Requirements

- A World of Tanks client which version is supported by the HCC package you downloaded. **Release 1.0.31 targets WoT 2.4.2.1.** A package built for another client version is not automatically compatible.
- **OpenWG GameFace** is required for the HCC interface. For the standalone mod installation, download [Gameface](https://gitlab.com/openwg/wot.gameface/-/releases) from OpenWG and install it separately.
- Aslain's Mod Menu and ModsSettingsBridge are **optional**. They are only needed for the additional settings dialog, not for HCC filters in the native carousel filter panel.

Download the files from the [latest releases](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/latest). Browse all versions on [GitHub Releases](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases).

### Quick installation Guide

1. Download `hangar_carousel_classic_1.0.xx_full.zip` from the [latest releases](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/latest).
2. Exit World of Tanks and extract the ZIP contents into the WoT installation folder that contains `WorldOfTanks.exe`.
3. Start the game and open the native vehicle carousel filter panel in the hangar.

The Full Package includes HCC and OpenWG GameFace. Release 1.0.31 targets WoT 2.4.2.1; make sure the package matches your client version. For detailed step by step guide, standalone installation, troubleshooting, and update or uninstall instructions, see the sections below.

 
## Full detailed installation Guide

- ### Option A: Full Package (recommended)

The Full Package is a ZIP archive. It already contains HCC and OpenWG GameFace in the directory structure expected by the game.

1. Exit World of Tanks completely.
2. Download `hangar_carousel_classic_1.0.31_full.zip` from the [release](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/tag/v1.0.31).
3. Open the WoT client installation directory. This is the folder containing files such as `WorldOfTanks.exe` and `version.xml`.
4. Extract the **contents** of the ZIP directly into this WoT root folder. Allow Windows to merge folders if prompted.
5. Check that the files are under `mods\<client-version>\`. For the target of release 1.0.31, the structure should look like this:

   ```text
   World_of_Tanks_EU\
   └─ mods\
      └─ 2.4.2.1\
         ├─ mod_hangar_carousel_classic_1.0.31.wotmod
         └─ net.openwg\
            └─ net.openwg.gameface_1.2.2.wotmod
   ```

   Use the version folder that matches your client and the release. If your client has a different version number, do not install this package into `2.4.2.1`; obtain an HCC package built for your client instead.
6. Launch the game and open the native vehicle carousel filter panel in the hangar. The HCC filters and carousel controls should appear there.

**Important:** Do not extract the ZIP into an extra folder inside `mods`, and do not copy the ZIP archive itself into that folder. The archive's `mods\...` paths must be extracted into the WoT root directory.

- Aslain's Mod Menu and ModsSettingsBridge are optional and are not included in the full package. If you want to use the in-game settings menu, install them separately via [Aslain's WoT ModPack](https://aslain.com/index.php?/topic/13-download-%E2%98%85-world-of-tanks-%E2%98%85-modpack/).

NOTE: You can also install the Hangar Carousel Classic (including Gameface) by selecting the mod in Aslain´s ModPack Installer, so you are always informed and using the latest version!

- ### Option B: HCC WOTMOD only

Use this option if a compatible version of OpenWG GameFace is already installed.

1. Exit World of Tanks completely.
2. Download `mod_hangar_carousel_classic_1.0.31.wotmod` from the [1.0.31 release](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/tag/v1.0.31).
3. Open the `mods\<client-version>\` folder for your client inside the WoT installation directory.
4. Copy the HCC `.wotmod` file into that folder.
5. Make sure a compatible `net.openwg.gameface_*.wotmod` file is also installed there. WoT 2.4.2.1 requires GameFace 1.2.2 or newer. Download latest [GameFace](https://gitlab.com/openwg/wot.gameface/-/releases) from OpenWG releases and also place it in the `mods\2.4.2.1\` folder.
6. Launch the game and check the native carousel filter panel.

Example:

```text
World_of_Tanks_EU\mods\2.4.2.1\
├─ mod_hangar_carousel_classic_1.0.31.wotmod
└─ net.openwg\
   └─ net.openwg.gameface_1.2.2.wotmod
```
or
```text
World_of_Tanks_EU\mods\2.4.2.1\
├─ mod_hangar_carousel_classic_1.0.31.wotmod
└─ net.openwg.gameface_1.2.2.wotmod
```

Do not keep an older HCC version alongside the new one. Before updating, remove old `mod_hangar_carousel_classic*.wotmod` files from the version folder to prevent multiple versions from loading at the same time.

- ### Optional: Install with the PowerShell script

The project includes an installer for the **HCC WOTMOD file**. It reads the client version from `version.xml`, creates the matching `mods\<client-version>` folder, backs up existing versioned HCC packages, and installs the specified file. By default, it keeps an existing configuration. The script does **not** install OpenWG GameFace; install that dependency separately first, or use the Full Package.

Open PowerShell in the project directory and run, for example:

```powershell
.\tools\install.ps1 `
  -GameRoot "G:\Games\World_of_Tanks_EU" `
  -PackagePath ".\dist\mod_hangar_carousel_classic_1.0.31.wotmod"
```

Adjust `-GameRoot` and `-PackagePath` to your actual paths. The script requires a valid `version.xml` in `GameRoot` and warns if it cannot find GameFace in the client mods folder. With `-ForceConfig`, it creates a fresh configuration and backs up an existing one.

- ### Mod Menu and settings dialog (optional)

HCC works without Aslain's Mod Menu and ModsSettingsBridge. Without these add-ons, you can still use the filters directly in the native carousel filter panel. A compatible ModsSettingsAPI integration adds an HCC settings section with options for statistics fields, filters, sorting rules, and carousel row count. Mod Menu and ModsSettingsBridge are not included in the HCC Full Package.

- ### After installation

- Restart the client if it was open during installation.
- Open the hangar, then open the native filter panel on the vehicle carousel.
- Toggle HCC filters individually in that panel. Multiple active HCC filters are applied together.
- If the HCC settings dialog is missing but the native HCC filters are visible, HCC is installed and usable. The extra dialog is optional.

## Troubleshooting

- ### No HCC controls appear

1. Check that both the HCC WOTMOD and `net.openwg.gameface_*.wotmod` are in the mods folder for the same client version.
2. Check that the HCC release matches your WoT client version. Release 1.0.31 targets 2.4.2.1.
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

- [Release 1.0.31 and downloads](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases/tag/v1.0.31)
- [All HCC releases](https://github.com/ticzz/world-of-tanks-mod-hangar-carousel-classic/releases)
- [HCC technical details](./TECHNICAL_DETAILS.md)
