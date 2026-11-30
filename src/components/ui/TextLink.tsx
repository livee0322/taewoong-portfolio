import Link from "next/link";
import type { ComponentProps } from "react";

type TextLinkProps = ComponentProps<typeof Link> & {
  children: React.ReactNode;
  className?: string;
  arrow?: "↗" | "↑" | "←";
};

export function TextLink({ children, className = "", ...props }: TextLinkProps) {
  const linkProps = { ...props };
  delete linkProps.arrow;
  return (
    <Link className={`text-link ${className}`} {...linkProps}>
      <span>{children}</span>

    </Link>
  );
}
