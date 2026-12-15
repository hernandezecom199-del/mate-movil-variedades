import { createFileRoute } from "@tanstack/react-router";
import { store } from "@/data/store";
import { Benefits } from "@/components/home/Benefits";
import { pageMeta } from "@/utils/seo";
export const Route = createFileRoute("/nosotros")({
  head: () => ({ meta: pageMeta({ title: "Quiénes somos", description: store.description }) }),
  component: AboutPage,
});
function AboutPage() {
  return (
    <>
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-buy">
          Sobre Tienda online
        </p>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{store.about.title}</h1>
        <div className="mt-7 space-y-4 text-sm leading-relaxed text-muted-foreground">
          {store.about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <section className="mt-10">
          <h2 className="text-2xl font-bold">Nuestra misión</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Hacer que encontrar y elegir productos para el día a día sea simple, con información
            clara y atención cercana.
          </p>
          <h2 className="mt-8 text-2xl font-bold">Nuestro equipo directivo</h2>
          <ul className="mt-5 grid grid-cols-2 gap-4">
            {store.leadership.map((person) => (
              <li key={person.name} className="rounded-xl border p-4 sm:p-5">
                <span className="flex size-12 items-center justify-center rounded-full bg-surface text-sm font-bold">
                  {person.initials}
                </span>
                <h3 className="mt-4 text-sm font-semibold">{person.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{person.role}</p>
              </li>
            ))}
          </ul>
        </section>
        <p className="mt-8 rounded-lg border border-dashed p-4 text-xs text-muted-foreground">
          Los datos legales de la empresa responsable se publicarán antes de habilitar las ventas.
        </p>
      </div>
      <Benefits />
    </>
  );
}
