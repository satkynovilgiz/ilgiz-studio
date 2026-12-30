import { HomeScreen } from "@/components/ios/HomeScreen";
import { Desktop } from "@/components/system/Desktop";
import { Dock } from "@/components/system/Dock";
import { MenuBar } from "@/components/system/MenuBar";
import { Overlays } from "@/components/system/Overlays";
import { Wallpaper } from "@/components/system/Wallpaper";
import { WindowLayer } from "@/components/system/WindowLayer";

export default function Home() {
  return (
    <main className="relative isolate h-dvh w-full overflow-hidden">
      <Wallpaper />
      <MenuBar />
      <Desktop />
      <HomeScreen />
      <WindowLayer />
      <Dock />
      <Overlays />
    </main>
  );
}
