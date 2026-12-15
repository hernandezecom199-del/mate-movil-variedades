import { cn } from "@/lib/utils";
import type { VariantSelection } from "@/types/cart";
import type { VariantGroup } from "@/types/product";

interface VariantSelectorProps {
  groups: VariantGroup[];
  selection: VariantSelection;
  onSelect: (groupId: string, optionId: string) => void;
}

/** Escolha de variantes. Opções indisponíveis aparecem riscadas e não podem ser escolhidas. */
export function VariantSelector({ groups, selection, onSelect }: VariantSelectorProps) {
  if (groups.length === 0) return null;
  return (
    <div className="space-y-4">
      {groups.map((group) => {
        const selected = group.options.find((option) => option.id === selection[group.id]);
        return (
          <div key={group.id} role="radiogroup" aria-label={group.name}>
            <p className="mb-2 text-sm">
              <span className="text-muted-foreground">{group.name}:</span>{" "}
              <strong className="font-semibold">{selected?.label ?? "selecione"}</strong>
            </p>
            <div className="flex flex-wrap gap-2">
              {group.options.map((option) => {
                const active = selected?.id === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    disabled={!option.available}
                    onClick={() => onSelect(group.id, option.id)}
                    title={option.available ? option.label : `${option.label} — indisponível`}
                    className={cn(
                      "min-h-11 rounded-lg border px-4 text-sm font-medium transition-colors",
                      active
                        ? "border-foreground bg-foreground text-background"
                        : "border-input hover:border-foreground",
                      !option.available &&
                        "cursor-not-allowed border-dashed text-muted-foreground line-through hover:border-input",
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
