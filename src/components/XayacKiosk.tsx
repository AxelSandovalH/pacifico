import { KioskScreen } from "./KioskScreen";

/** Xayac en una sola vista a tres cuartos, con su video real en la pantalla */

const points = [
  { k: "Huella, RFID y cámara", t: "Cada entrada, verificada." },
  { k: "App con geolocalización", t: "Sabe quién llegó y dónde." },
];

export function XayacKiosk() {
  return (
    <div className="relative overflow-hidden py-16 sm:py-24">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-y-1/2 rounded-full bg-[#e11d2e]/25 blur-[120px] md:left-[62%]"
      />
      <div className="wrap relative grid items-center gap-12 md:grid-cols-2 md:gap-8">
        <div>
          <p className="label text-[#ff4d5e]" data-fade>Xayac · Asistencia y nómina</p>
          <h2 id="xayac-t" className="display t-section mt-3" data-fade>
            El checador que sí sabe dónde estás.
          </h2>
          <ul className="mt-8 space-y-5" data-fade>
            {points.map((p) => (
              <li key={p.k}>
                <p className="text-sm font-semibold text-[#ff4d5e]">{p.k}</p>
                <p className="t-sub mt-1 text-mist/85">{p.t}</p>
              </li>
            ))}
          </ul>
          <a
            href="https://www.xayac.com"
            target="_blank"
            rel="noreferrer noopener"
            className="mt-8 inline-block rounded-full bg-[#d1132a] px-5 py-2.5 text-[15px] font-medium text-white transition hover:bg-[#e11d2e]"
            data-fade
          >
            Conocer Xayac
          </a>
        </div>
        <div className="mx-auto w-[min(100%,300px)] sm:w-[min(100%,400px)] md:w-[min(100%,440px)]" data-fade>
          <KioskScreen />
        </div>
      </div>
    </div>
  );
}
