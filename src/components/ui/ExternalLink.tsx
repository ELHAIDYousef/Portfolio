import type { AnchorHTMLAttributes } from "react";

/** Anchor that always opens in a new tab with safe rel (blocks reverse tabnabbing). */
export function ExternalLink({
  children,
  ...props
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel">) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
