import { Section, SectionHead } from "@/components/ui/Section";
import { ProductActions } from "@/components/ui/Links";
import { KioskScreen } from "@/components/visuals/KioskScreen";

/** Xayac: el kiosko a tres cuartos, con su video real en la pantalla */

const points = [
  { k: "Huella, RFID y cámara", t: "Cada entrada, verificada." },
  { k: "App con geolocalización", t: "Sabe quién llegó y dónde." },
  { k: "Directo a nómina", t: "Las horas se calculan sin capturar nada." },
];

export function Xayac() {
  return (
    <Section id="xayac" labelledBy="xayac-t">
      <SectionHead
        id="xayac-t"
        label="Xayac"
        color="#ff4d5e"
        title="El checador que sí sabe dónde estás."
        aside="Registra entradas con huella, tarjeta o celular, y manda las horas a la nómina."
        action={<ProductActions site="https://www.xayac.com" color="#d1132a" linkColor="#ff8a96" interes="xayac" />}
      />
      <div className="wrap mt-14 md:mt-16">
        <div className="relative isolate grid items-center gap-12 overflow-hidden rounded-[28px] bg-black p-6 ring-1 ring-[#e11d2e]/20 sm:p-12 md:grid-cols-2 lg:p-16">
          <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 h-[70vmin] w-[70vmin] -translate-y-1/2 rounded-full bg-[#e11d2e]/25 blur-[120px] md:left-[55%]" />
          <ul className="space-y-6">
            {points.map((p) => (
              <li key={p.k} className="border-l border-[#ff4d5e]/40 pl-5" data-fade>
                <p className="t-card">{p.k}</p>
                <p className="mt-1.5 text-[17px] leading-snug text-haze">{p.t}</p>
              </li>
            ))}
          </ul>
          <div className="mx-auto w-[min(100%,300px)] sm:w-[min(100%,380px)]" data-fade>
            <KioskScreen />
          </div>
        </div>
      </div>
    </Section>
  );
}
