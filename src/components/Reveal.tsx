import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Kept so existing callers still compile; the fade-in effect has been removed. */
  delayMs?: number;
  className?: string;
};

/** Previously faded boxes in on scroll. Now a plain wrapper so content is visible immediately. */
export default function Reveal({ children, className = "" }: RevealProps) {
  return <div className={className}>{children}</div>;
}
