import { tractioShots } from "@/content/site";
import { ProductChapter } from "./ProductChapter";

export function Tractio() {
  return (
    <ProductChapter
      id="tractio"
      name="Tractio"
      title="Tu flota, operando como se debe."
      text="Cada viaje junta su ingreso y sus gastos solo, y sus facturas XML quedan ligadas a él."
      site="https://www.tractio.com.mx"
      brand={{ button: "#0457ea", text: "#5b93ff", link: "#a5c4ff" }}
      cover={{ src: "/assets/tractio/camion-atardecer.jpg", alt: "Tractocamión con las luces encendidas en carretera al atardecer" }}
      shots={tractioShots}
    />
  );
}
