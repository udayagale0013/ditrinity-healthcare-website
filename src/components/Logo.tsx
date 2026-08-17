import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { company } from "@/data/company";

type LogoProps = {
  variant?: "light" | "dark";
  className?: string;
  href?: string;
};

export function Logo({ variant = "light", className, href = "/" }: LogoProps) {
  const textClass = variant === "dark" ? "text-white" : "text-navy";

  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src="/logo.svg"
        alt=""
        width={36}
        height={36}
        className="h-9 w-9 shrink-0"
        priority
      />
      <span className={cn("text-lg font-bold tracking-tight sm:text-xl", textClass)}>
        <span className="font-extrabold">diTrinity</span>{" "}
        <span className={variant === "dark" ? "text-teal-accent" : "text-primary"}>
          Healthcare
        </span>
      </span>
      <span className="sr-only">{company.name}</span>
    </span>
  );

  return (
    <Link href={href} className="inline-flex focus-visible:rounded-md" aria-label={company.name}>
      {content}
    </Link>
  );
}
