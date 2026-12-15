import { Minus, Plus } from "lucide-react";

import { cn } from "@/lib/utils";

interface QuantitySelectorProps {
  value: number;
  max: number;
  onChange: (value: number) => void;
  size?: "sm" | "md";
  label?: string;
}

export function QuantitySelector({
  value,
  max,
  onChange,
  size = "md",
  label = "Cantidad",
}: QuantitySelectorProps) {
  const button = cn(
    "flex items-center justify-center text-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40",
    size === "md" ? "size-11" : "size-8",
  );
  return (
    <div className="inline-flex items-center rounded-lg border" role="group" aria-label={label}>
      <button
        type="button"
        className={cn(button, "rounded-l-lg")}
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label="Reducir cantidad"
      >
        <Minus className="size-4" aria-hidden />
      </button>
      <span
        aria-live="polite"
        className={cn(
          "text-center font-semibold tabular-nums",
          size === "md" ? "w-11" : "w-8 text-sm",
        )}
      >
        {value}
      </span>
      <button
        type="button"
        className={cn(button, "rounded-r-lg")}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Aumentar cantidad"
      >
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}
