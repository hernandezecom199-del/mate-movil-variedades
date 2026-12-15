import { Headset, RefreshCw, ShieldCheck, Truck } from "lucide-react";
import { store, type StoreBenefitIcon } from "@/data/store";

const icons = {
  truck: Truck,
  shield: ShieldCheck,
  refresh: RefreshCw,
  headset: Headset,
} satisfies Record<StoreBenefitIcon, typeof Truck>;
export function Benefits() {
  return (
    <section aria-label="Beneficios de la tienda" className="border-y">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:gap-8">
        {store.benefits.map((benefit) => {
          const Icon = icons[benefit.icon];
          return (
            <div key={benefit.title} className="flex flex-col gap-3 lg:flex-row">
              <Icon className="size-7 shrink-0" strokeWidth={1.4} />
              <div>
                <h3 className="text-sm font-semibold">{benefit.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{benefit.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
