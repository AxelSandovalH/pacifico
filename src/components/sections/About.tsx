import { team } from "@/content/site";
import { Section, SectionHead } from "@/components/ui/Section";

function initials(name: string) {
  return name
    .split(" ")
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

export function About() {
  return (
    <Section id="nosotros" labelledBy="nosotros-t">
      <SectionHead
        id="nosotros-t"
        label="Nosotros"
        title="Software a la medida, hecho en Manzanillo."
        aside="Somos una empresa manzanillense de desarrollo de software. Un equipo pequeño de ingenieros que construye y opera sus propios productos, así que pensamos como dueños."
      />
      <div className="wrap mt-14 md:mt-16">
        {/* Identidad: de dónde somos, dibujado en vez de fotografiado */}
        <div className="relative isolate overflow-hidden rounded-[28px] bg-[#04070d] px-6 pb-36 pt-10 ring-1 ring-white/[0.08] sm:px-12 sm:pb-44 sm:pt-14" data-fade>
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_80%_at_85%_0%,rgba(4,87,234,0.28)_0%,transparent_65%),radial-gradient(50%_60%_at_0%_100%,rgba(20,184,166,0.16)_0%,transparent_70%)]" />
          <p className="label text-sky">Orgullosamente manzanillenses</p>
          <p className="display mt-4 text-[52px] leading-[0.95] sm:text-[88px] lg:text-[112px]">
            Manzanillo, <span className="text-grad">Colima.</span>
          </p>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-haze sm:text-[19px]">
            Del Pacífico mexicano para negocios que no se detienen.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[13px] text-mist/70">
            <li className="tabular-nums">19.05° N · 104.31° W</li>
            <li>Costa del Pacífico</li>
            <li>Para negocios de todo México</li>
          </ul>
          <Waves />
        </div>
        <ul className="mt-10 grid sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
          {team.map(({ name, role }) => (
            <li key={name} className="flex items-center gap-4 border-t border-white/10 py-5" data-fade>
              <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky/15 text-sm font-semibold text-sky">
                {initials(name)}
              </span>
              <span>
                <span className="block text-[17px] font-medium leading-snug">{name}</span>
                <span className="block text-sm text-haze">{role}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** Olas de línea que avanzan despacio al pie de la tarjeta */
function Waves() {
  const wave = (y: number, a: number) => {
    let d = `M0 ${y} Q50 ${y - a} 100 ${y}`;
    for (let x = 200; x <= 2400; x += 100) d += ` T${x} ${y}`;
    return d;
  };
  const lines = [
    { y: 40, a: 10, o: 0.5, s: "28s" },
    { y: 62, a: 14, o: 0.35, s: "36s" },
    { y: 86, a: 9, o: 0.22, s: "22s" },
    { y: 108, a: 16, o: 0.12, s: "44s" },
  ];
  return (
    <svg aria-hidden viewBox="0 0 1200 130" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 -z-10 h-32 w-full sm:h-40">
      {lines.map((l) => (
        <path key={l.y} d={wave(l.y, l.a)} fill="none" stroke="#5b93ff" strokeOpacity={l.o} strokeWidth={1.4} vectorEffect="non-scaling-stroke" className="wave-drift" style={{ animationDuration: l.s }} />
      ))}
    </svg>
  );
}
