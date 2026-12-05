import { fleetShots } from "@/content/site";
import { ProductChapter } from "./ProductChapter";

export function FleetNautic() {
  return (
    <ProductChapter
      id="fleetnautic"
      name="FleetNautic"
      title="Tu flota náutica, bajo control."
      text="Cada reserva se vuelve una salida con barco y tripulación asignados, y su ingreso llega solo a los reportes."
      site="https://www.fleetnautic.com"
      brand={{ button: "#0f766e", text: "#2dd4bf", link: "#5eead4" }}
      cover={{ src: "/assets/nautica/bahia-cabo.jpg", alt: "Barcos saliendo en la bahía de Cabo San Lucas" }}
      shots={fleetShots}
    />
  );
}
