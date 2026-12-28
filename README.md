# Buget

Aplicație de buget personal (mobile + desktop).

## Fișiere

| Fișier | Rol |
|--------|-----|
| `index.html` | Aplicația |
| `manifest.webmanifest` | Face app-ul instalabil (PWA) |
| `sw.js` | Service worker – offline + instalare Chrome |
| `icon-*.png` | Icoane pentru ecranul de start |

## Cum o pui pe GitHub

1. Creează repository-ul (ex. `aplicatie-de-buget`)
2. Încarcă **toate** fișierele din acest folder (nu doar HTML-ul)
3. Settings → Pages → Source: **Deploy from a branch** → branch `main` / folder `/ (root)`
4. După 1–2 minute deschizi link-ul GitHub Pages pe telefon

## Instalare pe telefon (Android / Chrome)

1. Deschide link-ul în Chrome
2. Meniu (⋮) → **Instalează aplicația** / **Add to Home screen**
3. Aplicația apare pe ecranul de start, fără bara de browser

## Instalare pe iPhone

1. Deschide link-ul în Safari
2. Share → **Add to Home Screen**

## Rulare locală

Deschide `index.html` în browser.  
Pentru testul complet de instalare (PWA) e nevoie de HTTPS (GitHub Pages) sau de un server local (`npx serve .`).
