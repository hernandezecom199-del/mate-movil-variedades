import { Link } from "@tanstack/react-router";
export interface PolicySection {
  title: string;
  text: string;
}
export function PolicyPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: PolicySection[];
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link to="/ayuda" className="text-xs text-muted-foreground">
        Centro de ayuda
      </Link>
      <h1 className="mt-4 text-3xl font-bold">{title}</h1>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{intro}</p>
      <p className="mt-5 rounded-lg border border-dashed bg-surface p-4 text-sm text-muted-foreground">
        La tienda está en preparación. Las condiciones comerciales que requieren confirmación no se
        presentan como promesas de venta.
      </p>
      <div className="mt-8 space-y-7">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-lg font-semibold">{section.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{section.text}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
