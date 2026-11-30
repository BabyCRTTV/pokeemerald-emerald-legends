# Porymap for Emerald Legends

This portable Windows x64 build uses Porymap 6.3.1 with its standard map tools and shortcuts. [Upstream Porymap](https://github.com/huderlem/porymap/tree/6.3.1)

## Open, edit, and share

1. Extract the ZIP and run `Porymap-Legends.exe`.
2. Choose **File → Open Latest Emerald Legends**. This needs Git for Windows. On first use it opens the latest `master` source in an editable checkout. You can also use **File → Open Project** with your existing checkout.
3. Make your changes and choose **File → Upload Changes to GitHub**. This saves in-editor map and tileset edits and pushes map source files to a `porymap-edits/` branch. GitHub may open a browser to sign you in the first time. Set your Git author name and email if Git prompts for an identity.
4. Copy the branch link into ChatGPT when you want help incorporating those edits. **Open Latest Emerald Legends** will load the uploaded version on your next visit. Use **File → Open Latest Official Source** when you want the newest official checkout.

When closing with edits, choose **Save and Close**, **Close Without Saving**, or **Upload Changes to GitHub**. The upload action keeps your current branch and Git staging intact. The editor uses the project’s current source files and does not publish ROMs, saves, or personal Porymap configuration.

## Game and editor updates

- **File → Create Latest Playable ROM** downloads the published game patch and applies it locally. Choose your clean Pokémon Emerald (USA, Europe) `.gba` the first time. Select a destination for the new ROM, then open it in your emulator.
- **Help → Check for Porymap Legends Updates** checks the editor release feed. Select **Install Update** when offered. The editor verifies the download, installs a versioned copy, and opens it after the usual close prompt.

Johto terrain joins use the project's stored connection projections. Resizing a projected destination or editing its connected edge can also require updating `data/layouts/legends_johto_seams/` before building the game.

## Build from source

The included source starts at Porymap 6.3.1, commit `139eda92b3b06a5fd675a9825a07ac62e98c1566`. The Windows build uses MinGW and Qt 6.8.3 with QML and Charts. From a Qt command prompt with MinGW on `PATH`, run the following commands in the extracted source folder.

```powershell
qmake -config release porymap.pro
mingw32-make -j4
windeployqt --release .\release\porymap.exe
```

Runtime source links are in `Source/Runtime-Sources.md`. `SHA256SUMS.txt` identifies the bundled files.
