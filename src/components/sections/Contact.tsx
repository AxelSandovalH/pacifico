import { bookingUrl, contactEmail } from "@/content/site";
import { PillLink } from "@/components/ui/Links";

export function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-t" className="scroll-mt-14 pb-24 md:pb-32">
      <div className="wrap">
        <div className="relative isolate overflow-hidden rounded-[28px] bg-card px-6 py-24 text-center sm:py-32">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(61,139,255,0.28)_0%,transparent_70%)]" />
          <p className="label label-slash text-haze">Contacto</p>
          <h2 id="contacto-t" className="display t-section mx-auto mt-4 max-w-[16ch]" data-fade>
            Hablemos de tu operación.
          </h2>
          <p className="t-sub mx-auto mt-5 max-w-xl text-haze" data-fade>
            Elige el día y la hora que te acomoden. Cuéntanos cómo funciona tu negocio y te proponemos el sistema que necesitas.
          </p>
          <div className="mt-10 flex flex-col items-center gap-5" data-fade>
            <PillLink href={bookingUrl} size="lg" external>
              Agenda una llamada
            </PillLink>
            <a href={`mailto:${contactEmail}`} className="-my-3 inline-block py-3 text-[15px] text-haze transition hover:text-mist">
              {contactEmail}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
