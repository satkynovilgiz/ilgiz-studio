"use client";

import { type ComponentType } from "react";
import { Search } from "lucide-react";
import { APPS, LINKS, openLink, type AppId } from "@/lib/apps";
import { useSystem } from "@/lib/system";
import { useWindows } from "@/lib/windows";
import { CalendarWidget, ClockWidget, ProfileWidget, ProjectWidget } from "@/components/system/Widgets";

const GRID: AppId[] = ["finder", "photos", "calendar", "calculator", "notes", "about", "terminal", "settings"];

function AppButton({ name, Icon, onClick, label = true, className = "" }: { name: string; Icon: ComponentType; onClick: () => void; label?: boolean; className?: string }) {
  return (
    <button onClick={onClick} aria-label={name} className={`on-wallpaper flex-col items-center gap-1.5 transition-transform active:scale-90 active:brightness-75 ${className || "flex"}`}>
      <span className="h-[60px] w-[60px] drop-shadow-md pad:h-[78px] pad:w-[78px] short:h-[52px] short:w-[52px]"><Icon /></span>
      {label && <span className="whitespace-nowrap text-[11.5px] font-medium pad:text-[13px]">{name}</span>}
    </button>
  );
}

const SHORT: Partial<Record<AppId, string>> = { finder: "Work", settings: "Settings", about: "Ilgiz" };

export function HomeScreen() {
  const { open } = useWindows();
  const { setOverlay } = useSystem();
  const [linkedin, telegram, instagram, github] = LINKS;

  return (
    <div className="absolute inset-0 flex flex-col pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] pt-[max(env(safe-area-inset-top),16px)] mac:hidden">
      <div className="mx-auto min-h-0 w-full max-w-[460px] flex-1 overflow-y-auto px-5 pb-4 [scrollbar-width:none] pad:max-w-[860px] pad:px-10 pad:pt-8 short:flex short:max-w-[820px] short:gap-6">
        <div className="grid grid-cols-2 gap-4 pad:grid-cols-4 pad:gap-6 short:w-[290px] short:shrink-0 short:content-start">
          <div className="col-span-2 flex flex-col *:flex-1"><ProfileWidget /></div>
          <div className="short:hidden"><ClockWidget /></div>
          <div className="short:hidden"><CalendarWidget /></div>
        </div>
        <div className="mt-6 grid grid-cols-4 justify-items-center gap-y-5 pad:mt-12 pad:grid-cols-6 pad:gap-y-10 short:mt-0 short:flex-1 short:grid-cols-6 short:content-start short:gap-y-3">
          {GRID.map((id) => (
            <AppButton key={id} name={SHORT[id] ?? APPS[id].name} Icon={APPS[id].Icon} onClick={() => open(id)} />
          ))}
          <AppButton name={linkedin.name} Icon={linkedin.Icon} onClick={() => openLink(linkedin.href)} />
          <AppButton name={instagram.name} Icon={instagram.Icon} onClick={() => openLink(instagram.href)} />
          <AppButton name={github.name} Icon={github.Icon} onClick={() => openLink(github.href)} />
        </div>
        <div className="mt-12 hidden grid-cols-2 gap-6 pad:portrait:grid">
          <ProjectWidget />
          <ProjectWidget offset={1} />
        </div>
      </div>

      <button
        onClick={() => setOverlay("spotlight")}
        className="glass tap mx-auto mb-3 flex h-[30px] short:mb-2 short:h-[26px] items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium text-white"
      >
        <Search className="h-3 w-3" strokeWidth={3} />
        Search
      </button>
      <nav aria-label="Dock" className="glass mx-3 mb-[max(env(safe-area-inset-bottom),12px)] grid grid-cols-4 justify-items-center rounded-[34px] py-[15px] pad:mx-auto pad:flex pad:gap-5 pad:px-5 short:mx-auto short:mb-2 short:flex short:gap-6 short:rounded-[24px] short:px-5 short:py-2">
        <AppButton label={false} name="Messages" Icon={APPS.messages.Icon} onClick={() => open("messages")} />
        <AppButton label={false} name="Mail" Icon={APPS.mail.Icon} onClick={() => open("mail")} />
        <AppButton label={false} name="Safari" Icon={APPS.safari.Icon} onClick={() => open("safari")} />
        {(["photos", "calculator", "notes"] as const).map((id) => (
          <AppButton key={id} label={false} name={APPS[id].name} Icon={APPS[id].Icon} onClick={() => open(id)} className="hidden pad:flex" />
        ))}
        <AppButton label={false} name={telegram.name} Icon={telegram.Icon} onClick={() => openLink(telegram.href)} />
      </nav>
    </div>
  );
}
