---
title: carrotray
createTime: 2026/12/27 15:00:00
permalink: /carrotray/
description: 在 Mac 菜单栏查看 Codex 每周额度、电池、网络和天气，支持快捷截图、视频采集和应用内更新。
sidebar: false
---

carrotray 是一款免费的 macOS 菜单栏工具。抬头就能看到 Codex 每周剩余额度和 Mac 电量。点开菜单，还可以看网络延迟与天气，切换账户或打开视频采集窗口。

<CarrotrayDownload />

<figure>
  <div class="carrotray-screenshots">
    <div class="carrotray-menu">
      <img class="no-view" src="./carrotray/menu-bar.png" width="186" height="22" alt="carrotray 在菜单栏显示每周剩余额度、电量、网络延迟和天气">
      <img src="./carrotray/menu.png" width="280" height="311" alt="展开的 carrotray 菜单，显示额度重置时间、充电功率、网络详情、天气和视频采集入口">
    </div>
    <img src="./carrotray/account-usage.png" width="800" height="792" alt="账户与用量窗口，显示 Codex 的 5 小时和每周剩余额度，以及近 30 天的 Token 用量柱状图">
  </div>
  <figcaption>菜单栏与「账户与用量」窗口（示例数据）</figcaption>
</figure>

## 首次安装

1. 确认 Mac 使用 Apple 芯片，系统为 macOS 14 或更高版本。下载后核对文件的 SHA-256，打开 DMG，将 carrotray 拖到「应用程序」。
2. 从「应用程序」启动。此版本使用本地证书签名，**未经 Apple 公证**。如系统提示无法验证开发者，请确认来源可信且校验值相符，再按 [Apple 的说明](https://support.apple.com/zh-cn/102445) 在「系统设置 → 隐私与安全性」中为此应用选择「仍要打开」。
3. 点击菜单栏中的状态数字展开菜单。需要开机启动时，可以在「系统设置 → 通用 → 登录项」中添加 carrotray。

## 菜单栏功能

| 功能 | 使用方法 |
| --- | --- |
| Codex 额度 | 点击每周额度打开「账户与用量」，查看额度重置时间、Token 用量和账户配置。订阅查询需要本机已登录的兼容 Codex。 |
| 电池 | 查看电量、充放电状态、电池净功率和适配器功率。 |
| 网络和天气 | 查看公网 IP、运营商、Google 延迟与本地天气。点击天气区域配置和风天气 API Host 和密钥。 |
| 区域截图 | 按 `⌘ + ⌃ + A` 框选区域并复制到剪贴板，按 Esc 取消。 |
| 视频采集 | 选择采集设备，预览、截图或录制无声 MP4。也可以接收 Windows 端播放的二维码码流，将文件还原到下载目录。 |

## 更新与权限

- **旧版升级**　从 2.1.3 起，carrotray 使用新的应用标识。如果你安装的是官网 2.1.2 或更早版本，请退出旧版，从本页下载并替换「应用程序」中的 carrotray。首次打开后，请确认账户、天气配置和采集设备，按系统提示重新授权。
- **在线更新**　使用新标识的版本每天检查一次更新。打开菜单栏的「关于」也会检查更新。确认安装后，程序会验证签名，并等待视频录制和保存、码流接收或账户切换结束后再重启。
- **系统权限**　截图、视频采集和天气分别按需请求屏幕录制、相机和定位权限。文件接收完成时可发送本机通知。
- **网络访问**　应用定期访问 IP.SB 和 Google 检查网络状态。配置天气并允许定位后，会把保留两位小数的经纬度发送给和风天气。天气密钥保存在本机钥匙串。
- **账户数据**　切换配置会修改本机 Codex 配置或认证文件。第三方 API 余额查询会使用对应密钥请求所配置的服务商。请勿分享包含密钥的配置文件。

如有问题，可以通过[支持页面](/support/)联系我们。
