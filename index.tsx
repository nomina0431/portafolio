import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Search, Moon, Sun, Menu, X, ArrowRight, Layers, Server, Database, Workflow, MonitorSmartphone, ShieldCheck, ClipboardList, Code2, Rocket, LifeBuoy } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Logo } from "@/components/site/Logo";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { CATEGORIES, type Category, type Sub } from "@/data/catalog";
import { buildQuoteMessage, categoryMessage, moduleMessage, waLink, WHATSAPP_NUMBER, type Quote } from "@/lib/whatsapp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SOLUTORRES — Sistemas y aplicaciones a la medida" },
      { name: "description", content: "Catálogo de soluciones a la medida: administrativos, operacionales, apuestas y construcción. Cotiza por WhatsApp." },
      { property: "og:title", content: "SOLUTORRES — Sistemas y aplicaciones a la medida" },
      { property: "og:description", content: "Análisis de sistemas y desarrollo full-stack: web, escritorio, móvil y APIs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#inicio", label: "Inicio" },
  { href: "#soluciones", label: "Categorías y Soluciones" },
  { href: "#stack", label: "Arquitectura y Stack" },
  { href: "#proceso", label: "Proceso de Trabajo" },
];

const waBtn = "inline-flex items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 py-2 text-sm font-semibold text-whatsapp-foreground transition hover:brightness-110";

function Index() {
  const [selected, setSelected] = useState<{ cat: Category; sub: Sub } | null>(null);
  const [quotePreset, setQuotePreset] = useState<{ cat: string; sub: string }>({ cat: "", sub: "" });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Catalog onOpen={setSelected} />
      <Capabilities />
      <Process />
      <QuoteForm preset={quotePreset} />
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} SOLUTORRES · Análisis de Sistemas y Desarrollo Full-Stack
      </footer>
      <a href={waLink("Hola SOLUTORRES, quisiera información sobre un sistema a la medida.")} target="_blank" rel="noreferrer" aria-label="Escribir por WhatsApp" className="fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg shadow-whatsapp/30 transition hover:scale-105">
        <WhatsAppIcon className="size-7" />
      </a>
      <DetailDialog
        selected={selected}
        onClose={() => setSelected(null)}
        onOpen={setSelected}
        onQuote={(cat, sub) => { setQuotePreset({ cat, sub }); setSelected(null); document.getElementById("cotizar")?.scrollIntoView(); }}
      />
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Logo />
        <div className="hidden items-center gap-6 lg:flex">
          {NAV.map((n) => <a key={n.href} href={n.href} className="text-sm text-muted-foreground transition hover:text-foreground">{n.label}</a>)}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setDark(!dark)} aria-label={dark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"} className="grid size-9 place-items-center rounded-lg border border-border hover:bg-secondary">
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <a href="#cotizar" className={`${waBtn} hidden sm:inline-flex`}><WhatsAppIcon /> Cotizar por WhatsApp</a>
          <button onClick={() => setOpen(!open)} aria-label="Menú" className="grid size-9 place-items-center rounded-lg border border-border lg:hidden">
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-border bg-background px-4 py-3 lg:hidden">
          {NAV.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 text-sm">{n.label}</a>)}
          <a href="#cotizar" onClick={() => setOpen(false)} className={`${waBtn} mt-2 w-full`}><WhatsAppIcon /> Cotizar por WhatsApp</a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const total = CATEGORIES.reduce((a, c) => a + c.items.length, 0);
  return (
    <section id="inicio" className="relative overflow-hidden bg-grid pt-32 pb-20">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
          <span className="size-2 rounded-full bg-whatsapp" /> Analista de Sistemas · Desarrollador Full-Stack
        </p>
        <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          Software a la medida que <span className="text-brand">resuelve tu operación</span>, no la complica.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          SOLUTORRES diseña y construye sistemas web, de escritorio, móviles y APIs: desde la arquitectura y la base de datos hasta la interfaz final.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#soluciones" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:brightness-110">Explorar soluciones <ArrowRight className="size-4" /></a>
          <a href="#cotizar" className={`${waBtn} px-5 py-3`}><WhatsAppIcon /> Cotizar ahora</a>
        </div>
        <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
          {[[String(CATEGORIES.length), "Rubros"], [String(total), "Módulos"], ["4", "Plataformas"], ["100%", "A la medida"]].map(([v, l]) => (
            <div key={l} className="rounded-xl border border-border bg-card/60 p-4">
              <dt className="text-xs text-muted-foreground">{l}</dt>
              <dd className="font-display text-3xl font-bold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Catalog({ onOpen }: { onOpen: (s: { cat: Category; sub: Sub }) => void }) {
  const [filter, setFilter] = useState("todos");
  const [q, setQ] = useState("");
  const norm = (t: string) => t.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  const groups = useMemo(() => {
    const term = norm(q.trim());
    return CATEGORIES.filter((c) => filter === "todos" || c.id === filter)
      .map((c) => ({ cat: c, items: c.items.filter((i) => !term || norm(`${i.name} ${i.desc} ${c.name}`).includes(term)) }))
      .filter((g) => g.items.length);
  }, [filter, q]);

  return (
    <section id="soluciones" className="mx-auto max-w-7xl px-4 py-20">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">Categorías y Soluciones</h2>
      <p className="mt-2 max-w-2xl text-muted-foreground">Filtra por rubro o busca por palabra clave. Toca cualquier módulo para ver qué resuelve.</p>
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist">
          {[{ id: "todos", name: "Todos" }, ...CATEGORIES].map((c) => (
            <button key={c.id} role="tab" aria-selected={filter === c.id} onClick={() => setFilter(c.id)}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${filter === c.id ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-secondary"}`}>
              {c.name}
            </button>
          ))}
        </div>
        <label className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ej. inventario, nómina, límites…" aria-label="Buscar soluciones"
            className="w-full rounded-lg border border-input bg-card py-2 pl-9 pr-3 text-sm outline-hidden focus:ring-2 focus:ring-ring" />
        </label>
      </div>

      {groups.length === 0 && <p className="mt-12 text-center text-muted-foreground">No hay módulos que coincidan con “{q}”.</p>}
      <div className="mt-10 space-y-14">
        {groups.map(({ cat, items }) => (
          <div key={cat.id}>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 border-b border-border pb-3">
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-semibold">{cat.name}</h3>
                <p className="text-sm text-muted-foreground">{cat.tagline}</p>
              </div>
              <a href={waLink(categoryMessage(cat.name))} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-whatsapp hover:underline">
                <WhatsAppIcon /> <span className="hidden sm:inline">Consultar rubro</span>
              </a>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((sub) => (
                <button key={sub.id} onClick={() => onOpen({ cat, sub })}
                  className="group flex flex-col rounded-xl border border-border bg-card p-5 text-left transition hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10">
                  <span className="text-xs font-medium uppercase tracking-wider text-accent">{cat.name}</span>
                  <span className="mt-2 font-display text-lg font-semibold leading-snug">{sub.name}</span>
                  <span className="mt-2 line-clamp-3 text-sm text-muted-foreground">{sub.desc}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">Ver detalle <ArrowRight className="size-3.5 transition group-hover:translate-x-1" /></span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function DetailDialog({ selected, onClose, onOpen, onQuote }: {
  selected: { cat: Category; sub: Sub } | null; onClose: () => void;
  onOpen: (s: { cat: Category; sub: Sub }) => void; onQuote: (cat: string, sub: string) => void;
}) {
  if (!selected) return null;
  const { cat, sub } = selected;
  const related = cat.items.filter((i) => i.id !== sub.id).slice(0, 3);
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <span className="text-xs font-medium uppercase tracking-wider text-accent">{cat.name}</span>
          <DialogTitle className="font-display text-2xl">{sub.name}</DialogTitle>
          <DialogDescription>{sub.desc}</DialogDescription>
        </DialogHeader>
        <div>
          <h4 className="text-sm font-semibold">Casos de uso reales</h4>
          <ul className="mt-2 space-y-2">
            {sub.cases.map((c) => <li key={c} className="rounded-lg border border-border bg-secondary/50 px-3 py-2 text-sm">{c}</li>)}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Módulos relacionados</h4>
          <div className="mt-2 flex flex-wrap gap-2">
            {related.map((r) => <button key={r.id} onClick={() => onOpen({ cat, sub: r })} className="rounded-full border border-border px-3 py-1 text-xs hover:border-primary">{r.name}</button>)}
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <a href={waLink(moduleMessage(cat.name, sub.name))} target="_blank" rel="noreferrer" className={`${waBtn} flex-1 py-3`}><WhatsAppIcon /> Consultar este módulo por WhatsApp</a>
          <button onClick={() => onQuote(cat.name, sub.name)} className="rounded-lg border border-border px-4 py-3 text-sm font-medium hover:bg-secondary">Armar cotización</button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

const CAPS = [
  { icon: ClipboardList, title: "Análisis de Sistemas", text: "Levantamiento de requerimientos con tu equipo, mapeo de procesos, casos de uso y alcance claro antes de escribir código." },
  { icon: Database, title: "Bases de Datos", text: "Modelado relacional normalizado, índices, respaldos y migraciones seguras en PostgreSQL, MySQL o SQL Server." },
  { icon: Layers, title: "Arquitectura escalable", text: "Capas desacopladas, módulos independientes y despliegue en la nube o en servidores propios." },
  { icon: MonitorSmartphone, title: "Frontend responsivo", text: "Interfaces rápidas y claras con React y TypeScript, adaptadas a escritorio, tablet y móvil." },
  { icon: Server, title: "Backend seguro y APIs", text: "APIs REST, autenticación por roles, validación estricta, bitácoras y cifrado de datos sensibles." },
  { icon: Workflow, title: "Integraciones y automatización", text: "Conexión con bancos, facturación, WhatsApp, correo y tareas programadas que ahorran horas de trabajo." },
];

function Capabilities() {
  return (
    <section id="stack" className="border-y border-border bg-card/40 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Arquitectura y Stack</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">Frontend, Backend y Análisis de Sistemas en una sola mano: un responsable de punta a punta.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CAPS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-6">
              <div className="grid size-10 place-items-center rounded-lg bg-brand text-primary-foreground"><Icon className="size-5" /></div>
              <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {["React", "TypeScript", "Node.js", "Python", "C# / .NET", "PostgreSQL", "MySQL", "SQL Server", "REST APIs", "Electron", "React Native", "Docker"].map((t) => (
            <span key={t} className="rounded-md border border-border bg-background px-3 py-1 font-mono text-xs text-muted-foreground">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { icon: ClipboardList, t: "Levantamiento", d: "Entendemos tu proceso, problemas y metas." },
  { icon: Layers, t: "Diseño", d: "Arquitectura, base de datos y prototipo de pantallas." },
  { icon: Code2, t: "Desarrollo", d: "Entregas por etapas que puedes probar." },
  { icon: ShieldCheck, t: "Pruebas", d: "Validación con datos reales y ajustes." },
  { icon: Rocket, t: "Implantación", d: "Puesta en marcha y capacitación del equipo." },
  { icon: LifeBuoy, t: "Soporte", d: "Mantenimiento, mejoras y nuevos módulos." },
];

function Process() {
  return (
    <section id="proceso" className="mx-auto max-w-7xl px-4 py-20">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">Proceso de Trabajo</h2>
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {STEPS.map(({ icon: Icon, t, d }, i) => (
          <li key={t} className="relative rounded-xl border border-border bg-card p-5">
            <span className="font-mono text-xs text-accent">0{i + 1}</span>
            <Icon className="mt-3 size-5 text-primary" />
            <h3 className="mt-3 font-display font-semibold">{t}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const PLATFORMS = ["Web", "Escritorio", "Móvil", "API"];
const field = "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-hidden focus:ring-2 focus:ring-ring";

function QuoteForm({ preset }: { preset: { cat: string; sub: string } }) {
  const [f, setF] = useState<Quote>({ nombre: "", empresa: "", categoria: "", subitem: "", plataforma: "Web", descripcion: "" });
  const [number, setNumber] = useState(WHATSAPP_NUMBER);
  useEffect(() => { if (preset.cat) setF((p) => ({ ...p, categoria: preset.cat, subitem: preset.sub })); }, [preset]);
  const subs = CATEGORIES.find((c) => c.name === f.categoria)?.items ?? [];
  const msg = buildQuoteMessage(f);
  const set = (k: keyof Quote) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  return (
    <section id="cotizar" className="border-t border-border bg-grid py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Cotiza por WhatsApp</h2>
          <p className="mt-2 text-muted-foreground">Completa los datos y se abrirá WhatsApp con un mensaje listo para enviar.</p>
          <form className="mt-8 grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); window.open(waLink(msg, number.replace(/\D/g, "")), "_blank"); }}>
            <label className="grid gap-1 text-sm">Nombre<input required className={field} value={f.nombre} onChange={set("nombre")} /></label>
            <label className="grid gap-1 text-sm">Empresa / Proyecto<input className={field} value={f.empresa} onChange={set("empresa")} /></label>
            <label className="grid gap-1 text-sm">Categoría
              <select className={field} value={f.categoria} onChange={(e) => setF({ ...f, categoria: e.target.value, subitem: "" })}>
                <option value="">Selecciona…</option>
                {CATEGORIES.map((c) => <option key={c.id}>{c.name}</option>)}
              </select>
            </label>
            <label className="grid gap-1 text-sm">Subítem de interés
              <select className={field} value={f.subitem} onChange={set("subitem")} disabled={!subs.length}>
                <option value="">Selecciona…</option>
                {subs.map((s) => <option key={s.id}>{s.name}</option>)}
              </select>
            </label>
            <fieldset className="sm:col-span-2">
              <legend className="mb-1 text-sm">Tipo de plataforma</legend>
              <div className="flex flex-wrap gap-2">
                {PLATFORMS.map((p) => (
                  <button type="button" key={p} onClick={() => setF({ ...f, plataforma: p })} aria-pressed={f.plataforma === p}
                    className={`rounded-lg border px-4 py-1.5 text-sm ${f.plataforma === p ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}>{p}</button>
                ))}
              </div>
            </fieldset>
            <label className="grid gap-1 text-sm sm:col-span-2">Breve descripción<textarea rows={3} className={field} value={f.descripcion} onChange={set("descripcion")} /></label>
            <label className="grid gap-1 text-sm sm:col-span-2">Número de WhatsApp de SOLUTORRES<input className={`${field} font-mono`} value={number} onChange={(e) => setNumber(e.target.value)} /></label>
            <button type="submit" className={`${waBtn} py-3 sm:col-span-2`}><WhatsAppIcon /> Enviar por WhatsApp</button>
          </form>
        </div>
        <div className="self-start rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-24">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Vista previa del mensaje</p>
          <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-whatsapp/10 p-4 font-sans text-sm">{msg}</pre>
        </div>
      </div>
    </section>
  );
}
