import Image from "next/image";
import { banners, type Banner } from "@/content/site";
import { BotonAgenda } from "@/components/ui/Agenda";

/**
 * Un banner a pantalla completa por producto: foto (o su color de marca), el
 * nombre en grande, una línea y la salida a su propio sitio. El detalle de cada
 * producto vive en su página; aquí sólo se presenta y se lleva allá.
 */
export function ProductBanners() {
  return (
    <>
      {banners.map((b) => (
        <ProductBanner key={b.id} banner={b} />
      ))}
    </>
  );
}

function ProductBanner({ banner: b }: { banner: Banner }) {
  const dominio = new URL(b.site).hostname.replace(/^www\./, "");
  return (
    <section
      id={b.id}
      aria-labelledby={`${b.id}-t`}
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden"
      style={{ background: b.fondo }}
    >
      {b.foto ? (
        <Image
          src={b.foto.src}
          alt={b.foto.alt}
          fill
          quality={90}
          sizes="100vw"
          className="-z-20 object-cover"
          style={b.foto.position ? { objectPosition: b.foto.position } : undefined}
        />
      ) : (
        <div aria-hidden className="absolute inset-0 -z-20 grid place-items-center">
          <div
            className={
              b.arte?.tall
                ? "absolute bottom-[6%] right-[2%] h-[75vmin] w-[75vmin] rounded-full blur-[130px]"
                : "absolute right-[-10%] top-[-10%] h-[80vmin] w-[80vmin] rounded-full blur-[140px]"
            }
            style={{ background: b.color, opacity: b.arte?.tall ? 0.6 : 0.45 }}
          />
          {b.arte && b.arte.tall ? (
            <div
              className="absolute bottom-0 right-[4vw] h-[88svh] aspect-[2200/2718]"
              style={{ containerType: "size" } as React.CSSProperties}
            >
              <div
                className="absolute left-0 top-0 h-[2718px] w-[2200px] origin-top-left"
                style={{ transform: "scale(calc(100cqh / 2718px))" }}
              >
                <Image
                  src={b.arte.src}
                  alt=""
                  width={b.arte.width}
                  height={b.arte.height}
                  sizes="50vw"
                  className="h-[2718px] w-[2200px] object-contain brightness-125 contrast-110"
                />
                {b.pantalla && (
                  <div
                    className="absolute left-0 top-0 h-[772px] w-[1280px] origin-top-left overflow-hidden bg-black"
                    style={{
                      transform:
                        "matrix3d(1.05496, -0.0013394, 0, 9.01e-05, 0.0397122, 1.15133, 0, 3.61e-05, 0, 0, 1, 0, 647.792, 601.48, 0, 1)",
                    }}
                  >
                    <video
                      src={b.pantalla.video}
                      poster={b.pantalla.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}
              </div>
            </div>
          ) : (
            b.arte && (
              <Image
                src={b.arte.src}
                alt=""
                width={b.arte.width}
                height={b.arte.height}
                sizes="50vw"
                className="absolute right-[6vw] top-[16svh] w-[min(38vw,400px)] opacity-40"
              />
            )
          )}
        </div>
      )}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/60 via-black/10 to-transparent" />

      <div className="wrap w-full pb-[max(4rem,10svh)] pt-32" data-fade data-nobuild>
        <Image src={b.logo.src} alt="" width={b.logo.width} height={b.logo.height} className="h-9 w-auto object-contain object-left" />
        <p className="mt-4 text-[13px] font-medium uppercase tracking-[0.2em]" style={{ color: b.color }}>
          {b.kind}
        </p>
        <h2 id={`${b.id}-t`} className="display mt-4 text-[clamp(4rem,15vw,13rem)] leading-[0.85] tracking-[-0.045em] text-white">
          {b.name}
        </h2>
        <p className="mt-6 max-w-[28ch] text-[clamp(1.15rem,2.2vw,1.75rem)] leading-snug text-white/80">{b.line}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a
            href={b.site}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[16px] font-medium text-black transition hover:-translate-y-0.5 hover:bg-white/90"
          >
            Visitar {dominio}
            <span aria-hidden>↗</span>
          </a>
          <BotonAgenda interes={b.id} className="text-[16px] text-white/80 underline-offset-4 transition hover:text-white hover:underline">
            Agenda una demo ›
          </BotonAgenda>
        </div>
      </div>
    </section>
  );
}
