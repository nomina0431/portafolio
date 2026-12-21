import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Moon,
  Sun,
  Menu,
  X,
  ArrowRight,
  Layers,
  Server,
  Database,
  Workflow,
  MonitorSmartphone,
  ShieldCheck,
  ClipboardList,
  Code2,
  Rocket,
  LifeBuoy,
  BookOpen,
  ExternalLink,
  UserPlus,
  ChevronDown,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Logo } from "@/components/site/Logo";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { CATEGORIES, type Category, type Sub } from "@/data/catalog";
import {
  buildQuoteMessage,
  categoryMessage,
  moduleMessage,
  waLink,
  WHATSAPP_NUMBER,
  type Quote,
} from "@/lib/whatsapp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SOLUTORRES —- Sistemas y aplicaciones a la medida" },
      {
        name: "description",
        content:
          "Catálogo de soluciones a la medida: administrativos, operacionales, apuestas y construcción. Cotiza por WhatsApp.",
      },
      { property: "og:title", content: "SOLUTORRES — Sistemas y aplicaciones a la medida" },
      {
        property: "og:description",
        content: "Análisis de sistemas y desarrollo full-stack: web, escritorio, móvil y APIs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#inicio", label: "Inicio" },
  { href: "#soluciones", label: "Categorías y Soluciones" },
  { href: "#portafolio", label: "Portafolio" },
  { href: "#stack", label: "Arquitectura y Stack" },
  { href: "#proceso", label: "Proceso de Trabajo" },
];

type PortfolioApp = {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  url: string;
  pdfUrl?: string;
  summary: string;
  highlights: string[];
  steps: { step: string; title: string; summary: string }[];
};

const PORTFOLIO_APPS: PortfolioApp[] = [
  {
    id: "soluaprende",
    name: "Soluaprende · Aula Virtual IA",
    subtitle: "Aplicación web educativa con IA",
    category: "Educación · IA",
    url: "https://soluaprende.lovable.app/",
    pdfUrl: "/Tutorial-Aula-Virtual-IA.pdf",
    summary:
      "Reúne un pizarrón interactivo por pasos, tutoría contextualizada por materia y año, resolución de ejercicios adjuntos y organización de cronograma por lapsos. Puedes explorar las clases de muestra sin ingresar; para guardar avance, consultar tu cronograma y conversar con el profesor, crea tu cuenta.",
    highlights: [
      "Pizarrón virtual paso a paso con voz y velocidad",
      "Matemática, Física y Química (1.º a 6.º año)",
      "Asistente IA con adjuntos (hasta 3 archivos / 10 MB)",
      "Cronograma por lapsos y seguimiento de progreso",
      "Programa oficial y guía descargable en PDF",
    ],
    steps: [
      {
        step: "01/06",
        title: "Crea tu cuenta y elige tu año",
        summary:
          "Abre la app, pulsa Ingresar y selecciona Crear cuenta (nombre, correo, contraseña de al menos 8 caracteres, materia y año de 1.º a 6.º) o continúa con Google/Lovable. Si aparece Revisa tu correo, confirma desde el enlace.",
      },
      {
        step: "02/06",
        title: "Explora tu aula y cambia de materia",
        summary:
          "Desde Mi aula puedes probar clases de muestra sin iniciar sesión, cambiar entre Matemática, Física y Química, ajustar el año escolar y revisar el objetivo y el recorrido antes de empezar.",
      },
      {
        step: "03/06",
        title: "Estudia en la pizarra, a tu ritmo",
        summary:
          "Controla reproducción/pausa, paso anterior/siguiente, velocidad de lectura, narración por voz, reinicio y pantalla completa. Con sesión iniciada usa Guardar progreso, Completar clase o Personalizar con IA.",
      },
      {
        step: "04/06",
        title: "Pregunta al profesor y adjunta ejercicios",
        summary:
          "Inicia sesión, entra a Asistente IA y abre Nueva conversación. Adjunta hasta 3 archivos (PDF, TXT, PNG, JPG o WEBP; máximo 10 MB en total) y pide explicaciones o resoluciones paso a paso.",
      },
      {
        step: "05/06",
        title: "Organiza tus temas y revisa tu progreso",
        summary:
          "En Cronograma sincroniza el programa oficial con Actualizar programa, filtra por Lapso 1, 2 o 3, cambia estados (Pendiente, En curso, Completado) y revisa tus clases guardadas en Mi progreso.",
      },
      {
        step: "06/06",
        title: "Programa oficial y ayuda rápida",
        summary:
          "Consulta Programa de estudio para ver el contenido disponible. Los administradores cargan y procesan el PDF oficial; cualquier usuario puede descargar la guía en PDF para leerla sin conexión.",
      },
    ],
  },
];

const waBtn =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 py-2.5 text-sm font-semibold text-whatsapp-foreground transition active:scale-[0.98] hover:brightness-110";

function Index() {
  const [selected, setSelected] = useState<{ cat: Category; sub: Sub } | null>(null);
  const [activeApp, setActiveApp] = useState<PortfolioApp | null>(null);
  const [quotePreset, setQuotePreset] = useState<{ cat: string; sub: string }>({ cat: "", sub: "" });

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-primary/20">
      <Navbar onSelectApp={setActiveApp} />
      <main>
        <Hero />
        <Catalog onOpen={setSelected} />
        <Portfolio onOpenApp={setActiveApp} />
        <Capabilities />
        <Process />
        <QuoteForm preset={quotePreset} />
      </main>
      <footer className="border-t border-border px-4 py-8 pb-24 text-center text-xs text-muted-foreground sm:pb-8 sm:text-sm">
        © {new Date().getFullYear()} SOLUTORRES · Análisis de Sistemas y Desarrollo Full-Stack
      </footer>

      {/* Botón flotante optimizado para pulgar en móvil */}
      <a
        href={waLink("Hola SOLUTORRES, quisiera información sobre un sistema a la medida.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Escribir por WhatsApp"
        className="fixed bottom-4 right-4 z-50 flex h-13 items-center gap-2 rounded-full bg-whatsapp px-4 text-sm font-semibold text-whatsapp-foreground shadow-lg shadow-whatsapp/30 transition active:scale-95 hover:scale-105 sm:size-14 sm:justify-center sm:px-0"
      >
        <WhatsAppIcon className="size-6 sm:size-7" />
        <span className="sm:hidden">WhatsApp</span>
      </a>

      <DetailDialog
        selected={selected}
        onClose={() => setSelected(null)}
        onOpen={setSelected}
        onQuote={(cat, sub) => {
          setQuotePreset({ cat, sub });
          setSelected(null);
          setTimeout(() => {
            document.getElementById("cotizar")?.scrollIntoView({ behavior: "smooth" });
          }, 120);
        }}
      />

      <AppDetailDialog app={activeApp} onClose={() => setActiveApp(null)} />
    </div>
  );
}

function Navbar({ onSelectApp }: { onSelectApp: (app: PortfolioApp) => void }) {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // Bloquea el scroll del fondo cuando el menú móvil está abierto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const appId = e.target.value;
    if (!appId) return;
    const found = PORTFOLIO_APPS.find((a) => a.id === appId);
    if (found) {
      onSelectApp(found);
      setOpen(false);
    }
    e.target.value = "";
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <nav className="mx-auto flex h-15 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16">
        <Logo />

        <div className="hidden items-center gap-5 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm text-muted-foreground transition hover:text-foreground"
            >
              {n.label}
            </a>
          ))}

          {/* Selector de Apps disponibles */}
          <div className="relative">
            <select
              defaultValue=""
              onChange={handleSelectChange}
              aria-label="Seleccionar aplicación disponible"
              className="h-9 appearance-none rounded-xl border border-primary/40 bg-primary/10 pl-3 pr-8 text-sm font-medium text-foreground outline-hidden transition hover:border-primary focus:ring-2 focus:ring-ring"
            >
              <option value="" disabled>
                Nuestras Apps…
              </option>
              {PORTFOLIO_APPS.map((app) => (
                <option key={app.id} value={app.id}>
                  {app.name}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-primary" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDark(!dark)}
            aria-label={dark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
            className="grid size-10 place-items-center rounded-xl border border-border active:scale-95 hover:bg-secondary"
          >
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>

          <a href="#cotizar" className={`${waBtn} hidden sm:inline-flex`}>
            <WhatsAppIcon /> Cotizar por WhatsApp
          </a>

          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            className="grid size-10 place-items-center rounded-xl border border-border active:scale-95 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-background px-4 py-4 shadow-xl lg:hidden">
          <div className="flex flex-col divide-y divide-border/60">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-3.5 text-base font-medium transition active:text-primary"
              >
                {n.label}
              </a>
            ))}
          </div>

          {/* Selector de Apps en móvil */}
          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Apps disponibles
            </label>
            <div className="relative">
              <select
                defaultValue=""
                onChange={handleSelectChange}
                className="min-h-11 w-full appearance-none rounded-xl border border-primary/40 bg-primary/10 pl-3.5 pr-9 text-base font-medium outline-hidden focus:ring-2 focus:ring-ring"
              >
                <option value="" disabled>
                  Selecciona una app para ver qué hace…
                </option>
                {PORTFOLIO_APPS.map((app) => (
                  <option key={app.id} value={app.id}>
                    {app.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-primary" />
            </div>
          </div>

          <a href="#cotizar" onClick={() => setOpen(false)} className={`${waBtn} mt-4 w-full`}>
            <WhatsAppIcon /> Cotizar por WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const total = CATEGORIES.reduce((a, c) => a + c.items.length, 0);
  return (
    <section id="inicio" className="relative overflow-hidden bg-grid pt-24 pb-14 sm:pt-32 sm:pb-20">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[360px] w-[600px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl sm:h-[480px] sm:w-[900px]" />
      <div className="relative mx-auto max-w-7xl px-4">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs text-muted-foreground">
          <span className="size-2 shrink-0 rounded-full bg-whatsapp" />
          <span>Analista de Sistemas · Desarrollador Full-Stack</span>
        </p>

        <h1 className="mt-5 max-w-4xl font-display text-3xl font-bold leading-[1.1] tracking-tight sm:mt-6 sm:text-5xl lg:text-7xl">
          Software a la medida que <span className="text-brand">resuelve tu operación</span>, no la complica.
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
          SOLUTORRES diseña y construye sistemas web, de escritorio, móviles y APIs: desde la arquitectura y la base de datos hasta la interfaz final.
        </p>

        {/* Botones apilados en móvil para máxima comodidad táctil */}
        <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
          <a
            href="#soluciones"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition active:scale-[0.98] hover:brightness-110"
          >
            Explorar soluciones <ArrowRight className="size-4" />
          </a>
          <a href="#cotizar" className={`${waBtn} min-h-12 px-5 py-3`}>
            <WhatsAppIcon /> Cotizar ahora
          </a>
        </div>

        <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-4 sm:gap-4">
          {[
            [String(CATEGORIES.length), "Rubros"],
            [String(total), "Módulos"],
            ["4", "Plataformas"],
            ["100%", "A la medida"],
          ].map(([v, l]) => (
            <div key={l} className="rounded-xl border border-border bg-card/70 p-3.5 sm:p-4">
              <dt className="text-xs text-muted-foreground">{l}</dt>
              <dd className="mt-0.5 font-display text-2xl font-bold sm:text-3xl">{v}</dd>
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
      .map((c) => ({
        cat: c,
        items: c.items.filter((i) => !term || norm(`${i.name} ${i.desc} ${c.name}`).includes(term)),
      }))
      .filter((g) => g.items.length);
  }, [filter, q]);

  return (
    <section id="soluciones" className="mx-auto max-w-7xl px-4 py-14 sm:py-20">
      <h2 className="font-display text-2xl font-bold sm:text-4xl">Categorías y Soluciones</h2>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
        Filtra por rubro o busca por palabra clave. Toca cualquier módulo para ver qué resuelve.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:mt-8 md:flex-row md:items-center md:justify-between">
        {/* Carrusel horizontal de chips en móvil para no ocupar altura excesiva */}
        <div
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
        >
          {[{ id: "todos", name: "Todos" }, ...CATEGORIES].map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={`min-h-10 shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition active:scale-95 ${
                filter === c.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card/50 hover:bg-secondary"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* text-base en móvil evita zoom automático de iOS */}
        <label className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ej. inventario, nómina, límites…"
            aria-label="Buscar soluciones"
            className="min-h-11 w-full rounded-xl border border-input bg-card py-2.5 pl-10 pr-9 text-base outline-hidden focus:ring-2 focus:ring-ring sm:text-sm"
          />
          {q && (
            <button
              type="button"
              onClick={() => setQ("")}
              aria-label="Limpiar búsqueda"
              className="absolute right-2.5 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-secondary"
            >
              <X className="size-4" />
            </button>
          )}
        </label>
      </div>

      {groups.length === 0 && (
        <p className="mt-12 text-center text-sm text-muted-foreground sm:text-base">
          No hay módulos que coincidan con “{q}”.
        </p>
      )}

      <div className="mt-8 space-y-12 sm:mt-10 sm:space-y-14">
        {groups.map(({ cat, items }) => (
          <div key={cat.id}>
            <div className="flex flex-col gap-2 border-b border-border pb-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0">
                <h3 className="font-display text-xl font-semibold sm:text-2xl">{cat.name}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">{cat.tagline}</p>
              </div>
              <a
                href={waLink(categoryMessage(cat.name))}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-whatsapp/10 px-3 py-1.5 text-xs font-semibold text-whatsapp transition active:scale-95 hover:bg-whatsapp/20 sm:bg-transparent sm:px-0 sm:py-0 sm:text-sm sm:hover:underline"
              >
                <WhatsAppIcon className="size-4" />
                <span>Consultar rubro {cat.name}</span>
              </a>
            </div>

            <div className="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => onOpen({ cat, sub })}
                  className="group flex flex-col justify-between rounded-xl border border-border bg-card p-4 text-left transition active:scale-[0.99] sm:p-5 sm:hover:-translate-y-0.5 sm:hover:border-primary/60 sm:hover:shadow-lg sm:hover:shadow-primary/10"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                      {cat.name}
                    </span>
                    <h4 className="mt-1.5 font-display text-base font-semibold leading-snug sm:mt-2 sm:text-lg">
                      {sub.name}
                    </h4>
                    <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground sm:mt-2">
                      {sub.desc}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Ver detalle{" "}
                    <ArrowRight className="size-3.5 transition group-hover:translate-x-1" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Portfolio({ onOpenApp }: { onOpenApp: (app: PortfolioApp) => void }) {
  return (
    <section id="portafolio" className="mx-auto max-w-7xl px-4 py-14 sm:py-20">
      <div className="flex flex-col gap-2 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            Portafolio · Apps en producción
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold sm:text-4xl">
            Nuestras Aplicaciones
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">Explora qué hace cada app y su tutorial</p>
      </div>

      <div className="mt-6 space-y-6">
        {PORTFOLIO_APPS.map((app) => (
          <div key={app.id} className="rounded-2xl border border-border bg-card p-5 sm:p-7">
            <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr] lg:items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {app.category}
                </span>
                <h3 className="mt-1 font-display text-xl font-semibold sm:text-2xl">
                  {app.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {app.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {app.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap lg:flex-col">
                <button
                  type="button"
                  onClick={() => onOpenApp(app)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition active:scale-[0.98] hover:brightness-110"
                >
                  <BookOpen className="size-4" /> Ver tutorial y detalles
                </button>

                <a
                  href={app.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-semibold transition active:scale-[0.98] hover:bg-secondary"
                >
                  Ir a la app <ExternalLink className="size-4" />
                </a>

                <a
                  href={app.url}
                  target="_blank"
                  rel="noreferrer"
                  className={waBtn}
                >
                  <UserPlus className="size-4" /> Registrarse
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function AppDetailDialog({
  app,
  onClose,
}: {
  app: PortfolioApp | null;
  onClose: () => void;
}) {
  if (!app) return null;

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="w-[calc(100vw-1.5rem)] max-h-[88dvh] overflow-y-auto rounded-2xl p-5 sm:max-w-2xl sm:p-6">
        <DialogHeader className="text-left">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            {app.category} · {app.subtitle}
          </span>
          <DialogTitle className="font-display text-xl sm:text-2xl">
            {app.name}
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed">
            {app.summary}
          </DialogDescription>
        </DialogHeader>

        <div>
          <h4 className="mb-2 text-sm font-semibold">Qué incluye</h4>
          <div className="flex flex-wrap gap-2">
            {app.highlights.map((h) => (
              <span
                key={h}
                className="rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-medium"
              >
                {h}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-2 text-sm font-semibold">
            Tutorial rápido (para registrarte, entra a la app y pulsa Ingresar → Crear cuenta)
          </h4>
          <ol className="space-y-2.5">
            {app.steps.map((item) => (
              <li
                key={item.step}
                className="rounded-xl border border-border bg-secondary/40 p-3.5"
              >
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span className="font-mono text-primary">PASO {item.step}</span>
                  <span className="text-foreground">{item.title}</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-2 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          <a
            href={app.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
          >
            Ir a la app y registrarme <ExternalLink className="size-4" />
          </a>
          {app.pdfUrl && (
            <a
              href={app.pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border px-4 py-2.5 text-sm font-medium transition hover:bg-secondary"
            >
              Descargar guía PDF
            </a>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function DetailDialog({
  selected,
  onClose,
  onOpen,
  onQuote,
}: {
  selected: { cat: Category; sub: Sub } | null;
  onClose: () => void;
  onOpen: (s: { cat: Category; sub: Sub }) => void;
  onQuote: (cat: string, sub: string) => void;
}) {
  if (!selected) return null;
  const { cat, sub } = selected;
  const related = cat.items.filter((i) => i.id !== sub.id).slice(0, 3);

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="w-[calc(100vw-1.5rem)] max-h-[88dvh] overflow-y-auto rounded-2xl p-5 sm:max-w-xl sm:p-6">
        <DialogHeader className="text-left">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            {cat.name}
          </span>
          <DialogTitle className="font-display text-xl leading-snug sm:text-2xl">
            {sub.name}
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed">
            {sub.desc}
          </DialogDescription>
        </DialogHeader>

        <div>
          <h4 className="text-sm font-semibold">Casos de uso reales</h4>
          <ul className="mt-2 space-y-2">
            {sub.cases.map((c) => (
              <li
                key={c}
                className="rounded-xl border border-border bg-secondary/50 px-3.5 py-2.5 text-sm leading-snug"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold">Módulos relacionados</h4>
          <div className="mt-2 flex flex-wrap gap-2">
            {related.map((r) => (
              <button
                key={r.id}
                onClick={() => onOpen({ cat, sub: r })}
                className="min-h-9 rounded-full border border-border px-3.5 py-1.5 text-xs font-medium active:scale-95 hover:border-primary"
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
          <a
            href={waLink(moduleMessage(cat.name, sub.name))}
            target="_blank"
            rel="noreferrer"
            className={`${waBtn} flex-1 py-3`}
          >
            <WhatsAppIcon /> Consultar por WhatsApp
          </a>
          <button
            onClick={() => onQuote(cat.name, sub.name)}
            className="min-h-11 rounded-xl border border-border px-4 py-3 text-sm font-medium transition active:scale-[0.98] hover:bg-secondary"
          >
            Armar cotización
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

const CAPS = [
  {
    icon: ClipboardList,
    title: "Análisis de Sistemas",
    text: "Levantamiento de requerimientos con tu equipo, mapeo de procesos, casos de uso y alcance claro antes de escribir código.",
  },
  {
    icon: Database,
    title: "Bases de Datos",
    text: "Modelado relacional normalizado, índices, respaldos y migraciones seguras en PostgreSQL, MySQL o SQL Server.",
  },
  {
    icon: Layers,
    title: "Arquitectura escalable",
    text: "Capas desacopladas, módulos independientes y despliegue en la nube o en servidores propios.",
  },
  {
    icon: MonitorSmartphone,
    title: "Frontend responsivo",
    text: "Interfaces rápidas y claras con React y TypeScript, adaptadas a escritorio, tablet y móvil.",
  },
  {
    icon: Server,
    title: "Backend seguro y APIs",
    text: "APIs REST, autenticación por roles, validación estricta, bitácoras y cifrado de datos sensibles.",
  },
  {
    icon: Workflow,
    title: "Integraciones y automatización",
    text: "Conexión con bancos, facturación, WhatsApp, correo y tareas programadas que ahorran horas de trabajo.",
  },
];

function Capabilities() {
  return (
    <section id="stack" className="border-y border-border bg-card/40 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="font-display text-2xl font-bold sm:text-4xl">Arquitectura y Stack</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Frontend, Backend y Análisis de Sistemas en una sola mano: un responsable de punta a punta.
        </p>

        <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {CAPS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-5 sm:p-6">
              <div className="grid size-10 place-items-center rounded-lg bg-brand text-primary-foreground">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-3.5 font-display text-base font-semibold sm:mt-4 sm:text-lg">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:mt-2">
                {text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2 sm:mt-8">
          {[
            "React",
            "TypeScript",
            "Node.js",
            "Python",
            "C# / .NET",
            "PostgreSQL",
            "MySQL",
            "SQL Server",
            "REST APIs",
            "Electron",
            "React Native",
            "Docker",
          ].map((t) => (
            <span
              key={t}
              className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground"
            >
              {t}
            </span>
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
    <section id="proceso" className="mx-auto max-w-7xl px-4 py-14 sm:py-20">
      <h2 className="font-display text-2xl font-bold sm:text-4xl">Proceso de Trabajo</h2>
      <ol className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6">
        {STEPS.map(({ icon: Icon, t, d }, i) => (
          <li
            key={t}
            className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 sm:block sm:p-5"
          >
            <div className="flex shrink-0 items-center gap-2 sm:block">
              <span className="font-mono text-xs font-semibold text-accent">0{i + 1}</span>
              <Icon className="size-5 text-primary sm:mt-3" />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold sm:mt-3">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

const PLATFORMS = ["Web", "Escritorio", "Móvil", "API"];
const field =
  "min-h-11 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-base outline-hidden focus:ring-2 focus:ring-ring sm:text-sm";

function QuoteForm({ preset }: { preset: { cat: string; sub: string } }) {
  const [f, setF] = useState<Quote>({
    nombre: "",
    empresa: "",
    categoria: "",
    subitem: "",
    plataforma: "Web",
    descripcion: "",
  });
  const [number, setNumber] = useState(WHATSAPP_NUMBER);

  useEffect(() => {
    if (preset.cat) setF((p) => ({ ...p, categoria: preset.cat, subitem: preset.sub }));
  }, [preset]);

  const subs = CATEGORIES.find((c) => c.name === f.categoria)?.items ?? [];
  const msg = buildQuoteMessage(f);
  const set = (k: keyof Quote) => (e: { target: { value: string } }) =>
    setF({ ...f, [k]: e.target.value });

  return (
    <section id="cotizar" className="border-t border-border bg-grid py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-bold sm:text-4xl">Cotiza por WhatsApp</h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Completa los datos y se abrirá WhatsApp con un mensaje listo para enviar.
          </p>

          <form
            className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              window.open(waLink(msg, number.replace(/\D/g, "")), "_blank");
            }}
          >
            <label className="grid gap-1.5 text-sm font-medium">
              Nombre
              <input required className={field} value={f.nombre} onChange={set("nombre")} />
            </label>

            <label className="grid gap-1.5 text-sm font-medium">
              Empresa / Proyecto
              <input className={field} value={f.empresa} onChange={set("empresa")} />
            </label>

            <label className="grid gap-1.5 text-sm font-medium">
              Categoría
              <select
                className={field}
                value={f.categoria}
                onChange={(e) => setF({ ...f, categoria: e.target.value, subitem: "" })}
              >
                <option value="">Selecciona…</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id}>{c.name}</option>
                ))}
              </select>
            </label>

            <label className="grid gap-1.5 text-sm font-medium">
              Subítem de interés
              <select
                className={field}
                value={f.subitem}
                onChange={set("subitem")}
                disabled={!subs.length}
              >
                <option value="">Selecciona…</option>
                {subs.map((s) => (
                  <option key={s.id}>{s.name}</option>
                ))}
              </select>
            </label>

            <fieldset className="sm:col-span-2">
              <legend className="mb-1.5 text-sm font-medium">Tipo de plataforma</legend>
              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                {PLATFORMS.map((p) => (
                  <button
                    type="button"
                    key={p}
                    onClick={() => setF({ ...f, plataforma: p })}
                    aria-pressed={f.plataforma === p}
                    className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-medium transition active:scale-95 ${
                      f.plataforma === p
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
              Breve descripción
              <textarea
                rows={3}
                className={field}
                value={f.descripcion}
                onChange={set("descripcion")}
              />
            </label>

            <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
              Número de WhatsApp de SOLUTORRES
              <input
                type="tel"
                inputMode="tel"
                className={`${field} font-mono`}
                value={number}
                onChange={(e) => setNumber(e.target.value)}
              />
            </label>

            <button type="submit" className={`${waBtn} min-h-12 py-3 sm:col-span-2`}>
              <WhatsAppIcon /> Enviar por WhatsApp
            </button>
          </form>
        </div>

        <div className="self-start rounded-2xl border border-border bg-card p-5 sm:p-6 lg:sticky lg:top-24">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Vista previa del mensaje
          </p>
          <pre className="mt-3 whitespace-pre-wrap break-words rounded-xl bg-whatsapp/10 p-4 font-sans text-sm leading-relaxed">
            {msg}
          </pre>
        </div>
      </div>
    </section>
  );
}
```[cite: 1, 2, 3, 4, 5, 6, 7, 8, 9]
