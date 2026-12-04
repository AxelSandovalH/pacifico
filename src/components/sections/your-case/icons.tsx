/** Íconos de línea de "Tu caso", dibujados a mano para no sumar dependencias */

export type IconName = "boat" | "scissors" | "truck" | "helmet" | "box" | "check" | "x" | "arrow" | "send" | "edit" | "spark";

const paths: Record<IconName, React.ReactNode> = {
  boat: (
    <>
      <path d="M3 17l2 3h14l2-3" />
      <path d="M5 17l1.5-6h11L19 17" />
      <path d="M12 3v8M12 4l5 4h-5" />
    </>
  ),
  scissors: (
    <>
      <circle cx="6" cy="7" r="2.5" />
      <circle cx="6" cy="17" r="2.5" />
      <path d="M8.2 8.3L20 18M8.2 15.7L20 6" />
    </>
  ),
  truck: (
    <>
      <path d="M2 6h11v10H2zM13 10h4l4 3.5V16h-8" />
      <circle cx="6" cy="18" r="1.8" />
      <circle cx="17" cy="18" r="1.8" />
    </>
  ),
  helmet: (
    <>
      <path d="M3 16h18M4.5 16a7.5 7.5 0 0115 0" />
      <path d="M10 8.6V5.5h4v3.1" />
      <path d="M3 16v2h18v-2" />
    </>
  ),
  box: (
    <>
      <path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z" />
      <path d="M3.5 7.5L12 12l8.5-4.5M12 12v9" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  x: <path d="M7 7l10 10M17 7L7 17" />,
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
  send: <path d="M12 19V5M6 11l6-6 6 6" />,
  edit: <path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4" />,
  spark: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />,
};

export function Icon({ name, className = "h-5 w-5", strokeWidth = 1.7 }: { name: IconName; className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      {paths[name]}
    </svg>
  );
}
