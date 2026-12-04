"use strict";

async function showEditorRelease() {
  const download = document.getElementById("editor-download");
  const status = document.getElementById("editor-version");
  const ownerAndRepo = "BabyCRTTV/pokeemerald-emerald-legends";
  const archive = "Porymap-Emerald-Legends-Windows-x64.zip";
  try {
    const response = await fetch(`https://api.github.com/repos/${ownerAndRepo}/releases?per_page=100`, { cache: "no-store" });
    if (!response.ok) return;
    const releases = await response.json();
    const version = /^porymap-legends-v(\d{1,7}\.\d{1,7}\.\d{1,7})$/;
    const latest = releases.filter(release => !release.draft && !release.prerelease && version.test(release.tag_name))
      .filter(release => release.assets?.some(asset => asset.name === "windows-version.json"))
      .sort((a, b) => b.tag_name.localeCompare(a.tag_name, "en", { numeric: true }))[0];
    if (!latest) return;
    const url = `https://github.com/${ownerAndRepo}/releases/download/${latest.tag_name}/${archive}`;
    if (!latest.assets.some(asset => asset.browser_download_url === url)) return;
    download.href = url;
    status.textContent = `Version ${latest.tag_name.match(version)[1]} · Windows 10 or 11 · Portable ZIP`;
  } catch {
    // The release list remains available when the version feed cannot be reached.
  }
}

showEditorRelease();
