import { APPS, type AppId } from "./apps";
import { PROJECTS } from "./data";
import { isKind } from "./estimate";
import { NOTES } from "./notes";

/** What a link may open inside each app. Anything else is ignored, so links can't put words in a visitor's mail. */
const ALLOWED: Partial<Record<AppId, (param: string) => boolean>> = {
  safari: (param) => PROJECTS.some((p) => p.id === param),
  notes: (param) => NOTES.some((n) => n.id === param),
  calculator: isKind,
};

/** "#safari/fieldnote" opens that project, "#calculator" opens the app. */
export function parseLink(hash: string): { app: AppId; param?: string } | null {
  const [app, param] = hash.replace(/^#/, "").split("/");
  if (!Object.hasOwn(APPS, app)) return null;
  const id = app as AppId;
  return { app: id, param: param && ALLOWED[id]?.(param) ? param : undefined };
}

export function linkTo(app: AppId, param?: string): string {
  return `${window.location.origin}/#${app}${param ? `/${param}` : ""}`;
}
