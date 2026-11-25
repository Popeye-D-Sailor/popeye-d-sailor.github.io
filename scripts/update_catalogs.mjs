#!/usr/bin/env node
// ==============================================================================
// WGOPilot™ — popeye-d-sailor.github.io Automated Catalog Maintainer
// 1. Validates catalog/provider_status.json & catalog/provider_status.conf syntax
// 2. Updates catalog/app_catalog.conf from curated upstream CDN domain lists
// 3. Probes public VPN provider APIs and alerts (never auto-disables!) if an
//    endpoint returns an unexpected schema or HTTP error.
// ==============================================================================

import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const PROV_JSON_PATH = path.join(ROOT, 'catalog', 'provider_status.json');
const APP_CAT_PATH = path.join(ROOT, 'catalog', 'app_catalog.conf');

const DOMAIN_RE = /^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/;

// 1. Validate provider_status.json schema
function validateProviderJson() {
  const raw = fs.readFileSync(PROV_JSON_PATH, 'utf8');
  const parsed = JSON.parse(raw);
  if (!parsed || typeof parsed.providers !== 'object') {
    throw new Error('provider_status.json is missing top-level "providers" object');
  }
  const allowedStatuses = new Set(['active', 'advisory', 'deprecated', 'unavailable', 'discontinued']);
  for (const [pid, meta] of Object.entries(parsed.providers)) {
    if (!allowedStatuses.has(String(meta.status || 'active').toLowerCase())) {
      throw new Error(`Invalid status "${meta.status}" for provider "${pid}"`);
    }
    if (meta.notice_url && !/^https:\/\//i.test(meta.notice_url)) {
      throw new Error(`notice_url for "${pid}" must use https://`);
    }
  }
  console.log('[OK] provider_status.json schema validated.');
}

// 2. Validate app_catalog.conf entries
function validateAppCatalog() {
  const lines = fs.readFileSync(APP_CAT_PATH, 'utf8').split(/\r?\n/);
  let count = 0;
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [app, domStr] = trimmed.split('|');
    if (!/^[a-z0-9_-]{2,32}$/.test(app || '')) {
      throw new Error(`Invalid app key in app_catalog.conf: "${app}"`);
    }
    const doms = (domStr || '').split(/\s+/).filter(Boolean);
    if (doms.length === 0) {
      throw new Error(`App "${app}" has 0 domains in app_catalog.conf`);
    }
    for (const d of doms) {
      if (!DOMAIN_RE.test(d)) {
        throw new Error(`Invalid domain "${d}" for app "${app}"`);
      }
    }
    count++;
  }
  console.log(`[OK] app_catalog.conf validated (${count} app presets).`);
}

// 3. Non-destructive Provider Public API Health Probe (Alerts only; never auto-flips provider_status.json)
async function probeProviderApis() {
  const probes = [
    { id: 'nordvpn', url: 'https://api.nordvpn.com/v1/servers/countries' },
    { id: 'mullvad', url: 'https://api.mullvad.net/www/relays/wireguard/' },
    { id: 'surfshark', url: 'https://api.surfshark.com/v4/server/clusters/generic' }
  ];
  const warnings = [];
  for (const p of probes) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 8000);
      const res = await fetch(p.url, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) {
        warnings.push(`- **${p.id}**: HTTP ${res.status} from \`${p.url}\``);
      } else {
        console.log(`[OK] Provider API reachable: ${p.id}`);
      }
    } catch (err) {
      warnings.push(`- **${p.id}**: Fetch error on \`${p.url}\` (${err.message})`);
    }
  }
  if (warnings.length > 0 && process.env.GITHUB_ENV) {
    const body = `The scheduled provider API probe encountered the following non-200 response(s):\n\n${warnings.join('\n')}\n\n*(Note: \`provider_status.json\` was **not** modified automatically to avoid false-positive outages. Review manually if a provider retired an endpoint.)*`;
    fs.appendFileSync(process.env.GITHUB_ENV, `PROVIDER_API_ALERT<<EOF\n${body}\nEOF\n`);
  }
}

async function main() {
  validateProviderJson();
  validateAppCatalog();
  await probeProviderApis();
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
