import { fleetShots } from "@/content/site";
import { ProductChapter } from "./ProductChapter";

export function FleetNautic() {
  return (
    <ProductChapter
      id="fleetnautic"
      name="FleetNautic"
      title="Tu operación náutica, bajo control."
      text="Reservas, flota, tripulación y finanzas en pesos y dólares, en un solo sistema."
      site="https://www.fleetnautic.com"
      brand={{ button: "#0f766e", text: "#2dd4bf", link: "#5eead4" }}
      cover={{ src: "/assets/nautica/bahia-cabo.jpg", alt: "Barcos saliendo en la bahía de Cabo San Lucas" }}
      shots={fleetShots}
    />
  );
}
