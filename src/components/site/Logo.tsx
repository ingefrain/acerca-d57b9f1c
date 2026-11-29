import logo from "@/assets/acerca-logo.png.asset.json";
import logoInverse from "@/assets/acerca-logo-inverse.png.asset.json";

/** Official ACERCA logo. Never stretch: width is derived from height (683×196 source). */
export function Logo({ inverse, className = "h-9" }: { inverse?: boolean; className?: string }) {
  return (
    <img
      src={inverse ? logoInverse.url : logo.url}
      alt="ACERCA — Acerca tu negocio a tus clientes"
      width={683}
      height={196}
      className={`${className} w-auto`}
    />
  );
}
