import { cn } from "@/lib/utils";

export function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <span className={cn("inline-flex items-center px-3 py-1 rounded-full border border-border text-slate font-mono text-xs uppercase bg-white", className)}>
      {children}
    </span>
  );
}
