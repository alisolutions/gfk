import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  subtext?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({ eyebrow, heading, subtext, align = 'left', className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12", align === 'center' ? 'text-center mx-auto' : 'text-left', className)}>
      {eyebrow && (
        <span className="block font-mono uppercase tracking-widest text-gold text-xs mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="font-heading text-4xl md:text-5xl font-semibold mb-4 text-inherit">
        {heading}
      </h2>
      {subtext && (
        <p className="font-body text-slate text-lg max-w-2xl mx-auto md:mx-0">
          {subtext}
        </p>
      )}
    </div>
  );
}
