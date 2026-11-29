import { Link } from "@tanstack/react-router";
import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";
import { availabilityLabel, type Availability } from "@/content/status";
import type { AppPath } from "@/content/navigation";

export const buttonStyles = cva(
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[transform,background-color,box-shadow,color] duration-(--dur-fast) ease-brand active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-gradient-brand text-primary-foreground shadow-lift hover:-translate-y-0.5",
        secondary: "border border-input bg-card text-foreground hover:border-primary hover:text-primary",
        ghostDark: "border border-navy-foreground/25 text-navy-foreground hover:bg-navy-foreground/10",
        light: "bg-navy-foreground text-navy hover:-translate-y-0.5",
        link: "px-0 text-primary underline-offset-4 hover:underline",
      },
      size: { sm: "h-9 px-4 text-sm", md: "h-11 px-6 text-sm", lg: "h-13 px-7 text-base" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type BtnProps = VariantProps<typeof buttonStyles> & { to: AppPath; children: ReactNode; className?: string; hash?: string };
export function CtaLink({ to, children, variant, size, className, hash }: BtnProps) {
  return (
    <Link to={to as "/"} {...(hash ? { hash } : {})} className={cn(buttonStyles({ variant, size }), className)}>
      {children}
    </Link>
  );
}

export function Eyebrow({ children, className, dark }: { children: ReactNode; className?: string; dark?: boolean | undefined }) {
  return (
    <p className={cn("inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em]", dark ? "text-navy-foreground/70" : "text-primary", className)}>
      <span aria-hidden className="h-px w-6 bg-current" />
      {children}
    </p>
  );
}

export function StatusBadge({ status, className }: { status: Availability; className?: string }) {
  const tone =
    status === "disponible" ? "bg-success-soft text-success" :
    status === "en-desarrollo" ? "bg-secondary text-secondary-foreground" :
    "bg-warning-soft text-warning";
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold", tone, className)}>
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {availabilityLabel[status]}
    </span>
  );
}

/** Permanent label for simulated UI. */
export function DemoTag({ className, children = "Demostración · datos ficticios" }: { className?: string; children?: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border border-dashed border-primary/50 bg-card/90 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-primary", className)}>
      <FlaskConical aria-hidden className="size-3" />
      {children}
    </span>
  );
}

export function Section({ children, className, dark, id, labelledBy }: { children: ReactNode; className?: string; dark?: boolean; id?: string; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative py-20 md:py-32", dark && "bg-navy text-navy-foreground", className)}>
      {children}
    </section>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 md:px-8", className)}>{children}</div>;
}

export function SectionTitle({ id, eyebrow, title, lead, dark, className }: { id?: string; eyebrow?: string; title: ReactNode; lead?: ReactNode; dark?: boolean; className?: string }) {
  return (
    <div className={cn("max-w-3xl", className)} data-reveal>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2 id={id} className="mt-4 font-display-tight text-4xl font-semibold md:text-6xl">{title}</h2>
      {lead && <p className={cn("mt-6 text-lg leading-relaxed", dark ? "text-navy-foreground/75" : "text-muted-foreground")}>{lead}</p>}
    </div>
  );
}

export function seo(title: string, description: string) {
  const full = `${title} · ACERCA`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
