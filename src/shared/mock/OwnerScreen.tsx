import { useTranslations } from "next-intl";
import { Bell, CalendarDays, ChevronDown, House, LayoutGrid, Radio, Star } from "lucide-react";
import { WashUpMark } from "@/shared/brand/Logo";
import { StatusBar } from "./Phone";

type Source = "app" | "walk_in" | "phone";
const SOURCE_TONE: Record<Source, string> = { app: "#1b74f5", walk_in: "#0ea5e9", phone: "#7c3aed" };

const ORDERS: { plate: string; time: string; source: Source; column: number }[] = [
  { plate: "ق ل م 482", time: "10:30", source: "app", column: 0 },
  { plate: "س ر ع 731", time: "10:15", source: "app", column: 1 },
  { plate: "أ ك ن 5521", time: "09:50", source: "walk_in", column: 2 },
  { plate: "ب ج د 1290", time: "11:00", source: "phone", column: 0 },
];

/** The owner app's home screen (WashUp Owner): today's numbers and the live order list. */
export function OwnerHomeScreen() {
  const t = useTranslations("partners.dashboard");
  const kpis = t.raw("kpis") as { label: string; value: string; unit: string }[];
  const columns = t.raw("columns") as string[];
  const tabs = [House, Radio, CalendarDays, LayoutGrid];

  return (
    <div className="flex h-full flex-col text-[#0b1b3a]">
      <StatusBar />
      <div className="flex items-center justify-between px-4 pt-1">
        <span dir="ltr" className="inline-flex items-center gap-1.5">
          <WashUpMark className="h-4 w-auto" />
          <span className="text-[12px] font-extrabold tracking-tight" style={{ fontFamily: "var(--font-display-latin)" }}>
            WASH<span className="text-brand-600">UP</span>
          </span>
        </span>
        <span className="relative grid size-7 place-items-center rounded-full bg-white shadow-sm">
          <Bell className="size-3.5" />
          <span className="num absolute -end-1 -top-1 grid size-3.5 place-items-center rounded-full bg-[#ef4444] text-[8px] font-bold text-white">2</span>
        </span>
      </div>

      <div className="px-4 pt-2">
        <div className="text-[13px] font-extrabold">{t("title")}</div>
        <div className="mt-0.5 flex items-center gap-1 text-[10px] text-[#5f6b80]">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#16a34a] opacity-70" />
            <span className="relative inline-flex size-1.5 rounded-full bg-[#16a34a]" />
          </span>
          {t("branch")}
          <ChevronDown className="size-3" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 px-4 pt-3">
        {kpis.map((k, i) => (
          <div key={k.label} className="rounded-xl border border-[#e1e8f1] bg-white p-2.5">
            <div className="text-[9px] text-[#5f6b80]">{k.label}</div>
            <div className="mt-0.5 flex items-baseline gap-1">
              <span className="num text-[15px] font-extrabold">{k.value}</span>
              {k.unit && <span className="text-[8.5px] text-[#5f6b80]">{k.unit}</span>}
              {i === 3 && <Star className="size-3 fill-[#f59e0b] text-[#f59e0b]" />}
            </div>
          </div>
        ))}
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden px-4 pt-3">
        {ORDERS.map((o) => (
          <div key={o.plate} className="flex items-center justify-between gap-2 rounded-xl border border-[#e1e8f1] bg-white p-2.5">
            <div className="min-w-0">
              <span className="rounded border border-[#0b1b3a]/20 px-1 text-[9.5px] font-bold">{o.plate}</span>
              <div className="mt-1 truncate text-[9px] text-[#5f6b80]">{columns[o.column]}</div>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <span className="num text-[9px] text-[#5f6b80]">{o.time}</span>
              <span className="rounded-full px-1.5 py-px text-[8.5px] font-bold text-white" style={{ background: SOURCE_TONE[o.source] }}>
                {t(`sources.${o.source}`)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-around border-t border-[#e1e8f1] bg-white px-4 pb-5 pt-2.5">
        {tabs.map((Icon, i) => (
          <Icon key={i} className={`size-4 ${i === 0 ? "text-brand-600" : "text-[#9aa6b8]"}`} />
        ))}
      </div>
    </div>
  );
}
