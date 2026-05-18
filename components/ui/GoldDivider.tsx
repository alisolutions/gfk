import { cn } from "@/lib/utils";

export function GoldDivider({ className }: { className?: string }) {
  return (
    <hr className={cn("gold-rule w-full my-12", className)} />
  );
}
