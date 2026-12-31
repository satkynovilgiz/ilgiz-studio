# ILGIZ.STUDIO

The portfolio of Ilgiz Satkynov, web designer and developer, built as a working macOS desktop. On phones and iPads it becomes a touch home screen.

## What works

- **Windows:** drag, resize from any edge, snap to a half or the full screen, minimize into the Dock
- **Apps:** Finder with Quick Look, Safari, Messages, Mail, Photos, Calendar, Calculator, Notes, Terminal, System Settings
- **System:** menu bar, Dock magnification, Spotlight (`⌘K` / `Ctrl K`), Launchpad, Control Center, lock screen, desktop icons and right-click menu
- **Personal:** light, dark and auto themes, accent colors, optional sounds, seven wallpapers and one that follows the time of day. Choices are saved in the browser.
- **For clients:** a price calculator, call requests in Calendar, and a link to every project, such as `/#safari/fieldnote` or `/#calculator/store`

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
| Calculator choices | `lib/estimate.ts` |
| Dynamic wallpaper hours | `lib/wallpapers.ts` |
| Questions and answers in Messages | `lib/faq.ts` |
| Site address, title and description | `lib/site.ts` |
| Which screens get the desktop | `lib/use-is-mac.ts` and the `mac` variant in `app/globals.css` |
| Project cover art | `components/apps/ProjectArt.tsx` |
| Apps in the Dock | `lib/apps.ts`, `components/system/Dock.tsx` |
| Folders on the desktop | `lib/desktop-items.ts` |
| Wallpapers | `lib/wallpapers.ts` and the `[data-wallpaper]` rules in `app/globals.css` |
| Colors and glass effect | `app/globals.css` |

## Credits

Wallpaper photos are from [Unsplash](https://unsplash.com/license). App names and icons belong to their owners. This project is not affiliated with Apple.
