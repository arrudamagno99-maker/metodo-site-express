import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "primary-on-dark";

const styles: Record<Variant, string> = {
  primary:
    "bg-electric text-white hover:bg-navy focus-visible:outline-electric",
  "primary-on-dark":
    "bg-electric text-white hover:bg-white hover:text-navy focus-visible:outline-white",
  secondary:
    "bg-transparent text-electric border border-electric hover:bg-electric hover:text-white focus-visible:outline-electric",
};

export default function CtaButton({
  href = "https://pay.kiwify.com.br/R7a3uqa",
  children,
  variant = "primary",
  className = "",
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-full px-8 py-4 text-base font-semibold transition-colors duration-200 outline-offset-2 ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
