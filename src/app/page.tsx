"use client";

import { useMemo, useState } from "react";
import {
  Activity, ArrowUpRight, Bell, BookOpen, CalendarDays, Check, CheckCircle2,
  ChevronDown, CircleHelp, Command, Compass, Flag, Focus, FolderKanban,
  LayoutDashboard, Lightbulb, ListTodo, Menu, MessageCircle, MoreHorizontal,
  Plus, Search, Send, Settings2, Sparkles, Target, TrendingUp, WandSparkles,
  X, Zap
} from "lucide-react";

type Task = { id: number; title: string; project: string; time: string; done: boolean; priority: "Hoch" | "Mittel" | "Niedrig" };

const initialTasks: Task[] = [
  { id: 1, title: "Konzept für das neue Projekt finalisieren", project: "Produktentwicklung", time: "09:30", done: false, priority: "Hoch" },
  { id: 2, title: "Wöchentliche Ziele überprüfen", project: "Persönlich", time: "11:00", done: false, priority: "Mittel" },
  { id: 3, title: "Präsentation vorbereiten", project: "Marketing", time: "13:30", done: true, priority: "Hoch" },
  { id: 4, title: "Ideen im Wissenshub sortieren", project: "Kreativbereich", time: "15:00", done: false, priority: "Niedrig" }
];

const nav = [
  { label: "Übersicht", icon: LayoutDashboard },
  { label: "Meine Aufgaben", icon: ListTodo },
  { label: "Smart Planner", icon: CalendarDays },
  { label: "Projekte", icon: FolderKanban },
  { label: "Ziele & Fortschritt", icon: Target },
  { label: "Ideen-Labor", icon: Lightbulb },
  { label: "Wissenshub", icon: BookOpen }
];

export default function Home() {
  const [tasks, setTasks] = useState(initialTasks);
  const [active, setActive] = useState("Übersicht");
  const [menuOpen, setMenuOpen] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [chat, setChat] = useState("");
  const [messages, setMessages] = useState<string[]>(["Hallo! Ich bin dein MindPilot. Wobei soll ich dich heute unterstützen?"]);
  const [isLoading, setIsLoading] = useState(false);
  const [chatError, setChatError] = useState("");
  const completed = tasks.filter(t => t.done).length;
  const progress = tasks.length ? Math.round(completed / tasks.length * 100) : 0;
  const today = useMemo(() => new Intl.DateTimeFormat("de-DE", { weekday: "long", day: "numeric", month: "long" }).format(new Date()), []);

  function addTask() {
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), title: newTask.trim(), project: "Allgemein", time: "Offen", done: false, priority: "Mittel" }]);
    setNewTask(""); setShowAdd(false);
  }

  return (
    <main className="min-h-screen bg-[#090b17] text-[#f4f3ff]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden"><div className="absolute -left-48 -top-48 h-[520px] w-[520px] rounded-full bg-violet-600/10 blur-[130px]"/><div className="absolute right-0 top-20 h-[420px] w-[420px] rounded-full bg-cyan-500/[0.06] blur-[130px]"/></div>
      <div className="relative mx-auto flex min-h-screen max-w-[1600px]">
        <aside className={`fixed inset-y-0 left-0 z-30 flex w-[260px] flex-col border-r border-white/[0.07] bg-[#0c0f20] px-5 py-6 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="mb-10 flex items-center justify-between px-2">
            <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-400 to-indigo-600 shadow-glow"><Compass size={22}/></div><div><div className="text-lg font-bold tracking-tight">mindpilot<span className="text-violet-400">.</span></div><div className="text-[10px] tracking-[.22em] text-slate-500">YOUR AI COMPANION</div></div></div>
            <button onClick={() => setMenuOpen(false)} className="text-slate-500 lg:hidden"><X size={20}/></button>
          </div>
          <div className="mb-3 px-3 text-[10px] font-semibold tracking-[.2em] text-slate-600">ARBEITSBEREICH</div>
          <nav className="space-y-1">{nav.map(item => { const Icon = item.icon; return <button key={item.label} onClick={() => {setActive(item.label);setMenuOpen(false);}} className={`nav-item ${active === item.label ? "active" : ""}`}><Icon size={18}/><span className="text-[13px] font-medium">{item.label}</span>{item.label === "Meine Aufgaben" && <span className="ml-auto rounded-md bg-white/[0.06] px-2 py-0.5 text-[10px]">{tasks.filter(t=>!t.done).length}</span>}</button>; })}</nav>
          <div className="mb-3 mt-9 px-3 text-[10px] font-semibold tracking-[.2em] text-slate-600">PERSÖNLICH</div>
          <button onClick={() => setActive("MindPilot KI")} className={`nav-item ${active === "MindPilot KI" ? "active" : ""}`}><Sparkles size={18}/><span className="text-[13px] font-medium">MindPilot KI</span><span className="ml-auto h-2 w-2 rounded-full bg-emerald-400"/></button>
          <div className="mt-auto rounded-2xl border border-violet-400/15 bg-gradient-to-br from-violet-500/15 to-indigo-500/[0.04] p-4"><div className="mb-3 flex items-center gap-2 text-violet-200"><Zap size={16}/><span className="text-xs font-semibold">Dein Fokus-Moment</span></div><p className="text-xs leading-5 text-slate-400">Kleine Schritte führen zu großen Ergebnissen. Bleib dran!</p><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[68%] rounded-full bg-gradient-to-r from-violet-400 to-cyan-300"/></div><div className="mt-2 text-[10px] text-slate-500">Dein Potenzial entfalten</div></div>
          <button onClick={() => setActive("Einstellungen")} className="nav-item mt-5"><Settings2 size={18}/><span className="text-[13px]">Einstellungen</span></button>
          <div className="mt-3 flex items-center gap-3 border-t border-white/[0.07] px-2 pt-5"><div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-cyan-300 to-violet-500 text-xs font-bold text-slate-950">MP</div><div className="min-w-0 flex-1"><div className="text-xs font-semibold">Mein Workspace</div><div className="text-[10px] text-slate-500">Persönlicher Bereich</div></div><MoreHorizontal size={17} className="text-slate-500"/></div>
        </aside>

        {menuOpen && <button aria-label="Menü schließen" onClick={() => setMenuOpen(false)} className="fixed inset-0 z-20 bg-black/60 lg:hidden"/>}
        <section className="min-w-0 flex-1 px-5 py-6 sm:px-8 lg:px-10">
          <header className="mb-9 flex items-center justify-between gap-4"><div className="flex items-center gap-3"><button onClick={() => setMenuOpen(true)} className="rounded-xl border border-white/10 p-2 text-slate-300 lg:hidden"><Menu size={19}/></button><div><div className="text-xs text-slate-500">{today}</div><h1 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">{active === "Übersicht" ? "Dein Cockpit" : active}</h1></div></div><div className="flex items-center gap-2 sm:gap-3"><button className="hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-slate-400 sm:flex"><Search size={15}/> Suchen <span className="ml-3 flex items-center gap-1 text-[10px]"><Command size={11}/> K</span></button><button aria-label="Hilfe" className="rounded-xl border border-white/[0.08] p-2.5 text-slate-400"><CircleHelp size={17}/></button><button aria-label="Benachrichtigungen" className="relative rounded-xl border border-white/[0.08] p-2.5 text-slate-400"><Bell size={17}/><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-violet-400"/></button></div></header>

          <div className="mb-7 overflow-hidden rounded-[26px] border border-violet-300/15 bg-gradient-to-r from-[#24204c] via-[#191b3b] to-[#102b3b] p-6 shadow-glow sm:p-8"><div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center"><div><div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/10 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-violet-200"><Sparkles size={12}/> DEIN PERSÖNLICHER KI-BEGLEITER</div><h2 className="max-w-xl text-2xl font-semibold leading-tight sm:text-3xl">Guten Tag! Bereit, <span className="gradient-text">Großes zu bewegen?</span></h2><p className="mt-3 max-w-lg text-sm leading-6 text-slate-300/70">Ein klarer Kopf beginnt mit einem klaren Plan. Hier ist dein Überblick für einen fokussierten Tag.</p></div><div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/10 p-4"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-300/15 text-violet-200"><Focus size={24}/></div><div><div className="text-2xl font-semibold">{progress}%</div><div className="text-[11px] text-slate-400">Tagesfortschritt</div></div></div></div></div>

          <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[{label:"Offene Aufgaben",value:String(tasks.length-completed),sub:"Auf deinem Radar",icon:ListTodo,color:"text-violet-300",bg:"bg-violet-400/10"},{label:"Erledigt",value:String(completed),sub:"Heute abgeschlossen",icon:CheckCircle2,color:"text-emerald-300",bg:"bg-emerald-400/10"},{label:"Aktive Projekte",value:"04",sub:"In Bewegung",icon:FolderKanban,color:"text-cyan-300",bg:"bg-cyan-400/10"},{label:"Fokuszeit",value:"2,5 h",sub:"Dein heutiger Einsatz",icon:Activity,color:"text-amber-200",bg:"bg-amber-300/10"}].map((s,i)=>{const Icon=s.icon;return <div key={s.label} className="panel rounded-2xl p-4"><div className="flex items-center justify-between"><div className={`grid h-9 w-9 place-items-center rounded-xl ${s.bg} ${s.color}`}><Icon size={18}/></div><span className="text-[10px] text-slate-600">0{i+1}</span></div><div className="mt-4 text-2xl font-semibold">{s.value}</div><div className="mt-1 text-xs text-slate-300">{s.label}</div><div className="mt-1 text-[10px] text-slate-500">{s.sub}</div></div>})}
          </div>

          <div className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
            <div className="panel rounded-2xl p-5 sm:p-6"><div className="mb-5 flex items-center justify-between"><div><h3 className="text-sm font-semibold">Deine Aufgaben</h3><p className="mt-1 text-[11px] text-slate-500">Was heute wirklich zählt</p></div><button onClick={()=>setShowAdd(!showAdd)} className="flex items-center gap-1.5 rounded-xl border border-violet-300/20 bg-violet-400/10 px-3 py-2 text-[11px] font-medium text-violet-200 hover:bg-violet-400/20"><Plus size={14}/> Aufgabe</button></div>
              {showAdd && <form onSubmit={e=>{e.preventDefault();addTask();}} className="mb-4 flex gap-2"><input autoFocus value={newTask} onChange={e=>setNewTask(e.target.value)} placeholder="Neue Aufgabe eingeben…" className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs outline-none focus:border-violet-400/50"/><button className="rounded-xl bg-violet-500 px-3 text-xs font-semibold">Hinzufügen</button></form>}
              <div className="space-y-1">{tasks.map(task=><div key={task.id} className="group flex items-center gap-3 rounded-xl px-2 py-3 transition hover:bg-white/[0.025]"><button aria-label={task.done?"Als offen markieren":"Als erledigt markieren"} onClick={()=>setTasks(tasks.map(t=>t.id===task.id?{...t,done:!t.done}:t))} className={`task-check ${task.done?"done":""}`}>{task.done&&<Check size={12}/>}</button><div className="min-w-0 flex-1"><div className={`truncate text-xs font-medium ${task.done?"text-slate-500 line-through":"text-slate-200"}`}>{task.title}</div><div className="mt-1 text-[10px] text-slate-500">{task.project}</div></div><span className="hidden text-[10px] text-slate-500 sm:block">{task.time}</span><span className={`rounded-md px-2 py-1 text-[9px] ${task.priority==="Hoch"?"bg-rose-400/10 text-rose-300":task.priority==="Mittel"?"bg-amber-300/10 text-amber-200":"bg-slate-400/10 text-slate-400"}`}>{task.priority}</span></div>)}</div>
              <div className="mt-5 border-t border-white/[0.06] pt-4"><div className="mb-2 flex justify-between text-[10px]"><span className="text-slate-500">Dein Aufgabenfortschritt</span><span className="text-violet-200">{completed} von {tasks.length} erledigt</span></div><div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]"><div style={{width:`${progress}%`}} className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-300 transition-all"/></div></div>
            </div>

            <div className="panel rounded-2xl p-5 sm:p-6"><div className="mb-4 flex items-center justify-between"><div className="flex items-center gap-2"><div className="grid h-8 w-8 place-items-center rounded-xl bg-violet-400/15 text-violet-200"><WandSparkles size={16}/></div><div><h3 className="text-sm font-semibold">MindPilot KI</h3><p className="text-[10px] text-emerald-300">Dein Denkpartner</p></div></div><span className="rounded-full bg-violet-400/10 px-2 py-1 text-[9px] text-violet-200">BETA</span></div>
              <div className="mb-4 max-h-[320px] min-h-[145px] space-y-3 overflow-y-auto rounded-xl border border-white/[0.05] bg-black/10 p-3">{messages.map((m,i)=><div key={i} className="flex gap-2 text-[11px] leading-5 text-slate-300"><Sparkles size={13} className="mt-1 flex-none text-violet-300"/><p className="whitespace-pre-wrap">{m}</p></div>)}{isLoading && <div className="flex items-center gap-2 text-[11px] text-violet-200"><span className="h-2 w-2 animate-pulse rounded-full bg-violet-300"/>MindPilot denkt nach…</div>}{chatError && <p role="alert" className="text-[11px] text-rose-300">{chatError}</p>}</div>
              <form onSubmit={async e=>{e.preventDefault();const prompt=chat.trim();if(!prompt||isLoading)return;setMessages(prev=>[...prev,"Du: "+prompt]);setChat("");setChatError("");setIsLoading(true);try{const res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:prompt})});const data=await res.json();if(!res.ok)throw new Error(data.error||"Die Anfrage ist fehlgeschlagen.");setMessages(prev=>[...prev,data.answer]);}catch(err){setChatError(err instanceof Error?err.message:"Unbekannter Fehler");}finally{setIsLoading(false);}}} className="flex gap-2"><input value={chat} onChange={e=>setChat(e.target.value)} disabled={isLoading} placeholder="Frag MindPilot etwas…" className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-[11px] outline-none focus:border-violet-400/50"/><button aria-label="Nachricht senden" disabled={isLoading||!chat.trim()} className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500 text-white hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-50"><Send size={15}/></button></form>
              <div className="mt-3 flex flex-wrap gap-2">{["Tag planen","Prioritäten finden"].map(q=><button key={q} onClick={()=>setChat(q)} className="rounded-lg border border-white/[0.07] px-2.5 py-1.5 text-[9px] text-slate-400 hover:border-violet-300/30 hover:text-violet-200">{q}</button>)}</div>
            </div>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-2"><div className="panel rounded-2xl p-5"><div className="mb-4 flex items-center justify-between"><div><h3 className="text-sm font-semibold">Dein Fokus heute</h3><p className="mt-1 text-[10px] text-slate-500">Fortschritt entsteht Schritt für Schritt</p></div><TrendingUp size={18} className="text-emerald-300"/></div><div className="flex items-end gap-2"><span className="text-3xl font-semibold">{progress}%</span><span className="mb-1 text-[10px] text-slate-500">Aufgaben abgeschlossen</span></div><div className="mt-4 grid grid-cols-7 items-end gap-2">{[35,58,42,76,53,progress||12,8].map((v,i)=><div key={i} className="flex flex-col items-center gap-2"><div className="flex h-16 w-full items-end rounded-md bg-white/[0.035]"><div style={{height:`${v}%`}} className={`w-full rounded-md ${i===5?"bg-gradient-to-t from-violet-600 to-cyan-300":"bg-violet-400/40"}`}/></div><span className="text-[9px] text-slate-600">{["Mo","Di","Mi","Do","Fr","Sa","So"][i]}</span></div>)}</div></div>
            <div className="panel rounded-2xl p-5"><div className="mb-4 flex items-center justify-between"><div><h3 className="text-sm font-semibold">Deine nächsten Schritte</h3><p className="mt-1 text-[10px] text-slate-500">Ein kleiner Impuls für deinen Tag</p></div><Flag size={18} className="text-cyan-300"/></div><div className="space-y-3">{[{icon:Target,title:"Ein Ziel bewusst wählen",desc:"Richte deinen Fokus auf das Wesentliche."},{icon:Lightbulb,title:"Eine Idee festhalten",desc:"Gute Gedanken verdienen einen Platz."},{icon:CheckCircle2,title:"Einen Schritt abschließen",desc:"Fortschritt ist besser als Perfektion."}].map((x,i)=>{const Icon=x.icon;return <div key={x.title} className="flex items-center gap-3 rounded-xl bg-white/[0.025] p-3"><div className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-300/10 text-cyan-200"><Icon size={16}/></div><div><div className="text-[11px] font-medium">{x.title}</div><div className="mt-1 text-[10px] text-slate-500">{x.desc}</div></div><ArrowUpRight size={14} className="ml-auto text-slate-600"/></div>})}</div></div>
          </div>
          <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-white/[0.06] py-5 text-[10px] text-slate-600 sm:flex-row"><span>© 2026 MindPilot · Dein Raum für Klarheit und Fortschritt</span><span>Mit Fokus entwickelt <span className="text-violet-300">✦</span></span></footer>
        </section>
      </div>
    </main>
  );
}