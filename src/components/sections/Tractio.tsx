import { tractioShots } from "@/content/site";
import { ProductChapter } from "./ProductChapter";

export function Tractio() {
  return (
    <ProductChapter
      id="tractio"
      name="Tractio"
      title="Tu flota de transporte, bajo control."
      text="Cada viaje junta su ingreso, sus gastos y sus facturas XML, y te dice cuánto dejó."
      site="https://www.tractio.com.mx"
      brand={{ button: "#0457ea", text: "#5b93ff", link: "#a5c4ff" }}
      cover={{ src: "/assets/tractio/camion-atardecer.jpg", alt: "Tractocamión con las luces encendidas en carretera al atardecer" }}
      shots={tractioShots}
    />
  );
}
