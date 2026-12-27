---
title: carrotray
createTime: 2026/12/27 15:00:00
permalink: /en/carrotray/
description: Check your weekly Codex quota, battery, network, and weather from the Mac menu bar. Take screenshots, capture video, and update the app in place.
sidebar: false
---

carrotray is a free macOS menu bar app. See how much of your weekly Codex quota and battery charge you have left at a glance. Open the menu to check network latency and the weather, switch accounts, or start a video capture.

<CarrotrayDownload />

<figure>
  <div class="carrotray-screenshots">
    <div class="carrotray-menu">
      <img class="no-view" src="../../notes/carrotray/menu-bar.png" width="186" height="22" alt="The menu bar showing the remaining weekly quota, battery level, network latency, and weather">
      <img src="../../notes/carrotray/menu.png" width="280" height="311" alt="The carrotray menu showing the quota reset time, charging power, network details, weather, and video capture shortcut">
    </div>
    <img src="../../notes/carrotray/account-usage.png" width="800" height="792" alt="Accounts and Usage showing the remaining five-hour and weekly Codex quotas and a bar chart of token usage over the past 30 days">
  </div>
  <figcaption>The menu bar and the Accounts and Usage window with sample data</figcaption>
</figure>

## Install carrotray

1. Make sure your Mac has Apple silicon and runs macOS 14 or later. Download the DMG and verify its SHA-256 checksum. Open it and drag carrotray to Applications.
2. Open carrotray from Applications. This build is signed with a local certificate and **has not been notarized by Apple**. If macOS cannot verify the developer, check that you trust the source and that the checksum matches. Then follow [Apple’s instructions](https://support.apple.com/en-us/102445) to choose **Open Anyway** under **System Settings → Privacy & Security** for this app.
3. Click the numbers in the menu bar to open the menu. To start carrotray at login, add it under **System Settings → General → Login Items**.

## Menu bar features

| Feature | How to use it |
| --- | --- |
| Codex quota | Click your weekly quota to open Accounts and Usage. Check reset times and token usage or manage account settings. To check your subscription, sign in to a compatible version of Codex on your Mac. |
| Battery | Check the battery level, charging or discharging status, net battery power, and power adapter output. |
| Network and weather | Check your public IP address, internet provider, latency to Google, and local weather. Click the weather section to set your QWeather API host and key. |
| Screenshots | Press `⌘ + ⌃ + A` and select an area to copy it to the clipboard. Press Esc to cancel. |
| Video capture | Select a capture device to preview video, take a snapshot, or record an MP4 without audio. You can also receive a stream of QR codes from Windows to reconstruct a file in Downloads. |

## Updates and permissions

- **Upgrading from an older version.** The app identifier changed in version 2.1.3. If you installed version 2.1.2 or earlier from this site, quit the old app and replace it in Applications with the download above. On first launch, check your accounts, weather settings, and capture device. Grant permissions again when prompted.
- **Automatic update checks.** Builds with the new identifier check for updates daily and whenever you open About from the menu bar. Once you confirm an update, carrotray verifies its signature. It waits for video recording and saving, file transfers, or account changes to finish before restarting.
- **System permissions.** Screenshots require screen recording access, video capture requires camera access, and weather requires location access. The app requests each permission when needed. It can send a local notification when a file transfer finishes.
- **Network access.** The app periodically contacts IP.SB and Google to check connectivity. Once you configure the weather service and grant location access, the app sends your latitude and longitude to QWeather rounded to two decimal places. Your weather API key stays in your Mac’s Keychain.
- **Account data.** Switching profiles changes local Codex configuration or authentication files. To check a third-party API balance, the app sends the corresponding API key to the provider you configured. Keep configuration files that contain keys private.

For help, [contact support](/en/support/).
