# `popeye-d-sailor.github.io` — Static Catalog, Advisory & Redirect Repository for WGOPilot™

This directory contains the ready-to-publish static files and GitHub Actions automation for **`https://popeye-d-sailor.github.io`**.

## 1. Repository Layout

| Path in `popeye-d-sailor.github.io` | Consumed By | Purpose | Update Mode |
| :--- | :--- | :--- | :--- |
| [`catalog/provider_status.json`](file:///c:/Users/sysmk/OneDrive/Code%20Projects/Command-Center/popeye-d-sailor.github.io/catalog/provider_status.json) | Web Cockpit (`catalogs.js`) & `rpcd` (`syncRemoteCatalogs`) | Per-provider service status (`active` / `advisory` / `unavailable`), supported protocols (`wireguard`, `openvpn`), gate modes, server groups, `notice_message`, `notice_url`, and comparison table metadata | **Manual Approval** (1-click edit on GitHub so transient API blips never trigger false outage banners) |
| [`catalog/provider_status.conf`](file:///c:/Users/sysmk/OneDrive/Code%20Projects/Command-Center/popeye-d-sailor.github.io/catalog/provider_status.conf) | 42-Column CLI (`helpers/referral_menu.sh`) | Key-value mirror of provider status notices and official announcement URLs for POSIX `/bin/sh` CLI menus | **Manual Approval** |
| [`catalog/app_catalog.conf`](file:///c:/Users/sysmk/OneDrive/Code%20Projects/Command-Center/popeye-d-sailor.github.io/catalog/app_catalog.conf) | Split-Tunneling (`helpers/domain_bypass.sh` & Web Cockpit) | Streaming, Free TV, Banking, AI, and Gaming CDN domain lists | **Automated Weekly** via GitHub Actions ([`.github/workflows/sync-catalogs.yml`](file:///c:/Users/sysmk/OneDrive/Code%20Projects/Command-Center/popeye-d-sailor.github.io/.github/workflows/sync-catalogs.yml)) |
| [`go/links.conf`](file:///c:/Users/sysmk/OneDrive/Code%20Projects/Command-Center/popeye-d-sailor.github.io/go/links.conf) | Web Cockpit & CLI Deal Menus (`helpers/referral_menu.sh`) | Short redirect URLs (`<= 41` columns for mobile SSH terminals) for VPN partner deals & recommended hardware | **Manual Approval** |
| [`scripts/update_catalogs.mjs`](file:///c:/Users/sysmk/OneDrive/Code%20Projects/Command-Center/popeye-d-sailor.github.io/scripts/update_catalogs.mjs) | GitHub Actions Runner | Validates JSON & domain regexes and probes public VPN provider APIs (opening a GitHub Issue alert for you if a provider changes an endpoint) | **Automated Weekly** |

---

## 2. How to Flip a Provider, Protocol, Gate Mode, or Server Group Advisory Flag

If a provider ever discontinues a service, retires a protocol (like Mullvad® retiring OpenVPN®), or changes a Server Specialty Group:

1. Open [`catalog/provider_status.json`](file:///c:/Users/sysmk/OneDrive/Code%20Projects/Command-Center/popeye-d-sailor.github.io/catalog/provider_status.json) in your `popeye-d-sailor.github.io` repository on GitHub.
2. Edit the provider entry:
   - **To show an informational service advisory banner + link** (while keeping the provider selectable):
     ```json
     "status": "advisory",
     "notice_title": "Provider Maintenance / API Change Notice",
     "notice_message": "Brief explanation of what changed and what to select instead.",
     "notice_url": "https://official-provider-announcement-link"
     ```
   - **To mark a provider unavailable for new selections** (displays `🚨 SERVICE UNAVAILABLE` with your message and link, while never disconnecting an already-running router tunnel):
     ```json
     "status": "unavailable",
     "notice_title": "Service Discontinued",
     "notice_message": "Reason the provider is no longer available.",
     "notice_url": "https://official-provider-announcement-link"
     ```
   - **To add a notice on a specific Server Group or Gate Mode**:
     ```json
     "group_notices": {
       "onion": {
         "reason": "Onion Over VPN servers are undergoing maintenance on this provider.",
         "url": "https://status.provider.com"
       }
     }
     ```
3. Commit the change to `popeye-d-sailor.github.io`. Any WGOPilot™ user who clicks **`🔄 Refresh Provider & App Catalogs (github.io)`** in `Settings & Tuning -> Software Version & Update Mode` (or option `9` in the CLI Referral Links menu) will immediately receive the updated advisory and link without needing a new WGOPilot™ release!
