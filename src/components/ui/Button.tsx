import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: ButtonProps) {
  const styles = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    light:
      "inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-[15px] font-semibold text-primary transition-colors hover:bg-teal-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
  } as const;

  const isHash = href.startsWith("#");

  if (isHash) {
    return (
      <a href={href} className={cn(styles[variant], className)}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(styles[variant], className)}>
      {children}
    </Link>
  );
}
