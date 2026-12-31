# WGOPilot™ — Official Product Showcase, Provider Integration & Hardware Website

Official public website and remote partner manifest repository for [**WGOPilot™ — Flight Control for WireGuard® & OpenVPN® on OpenWrt®**](https://popeye-d-sailor.github.io/), created and maintained by [**Popeye-D-Sailor**](https://github.com/Popeye-D-Sailor).

- **Live Product Website**: [https://popeye-d-sailor.github.io/](https://popeye-d-sailor.github.io/)
- **Developer Profile**: [https://github.com/Popeye-D-Sailor](https://github.com/Popeye-D-Sailor)
- **Service & Security Advisories Feed**: [https://popeye-d-sailor.github.io/catalog/advisories.json](https://popeye-d-sailor.github.io/catalog/advisories.json)

---

## Live Web Cockpit & 3-Step Provider Setup Wizard Preview

### 1. Guided 3-Step Provider, Key & First-Flight Setup Wizard (`#/setup`)
![WGOPilot 3-Step Provider Setup Wizard](assets/screenshots/provider-setup-wizard.png)

### 2. Main Flight Deck & 4-Card Avionics HUD (`#/cockpit`)
![WGOPilot Main Flight Deck](assets/screenshots/cockpit-flight-deck.png)

Flight Mode Presets: *Streaming*, *Gaming*, *P2P*, *Privacy*, and *Whole-Home*.

### 3. Flight Wizards Hub & 9 1-Click Task Assistants (`#/quick-setup`)
![WGOPilot Flight Wizards Hub](assets/screenshots/flight-wizards-hub.png)

### 4. 5-Section Avionics Settings & Input Border Key (`#/settings`)
![WGOPilot Avionics Settings](assets/screenshots/settings-avionics.png)

---

## Compatible VPN Providers

> **Zero `.conf` or `.ovpn` Files Required:** **NordVPN®**, **Surfshark®**, **Private Internet Access® (PIA®)**, and **Mullvad®** require zero `.conf` or `.ovpn` files—enter your credentials once and switch countries or cities in 1 click. **Proton VPN®** uses a **Hybrid** model (automated live server browsing + portal `.conf`/`.ovpn` import), and any other provider works via standard `.conf`/`.ovpn` import.

### Tier 1 — Built-In Automated Providers

| Provider | WGOPilot™ Integration | Official Link |
| :--- | :--- | :--- |
| **NordVPN®** | **Access Token** (or **WireGuard® Private Key**) — automated key registration for **NordLynx®** (**WireGuard®**), live server load & city discovery, **OpenVPN®** UDP & TCP :443 Stealth fallback | [Visit NordVPN ↗](https://popeye-d-sailor.github.io/go/nordvpn) |
| **Surfshark®** | **WireGuard® Private Key** — automated WireGuard® key & profile provisioning, city/country relay catalog, MultiHop pair discovery, OpenVPN® support & Warm Standby failover | [Visit Surfshark ↗](https://popeye-d-sailor.github.io/go/surfshark) |
| **Private Internet Access® (PIA®)** | **Account Login (username & password)** *(automatic session auth behind the scenes)* — WireGuard® public key registration, OpenVPN® profiles & automated Port Forwarding daemon | [Visit PIA ↗](https://popeye-d-sailor.github.io/go/pia) |
| **Mullvad®** | **16-digit Account Number** (**WireGuard® only**) — automated key registration, relay catalog discovery, multihop/bridge pairing & AES-256 Hardware Vault protection | [Visit Mullvad ↗](https://popeye-d-sailor.github.io/go/mullvad) |
| **Proton VPN®** | **Hybrid** — automated live country/city/load browsing + portal `.conf` / `.ovpn` import, Secure Core, P2P & automated NAT-PMP Port Forwarding | [Visit Proton VPN ↗](https://popeye-d-sailor.github.io/go/protonvpn) |

### Tier 2 — Works With Any Standard WireGuard® `.conf` or OpenVPN® `.ovpn` Provider

WGOPilot imports standard `.conf` and `.ovpn` files from any VPN provider or self-hosted server into the AES-256 Hardware Vault, with full Cabin Seal kill-switch protection, DNS leak prevention, split-tunneling, and Autopilot health checks:

- **IVPN®** — Standard WireGuard `.conf` & OpenVPN `.ovpn` import ([Visit IVPN ↗](https://popeye-d-sailor.github.io/go/ivpn))
- **Windscribe®** — Standard WireGuard `.conf` & OpenVPN `.ovpn` import with custom port choices ([Visit Windscribe ↗](https://popeye-d-sailor.github.io/go/windscribe))
- **AirVPN®**, **ExpressVPN® OpenVPN**, or your own **self-hosted WireGuard / OpenVPN server**

- [**Request or Upvote a Native Provider ↗**](https://github.com/Popeye-D-Sailor/wgopilot/issues/new?template=provider_request.yml) • [**Provider Integration Roadmap ↗**](https://github.com/Popeye-D-Sailor/wgopilot/blob/main/PROVIDERS_ROADMAP.md)

---

## Localization & Core Specs

- **Supported OpenWrt® Releases**: `21.02`, `22.03`, `23.05`, `24.10`, and `25.12+` (`fw4` `nftables` & `fw3` `iptables`)
- **20 Languages**: Built-in English plus 19 on-demand language packs, including full RTL layout support for Arabic, Persian/Farsi, and Hebrew

---

## FTC Affiliate Disclosure & Trademark Notice

- **FTC & Amazon Associates Disclosure (16 CFR Part 255)**: WGOPilot™ and `https://popeye-d-sailor.github.io` contain referral and affiliate links for select VPN services and router hardware. If you purchase a subscription or device through one of these links, the project maintainer may receive an affiliate commission at no additional cost to you. **As an Amazon Associate I earn from qualifying purchases.**
- **Copyright & Trademarks**: Copyright © 2026 Popeye-D-Sailor. "WGOPilot™" is a trademark of Popeye-D-Sailor. "WireGuard®" is a registered trademark of Jason A. Donenfeld. "OpenVPN®" is a registered trademark of OpenVPN Inc. "OpenWrt®" is a registered trademark of Software in the Public Interest, Inc. (SPI). All third-party product and company names are trademarks™ or registered® trademarks of their respective holders.
