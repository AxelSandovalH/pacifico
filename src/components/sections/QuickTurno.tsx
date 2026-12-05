import { quickTurnoPoints } from "@/content/site";
import { Section, SectionHead } from "@/components/ui/Section";
import { ProductActions } from "@/components/ui/Links";
import { ChatDemo } from "@/components/visuals/ChatDemo";

export function QuickTurno() {
  return (
    <Section id="quickturno" labelledBy="quickturno-t">
      <SectionHead
        id="quickturno-t"
        label="QuickTurno"
        color="#a78bfa"
        title="Tu WhatsApp contesta y agenda solo."
        aside="Una recepcionista que trabaja las 24 horas. Elige un giro y mírala atender."
        action={<ProductActions site="https://www.quickturno.app" color="#7c3aed" linkColor="#c4b5fd" interes="quickturno" />}
      />
      <div className="wrap mt-14 md:mt-16">
        <div className="relative isolate grid items-center gap-12 overflow-hidden rounded-[28px] bg-[#0c0a14] p-6 ring-1 ring-[#7c3aed]/20 sm:p-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:p-16">
          <div aria-hidden className="absolute -left-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-[#7c3aed]/25 blur-[120px]" />
          <ul className="space-y-6">
            {quickTurnoPoints.map(([lead, rest]) => (
              <li key={lead} className="border-l border-[#a78bfa]/40 pl-5" data-fade>
                <p className="t-card">{lead}</p>
                <p className="mt-1.5 text-[17px] leading-snug text-haze">{rest}</p>
              </li>
            ))}
          </ul>
          <div data-nobuild>
            <ChatDemo />
          </div>
        </div>
      </div>
    </Section>
  );
}
