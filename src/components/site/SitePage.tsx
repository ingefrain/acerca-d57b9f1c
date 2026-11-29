import { useRef, type ReactNode } from "react";
import { useScrollMotion } from "@/animations/motion";

/** Page wrapper: activates the declarative GSAP layer for its subtree. */
export function SitePage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollMotion(ref);
  return <div ref={ref}>{children}</div>;
}
