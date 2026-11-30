# Porymap for Emerald Legends

This portable Windows x64 build uses Porymap 6.3.1 with its standard map tools and shortcuts. [Upstream Porymap](https://github.com/huderlem/porymap/tree/6.3.1)

## Open, edit, and share

1. Extract the ZIP and run `Porymap-Legends.exe`.
2. Choose **File → Open Latest Emerald Legends**. This needs Git for Windows and opens the latest main project in an editable checkout. You can also use **File → Open Project** with an existing checkout.
3. Make your changes and choose **File → Upload Changes to GitHub**. Porymap saves your edits, combines them with the current project, advances the game's version, and uploads to the main Emerald Legends repository. Use the GitHub account with write access. The first upload may ask you to sign in and configure your Git name and email.
4. **Open Latest Emerald Legends** and the next ChatGPT session working on the project can both load the updated source. GitHub runs the game's verification checks and publishes the new playable patch after they pass.

When closing with edits, choose **Save and Close**, **Close Without Saving**, or **Upload Changes to GitHub**. The editor uploads map source and release metadata while keeping your current checkout and Git staging available. If edits conflict, they stay saved in your local project and the upload dialog identifies the affected files.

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
