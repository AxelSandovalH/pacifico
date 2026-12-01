import Image from "next/image";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <Image
      src="/brand/logo-mark.png"
      alt="Pacífico"
      width={64}
      height={64}
      className={className}
      priority
    />
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-lg font-semibold tracking-tight text-foreground">
          Pac&iacute;fico
        </span>
        <span className="hidden text-[10px] uppercase tracking-[0.25em] text-muted sm:inline">
          Software Consultancy
        </span>
      </span>
    </span>
  );
}
