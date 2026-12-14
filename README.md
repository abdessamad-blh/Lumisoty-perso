# Sharpen

Free brain-training games: Switchyard, Flock, Tile Recall, Ink Clash, Bounce Recall.
Each game is one file in `www/games/`. Shared look and sound are in `www/shared.css` and `www/shared.js`.

## Get the APK
Every push builds the app. On your phone open https://github.com/abdessamad-blh/Lumisoty-perso/releases/latest/download/Sharpen.apk
Android will ask you to allow "Install unknown apps" once.

## Build on a PC instead
Needs Node 20 and Android Studio.
```
npm install
npx cap sync android
npx cap open android
```
