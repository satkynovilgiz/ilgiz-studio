# ILGIZ.STUDIO

The portfolio of Ilgiz Satkynov, web designer and developer, built as a working macOS desktop. On phones it becomes an iOS home screen.

## What works

- **Windows:** drag, resize from any edge, minimize into the Dock, zoom, focus
- **Apps:** Finder, Safari, Mail, Photos, Calendar, Notes, Terminal, System Settings
- **System:** menu bar, Dock magnification, Spotlight (`⌘K` / `Ctrl K`), Launchpad, Control Center, lock screen, desktop icons and right-click menu
- **Personal:** light, dark and auto themes, accent colors, seven wallpapers. Choices are saved in the browser.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes a static site to `out/`, ready for any static host.

## Where to change things

| What | File |
| --- | --- |
| Projects, prices, contact links, bio | `lib/data.ts` |
| Project cover art | `components/apps/ProjectArt.tsx` |
| Apps in the Dock | `lib/apps.ts`, `components/system/Dock.tsx` |
| Folders on the desktop | `lib/desktop-items.ts` |
| Wallpapers | `lib/wallpapers.ts` and the `[data-wallpaper]` rules in `app/globals.css` |
| Colors and glass effect | `app/globals.css` |

## Credits

Wallpaper photos are from [Unsplash](https://unsplash.com/license). App names and icons belong to their owners. This project is not affiliated with Apple.
