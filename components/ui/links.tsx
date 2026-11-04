import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type LinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** Opens in a new tab, and says so to screen readers. */
  external?: boolean;
  onClick?: () => void;
};

export function NewTabNote() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}

/** next/link for pages and sections, a plain anchor for everything else. */
export function SmartLink({ href, children, className, external, onClick }: LinkProps) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {children}
        <NewTabNote />
      </a>
    );
  }
  if (href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

function Arrow() {
  return (
    <ArrowUpRight
      aria-hidden
      className="h-3.5 w-3.5 transition-transform duration-200 ease-(--ease-soft) group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      strokeWidth={2}
    />
  );
}

const coralBase =
  "group inline-flex items-center justify-center gap-1.5 rounded-full bg-coral font-medium text-navy no-underline transition-[background-color,transform] duration-200 ease-(--ease-soft) hover:bg-coral-bright active:scale-[0.98]";

/** The primary action. Navy text, because cream on coral fails contrast. */
export function CoralLink({ arrow = true, className, children, ...props }: LinkProps & { arrow?: boolean }) {
  return (
    <SmartLink {...props} className={cn(coralBase, "min-h-11 px-5 text-[15px]", className)}>
      <span>{children}</span>
      {arrow && <Arrow />}
    </SmartLink>
  );
}

/** The secondary action beside a coral button. */
export function ArrowLink({ className, children, ...props }: LinkProps) {
  return (
    <SmartLink
      {...props}
      className={cn(
        "group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium no-underline transition-colors duration-200 hover:text-peach",
        className,
      )}
    >
      <span>{children}</span>
      <Arrow />
    </SmartLink>
  );
}

/** An inline text link. Underlined at rest, the underline warms on hover. */
export function TextLink({ className, children, ...props }: LinkProps) {
  return (
    <SmartLink
      {...props}
      className={cn(
        "underline decoration-current/50 decoration-1 underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-coral",
        className,
      )}
    >
      {children}
    </SmartLink>
  );
}
